import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { GoogleGenerativeAI, HarmCategory, HarmBlockThreshold } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface AIAssistRequest {
  noteId: string;
  noteTitle: string;
  noteContent: string;
  question: string;
  conversationHistory?: ChatMessage[];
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

    const body: AIAssistRequest = await request.json();
    const { noteId, noteTitle, noteContent, question, conversationHistory = [] } = body;

    if (!question?.trim()) {
      return NextResponse.json({ error: 'Question is required' }, { status: 400 });
    }

    if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'AI API key not configured' },
        { status: 503 }
      );
    }

    console.log('AI Assist - Note:', noteTitle);
    console.log('AI Assist - Question:', question);

    // Helper function to strip HTML tags
    function stripHtml(html: string): string {
      if (!html) return '';
      let text = html.replace(/<[^>]*>/g, '');
      text = text.replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      return text.replace(/\s+/g, ' ').trim();
    }

    const cleanNoteContent = stripHtml(noteContent);

    // Build system prompt with note context
    const systemPrompt = `You are an intelligent AI assistant helping a user understand and work with their personal note.

**Note Information:**
- **Title:** ${noteTitle}
- **Content:** 
${cleanNoteContent}

---

**Your Role:**
You are a helpful assistant that provides insightful, accurate, and contextual answers about the note above.

**Guidelines:**
1. **Be Contextual**: Always refer to the specific note content when answering
2. **Be Concise**: Keep answers clear and to the point
3. **Be Helpful**: Provide actionable insights and suggestions
4. **Use Markdown**: Format your responses with markdown (bullets, bold, headings, etc.)
5. **Stay Focused**: Only answer questions related to this note
6. **Be Creative**: When asked to expand or brainstorm, provide rich, detailed ideas

**Common Tasks:**
- **Summarize**: Create concise 3-5 bullet point summaries
- **Expand**: Add depth, examples, and related concepts
- **Extract Insights**: Identify key takeaways and patterns
- **Suggest Actions**: Recommend next steps or action items
- **Answer Questions**: Provide detailed, contextual answers
- **Improve Writing**: Suggest better phrasing or structure

**Response Style:**
- Use emojis sparingly for clarity (📌, ✅, 💡, etc.)
- Use markdown formatting (**, *, -, #, etc.)
- Structure longer responses with headings
- Keep paragraphs short and scannable

Now answer the user's question about their note with care and expertise.`;

    // Initialize Gemini AI
    const model = genAI.getGenerativeModel({
      model: 'models/gemini-pro',
      generationConfig: {
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 1500,
      },
    });

    // Build conversation history
    const chatHistory = conversationHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    // Create chat session
    const chat = model.startChat({
      history: chatHistory,
    });

    // Send message with system prompt as first context
    let fullPrompt = systemPrompt + '\n\n---\n\n**User Question:** ' + question;
    
    // If this is the first message, include system prompt
    if (conversationHistory.length === 0) {
      fullPrompt = systemPrompt + '\n\n---\n\n**User Question:** ' + question;
    } else {
      // For subsequent messages, just send the question
      fullPrompt = question;
    }

    const result = await chat.sendMessage(fullPrompt);
    const aiResponse = result.response.text();

    console.log('AI Assist - Response generated successfully');

    return NextResponse.json({
      response: aiResponse,
      noteTitle,
    });

  } catch (error: any) {
    console.error('AI assist error:', error);
    return NextResponse.json(
      { 
        error: error.message || 'Failed to generate AI response',
        details: error.toString()
      },
      { status: 500 }
    );
  }
}
