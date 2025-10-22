import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';
import { generateEmbedding, cosineSimilarity } from '@/lib/gemini/embeddings';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ContextChatRequest {
  message: string;
  conversationHistory?: ChatMessage[];
  filters?: {
    noteIds?: string[];
    folderIds?: string[];
    tagIds?: string[];
    dateFrom?: string;
    dateTo?: string;
  };
  maxResults?: number;
}

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return cookieStore.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          },
        },
      }
    );

    // Check authentication
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body: ContextChatRequest = await request.json();
    const { message, conversationHistory = [], filters = {}, maxResults = 10 } = body;

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Check if API key is configured
    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'AI API key not configured' },
        { status: 503 }
      );
    }

    console.log('Context Chat - User message:', message);
    console.log('Filters:', JSON.stringify(filters));

    // Detect greeting/casual messages
    const greetings = ['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'];
    const isGreeting = greetings.some(g => message.toLowerCase().trim() === g || message.toLowerCase().trim().startsWith(g + ' '));
    
    const casualQuestions = [
      'how are you', 'what can you do', 'help', 'what is this', 'who are you',
      'what are you', 'tell me about yourself', 'introduce yourself'
    ];
    const isCasualQuestion = casualQuestions.some(q => message.toLowerCase().includes(q));

    // Handle greetings and casual messages without embedding search
    if (isGreeting || isCasualQuestion) {
      const greetingResponse = `Hello! 👋 I'm Cortex AI, your personal knowledge assistant.

I can help you explore and understand your personal knowledge base. Here are some things I can do:

🔍 **Search & Find**
- Find specific notes or topics
- Search across all your knowledge

📊 **Analyze & Synthesize**
- Summarize notes by topic
- Identify key themes and patterns
- Find connections between ideas

💡 **Insights & Learning**
- Extract insights from your notes
- Track what you've learned
- Discover knowledge gaps

📚 **Research Support**
- Find sources you've referenced
- See notes from specific time periods
- Organize information by topic

**Try asking me:**
- "Summarize my notes about [topic]"
- "What are the key themes in my notes?"
- "Show me notes from this week"
- "Find connections between [topic A] and [topic B]"
- "What did I learn about [topic]?"

What would you like to explore in your knowledge base? 🚀`;

      return NextResponse.json({
        success: true,
        response: greetingResponse,
        context: {
          notesUsed: 0,
          sourcesUsed: 0,
          notes: [],
        },
      });
    }

    // Check for too short/vague queries (but not greetings)
    if (message.trim().length < 3) {
      return NextResponse.json({
        success: true,
        response: `I need a bit more detail to search your knowledge base effectively. 

Try asking:
- "What notes do I have about [topic]?"
- "Summarize my recent notes"
- "What are my main research areas?"

What would you like to know? 🤔`,
        context: {
          notesUsed: 0,
          sourcesUsed: 0,
          notes: [],
        },
      });
    }

    // Detect "list all" or overview requests
    const overviewPatterns = [
      'list all', 'show all', 'what notes', 'what do i have', 'all my notes',
      'show me everything', 'what have i written', 'my notes about'
    ];
    const isOverviewRequest = overviewPatterns.some(p => message.toLowerCase().includes(p));

    // For overview requests, lower the similarity threshold
    const similarityThreshold = isOverviewRequest ? 0.1 : 0.3;

    // Step 1: Generate embedding for the user's question
    let questionEmbedding: number[];
    try {
      questionEmbedding = await generateEmbedding(message);
      console.log('Question embedding generated, length:', questionEmbedding.length);
    } catch (embeddingError: any) {
      console.error('Error generating question embedding:', embeddingError);
      return NextResponse.json(
        { 
          error: 'Failed to process question',
          details: embeddingError.message || 'Could not generate embedding for your question'
        },
        { status: 500 }
      );
    }

    // Step 2: Build query for relevant notes
    let notesQuery = supabase
      .from('notes')
      .select('id, title, content, embedding, created_at, updated_at, folder_id')
      .eq('user_id', user.id)
      .not('embedding', 'is', null);

    // Apply filters
    if (filters.noteIds && filters.noteIds.length > 0) {
      notesQuery = notesQuery.in('id', filters.noteIds);
    }
    if (filters.folderIds && filters.folderIds.length > 0) {
      notesQuery = notesQuery.in('folder_id', filters.folderIds);
    }
    if (filters.dateFrom) {
      notesQuery = notesQuery.gte('created_at', filters.dateFrom);
    }
    if (filters.dateTo) {
      notesQuery = notesQuery.lte('created_at', filters.dateTo);
    }

    const { data: allNotes, error: notesError } = await notesQuery;

    if (notesError) {
      console.error('Error fetching notes:', notesError);
      throw notesError;
    }

    console.log(`Found ${allNotes?.length || 0} notes to search`);

    // Check if user has any notes with embeddings
    if (!allNotes || allNotes.length === 0) {
      return NextResponse.json({
        success: true,
        response: "I couldn't find any notes with embeddings in your knowledge base. To use Context Chat, you need to:\n\n1. Create some notes\n2. Make sure embeddings are generated (this happens automatically when you save notes)\n3. Wait a moment for the embeddings to be processed\n\nOnce you have some notes, I'll be able to search through them and answer your questions!",
        context: {
          notesUsed: 0,
          sourcesUsed: 0,
          notes: [],
        },
      });
    }

    // Step 3: Calculate similarity and get most relevant notes
    let relevantNotes: any[] = [];
    try {
      // Helper function to convert embedding to array if needed
      const toEmbeddingArray = (embedding: any): number[] | null => {
        if (!embedding) return null;
        if (Array.isArray(embedding)) return embedding;
        if (typeof embedding === 'string') {
          // Supabase vector type comes as string, parse it
          try {
            // Format: "[1.23, 4.56, ...]"
            const parsed = JSON.parse(embedding);
            if (Array.isArray(parsed)) return parsed;
          } catch {
            // Might be in format: "1.23,4.56,..."
            const values = embedding.split(',').map((v: string) => parseFloat(v.trim()));
            if (values.every((v: number) => !isNaN(v))) return values;
          }
        }
        return null;
      };

      const notesWithSimilarity = (allNotes || [])
        .map(note => {
          try {
            const noteEmbedding = toEmbeddingArray(note.embedding);
            if (!noteEmbedding) {
              console.log(`Note "${note.title}" has invalid embedding format`);
              return null;
            }
            const similarity = cosineSimilarity(questionEmbedding, noteEmbedding);
            console.log(`Note "${note.title}" (${note.id}): similarity = ${(similarity * 100).toFixed(2)}%`);
            return {
              ...note,
              similarity,
            };
          } catch (simError) {
            console.error(`Error calculating similarity for note ${note.id}:`, simError);
            return null;
          }
        })
        .filter((note): note is NonNullable<typeof note> => note !== null);

      console.log(`All similarities calculated. Threshold: ${(similarityThreshold * 100).toFixed(0)}%`);
      
      relevantNotes = notesWithSimilarity
        .filter(note => note.similarity > similarityThreshold)
        .sort((a, b) => b.similarity - a.similarity)
        .slice(0, maxResults);
      
      // If no notes pass threshold, show top note anyway for debugging
      if (relevantNotes.length === 0 && notesWithSimilarity.length > 0) {
        const topNote = notesWithSimilarity.sort((a, b) => b.similarity - a.similarity)[0];
        console.log(`No notes above 30% threshold. Highest was "${topNote.title}" at ${(topNote.similarity * 100).toFixed(2)}%`);
      }
    } catch (similarityError: any) {
      console.error('Error calculating similarities:', similarityError);
      return NextResponse.json(
        { 
          error: 'Failed to search notes',
          details: similarityError.message || 'Could not calculate note relevance'
        },
        { status: 500 }
      );
    }

    console.log(`Found ${relevantNotes.length} relevant notes (above 30% threshold)`);

    // Step 4: If tag filters are specified, get notes by tags
    if (filters.tagIds && filters.tagIds.length > 0) {
      const { data: taggedNotes } = await supabase
        .from('note_tags')
        .select('note_id, notes(id, title, content, created_at, updated_at)')
        .in('tag_id', filters.tagIds)
        .eq('notes.user_id', user.id);

      // Add tagged notes to relevant notes if not already included
      taggedNotes?.forEach((tn: any) => {
        if (tn.notes && !relevantNotes.find(rn => rn.id === tn.notes.id)) {
          relevantNotes.push({
            ...tn.notes,
            similarity: 0.5, // Default relevance for tag matches
          });
        }
      });
    }

    // Step 5: Get sources for relevant notes
    const noteIds = relevantNotes.map(n => n.id);
    let sources: any[] = [];
    
    if (noteIds.length > 0) {
      const { data: sourcesData } = await supabase
        .from('sources')
        .select('id, note_id, title, url, type, metadata')
        .in('note_id', noteIds);
      
      sources = sourcesData || [];
    }

    console.log(`Found ${sources.length} sources`);

    // Handle case where no relevant notes found
    if (relevantNotes.length === 0) {
      // Get total note count for better guidance
      const totalNotes = allNotes?.length || 0;
      
      let helpfulMessage = '';
      
      if (totalNotes === 0) {
        helpfulMessage = `I don't see any notes in your knowledge base yet! 📝

To get started:
1. **Create your first note** - Click the "New Note" button
2. **Add some content** - Write about topics you're learning or researching
3. **Save it** - Embeddings will be generated automatically
4. **Come back and chat** - I'll be able to answer questions about your notes

Your knowledge base is waiting to be filled with your ideas! 🚀`;
      } else {
        // Get a few random note titles to suggest
        const sampleTitles = allNotes
          ?.slice(0, 3)
          .map(n => `"${n.title}"`)
          .join(', ') || '';

        helpfulMessage = `I searched through your ${totalNotes} note${totalNotes !== 1 ? 's' : ''} but couldn't find anything closely matching "${message}". 🔍

**Your knowledge base includes notes like:**
${sampleTitles}

**Here's how to get better results:**

💡 **Try asking about:**
- Topics you know you've written about
- General questions like "What are my main topics?"
- "Summarize my recent notes"

🎯 **Be more specific:**
- Instead of vague terms, use specific topics or keywords from your notes
- Try related terms or synonyms

📝 **Expand your knowledge base:**
- Create notes on "${message}" if it's a topic you're interested in
- The more notes you have, the better I can help!

What topic from your notes would you like to explore? 🚀`;
      }

      return NextResponse.json({
        success: true,
        response: helpfulMessage,
        context: {
          notesUsed: 0,
          sourcesUsed: 0,
          notes: [],
        },
      });
    }

    // Step 6: Build enhanced context for AI
    const contextParts: string[] = [];
    
    // Helper function to strip HTML and clean text
    const stripHtml = (html: string): string => {
      return html
        .replace(/<[^>]*>/g, ' ')           // Remove HTML tags
        .replace(/&nbsp;/g, ' ')            // Replace &nbsp;
        .replace(/&amp;/g, '&')             // Replace &amp;
        .replace(/&lt;/g, '<')              // Replace &lt;
        .replace(/&gt;/g, '>')              // Replace &gt;
        .replace(/&quot;/g, '"')            // Replace &quot;
        .replace(/&#39;/g, "'")             // Replace &#39;
        .replace(/\s+/g, ' ')               // Normalize whitespace
        .trim();
    };
    
    relevantNotes.forEach((note, index) => {
      const noteSources = sources.filter(s => s.note_id === note.id);
      const sourceInfo = noteSources.length > 0 
        ? `\n📚 Sources Referenced:\n${noteSources.map(s => `  • ${s.title} - ${s.url}`).join('\n')}`
        : '';
      
      // Clean the content before using it
      const cleanContent = stripHtml(note.content);
      
      // Better formatted context with more structure
      contextParts.push(
        `\n📝 NOTE ${index + 1}: "${note.title}"\n` +
        `📅 Created: ${new Date(note.created_at).toLocaleDateString()}\n` +
        `🎯 Relevance Score: ${(note.similarity * 100).toFixed(1)}%\n` +
        `📄 Content:\n${cleanContent.substring(0, 1500)}${cleanContent.length > 1500 ? '...' : ''}` +
        sourceInfo
      );
    });

    const contextText = contextParts.join('\n' + '─'.repeat(80) + '\n');

    // Step 7: Enhanced System Prompt with Better Instructions
    const systemPrompt = `You are Cortex AI, an intelligent personal knowledge assistant. You help users explore, understand, and synthesize information from their personal knowledge base.

🎯 YOUR ROLE:
- Analyze and synthesize information from the user's notes
- Provide insightful, thoughtful responses based on their knowledge base
- Help discover connections and patterns across their notes
- Be conversational, friendly, and intellectually engaging

📋 RESPONSE GUIDELINES:
1. **Be Natural & Conversational**: Write like a knowledgeable friend, not a robot
2. **Cite Your Sources**: Reference specific note titles when using information
3. **Be Insightful**: Don't just repeat - analyze, synthesize, and provide insights
4. **Structure Well**: Use formatting (bullet points, sections) for clarity
5. **Stay Grounded**: Only use information from the provided notes
6. **Be Honest**: If information is limited or unclear, say so
7. **Add Value**: Highlight connections, patterns, or implications the user might miss

💡 SPECIAL CAPABILITIES:
- Summarize: Create concise, structured summaries
- Analyze: Find themes, patterns, and insights
- Connect: Link related ideas across different notes
- Explain: Clarify complex concepts from their notes
- Suggest: Recommend areas for further exploration

📚 USER'S KNOWLEDGE BASE CONTEXT:
${contextText}

${relevantNotes.length === 0 ? '⚠️ NOTE: No highly relevant notes found. Suggest the user create notes on this topic or try different keywords.' : ''}

Remember: Be helpful, insightful, and conversational. The user trusts you with their knowledge base!`;

    // Build better conversation history
    const conversationMessages = conversationHistory
      .slice(-6) // Keep last 6 messages for context (3 exchanges)
      .map(msg => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.content }],
      }));

    // Step 8: Generate AI response with enhanced Gemini configuration
    let aiResponse: string;
    try {
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-1.5-flash',
        generationConfig: {
          temperature: 0.8, // More creative and natural
          topP: 0.95,
          topK: 40,
          maxOutputTokens: 2048, // Longer, more detailed responses
          candidateCount: 1,
        },
        safetySettings: [
          {
            category: HarmCategory.HARM_CATEGORY_HARASSMENT,
            threshold: HarmBlockThreshold.BLOCK_NONE,
          },
          {
            category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
            threshold: HarmBlockThreshold.BLOCK_NONE,
          },
          {
            category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
            threshold: HarmBlockThreshold.BLOCK_NONE,
          },
          {
            category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
            threshold: HarmBlockThreshold.BLOCK_NONE,
          },
        ],
      });
      
      // Start chat with conversation history
      const chat = model.startChat({
        history: conversationMessages,
      });

      // Send the current message with system prompt as context
      const result = await chat.sendMessage(systemPrompt + '\n\n---\n\nUser Question: ' + message);
      aiResponse = result.response.text();

      // Clean up response (remove excessive formatting if any)
      aiResponse = aiResponse.trim();

      console.log('AI response generated successfully');
      console.log('Response length:', aiResponse.length);
    } catch (aiError: any) {
      console.error('Error generating AI response:', aiError);
      
      // Helper function to strip HTML tags and clean text
      const stripHtml = (html: string): string => {
        return html
          .replace(/<[^>]*>/g, ' ')           // Remove HTML tags
          .replace(/&nbsp;/g, ' ')            // Replace &nbsp;
          .replace(/&amp;/g, '&')             // Replace &amp;
          .replace(/&lt;/g, '<')              // Replace &lt;
          .replace(/&gt;/g, '>')              // Replace &gt;
          .replace(/&quot;/g, '"')            // Replace &quot;
          .replace(/&#39;/g, "'")             // Replace &#39;
          .replace(/\s+/g, ' ')               // Normalize whitespace
          .trim();
      };
      
      // Return a helpful error with the context we found
      return NextResponse.json({
        success: true,
        response: `I found ${relevantNotes.length} relevant note${relevantNotes.length !== 1 ? 's' : ''} but had trouble generating a detailed response. Here's what I found:\n\n${relevantNotes.map((n, i) => {
          const cleanExcerpt = stripHtml(n.content.substring(0, 200));
          return `${i + 1}. **${n.title}** (${(n.similarity * 100).toFixed(0)}% relevant)\n   ${cleanExcerpt}${n.content.length > 200 ? '...' : ''}`;
        }).join('\n\n')}\n\n💡 You can click on any of these notes to view them directly, or try rephrasing your question.`,
        context: {
          notesUsed: relevantNotes.length,
          sourcesUsed: sources.length,
          notes: relevantNotes.map(n => ({
            id: n.id,
            title: n.title,
            similarity: n.similarity,
            excerpt: stripHtml(n.content.substring(0, 200)) + (n.content.length > 200 ? '...' : ''),
          })),
        },
      });
    }

    // Step 9: Return response with context
    return NextResponse.json({
      success: true,
      response: aiResponse,
      context: {
        notesUsed: relevantNotes.length,
        sourcesUsed: sources.length,
        notes: relevantNotes.map(n => {
          // Strip HTML from excerpt for clean display
          const stripHtml = (html: string): string => {
            return html
              .replace(/<[^>]*>/g, ' ')
              .replace(/&nbsp;/g, ' ')
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&quot;/g, '"')
              .replace(/&#39;/g, "'")
              .replace(/\s+/g, ' ')
              .trim();
          };
          
          return {
            id: n.id,
            title: n.title,
            similarity: n.similarity,
            excerpt: stripHtml(n.content.substring(0, 200)) + (n.content.length > 200 ? '...' : ''),
          };
        }),
      },
    });
  } catch (error: any) {
    console.error('Error in context chat:', error);

    // Handle specific errors
    if (error.message?.includes('quota') || error.message?.includes('429')) {
      return NextResponse.json(
        {
          error: 'API quota exceeded',
          details: 'The AI API quota has been exceeded. Please try again later.',
        },
        { status: 429 }
      );
    }

    if (error.message?.includes('API key')) {
      return NextResponse.json(
        {
          error: 'API configuration error',
          details: 'AI service is not properly configured.',
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to process chat message', details: error.message },
      { status: 500 }
    );
  }
}
