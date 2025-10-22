import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { generateEmbedding, cosineSimilarity } from '@/lib/gemini/embeddings';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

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

    const body = await request.json();
    const { noteId, threshold = 0.3 } = body;

    if (!noteId) {
      return NextResponse.json({ error: 'Note ID is required' }, { status: 400 });
    }

    // Get the target note with its embedding
    const { data: note, error: noteError } = await supabase
      .from('notes')
      .select('id, title, content, embedding')
      .eq('id', noteId)
      .eq('user_id', user.id)
      .single();

    if (noteError) {
      console.error('Error fetching note:', noteError);
      
      // Check if it's a column missing error
      if (noteError.message?.includes('column') && noteError.message?.includes('embedding')) {
        return NextResponse.json({ 
          error: 'Database not set up. Please run the migration to add the embedding column.',
          details: 'Run database-embeddings-setup.sql in Supabase SQL Editor'
        }, { status: 503 });
      }
      
      return NextResponse.json({ 
        error: 'Note not found',
        details: noteError.message 
      }, { status: 404 });
    }

    if (!note) {
      return NextResponse.json({ error: 'Note not found' }, { status: 404 });
    }

    // If no embedding exists, generate it
    let noteEmbedding = note.embedding;
    if (!noteEmbedding) {
      try {
        const embeddingText = `${note.title}\n\n${note.content}`;
        console.log('Generating embedding for note:', noteId);
        noteEmbedding = await generateEmbedding(embeddingText);
        
        if (!Array.isArray(noteEmbedding) || noteEmbedding.length === 0) {
          throw new Error('Invalid embedding generated: not an array or empty');
        }
        
        console.log('Embedding generated successfully, length:', noteEmbedding.length);
        
        // Save the embedding
        const { error: updateError } = await supabase
          .from('notes')
          .update({ embedding: noteEmbedding })
          .eq('id', noteId);
          
        if (updateError) {
          console.error('Error saving embedding:', updateError);
        }
      } catch (embeddingError: any) {
        console.error('Error generating embedding:', embeddingError);
        throw new Error(`Failed to generate embedding: ${embeddingError.message}`);
      }
    }

    // Get all other notes with embeddings
    const { data: allNotes, error: notesError } = await supabase
      .from('notes')
      .select('id, title, content, embedding, created_at')
      .eq('user_id', user.id)
      .neq('id', noteId)
      .not('embedding', 'is', null);

    if (notesError) {
      throw notesError;
    }

    // Calculate similarities
    const connections = (allNotes || [])
      .map(otherNote => {
        try {
          // Validate both embeddings are arrays
          if (!Array.isArray(noteEmbedding) || !Array.isArray(otherNote.embedding)) {
            console.warn(`Invalid embedding for note ${otherNote.id}`);
            return null;
          }
          
          // If embeddings have different lengths, skip this note
          if (noteEmbedding.length !== otherNote.embedding.length) {
            console.warn(`Embedding length mismatch for note ${otherNote.id}: ${noteEmbedding.length} vs ${otherNote.embedding.length}`);
            return null;
          }
          
          const similarity = cosineSimilarity(noteEmbedding, otherNote.embedding);
          return {
            id: otherNote.id,
            title: otherNote.title,
            similarity,
            type: 'note',
          };
        } catch (error) {
          console.error(`Error calculating similarity for note ${otherNote.id}:`, error);
          return null;
        }
      })
      .filter((conn): conn is NonNullable<typeof conn> => conn !== null && conn.similarity >= threshold)
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 20); // Limit to top 20 connections

    // Get sources for this note
    const { data: sources } = await supabase
      .from('sources')
      .select('id, title, url, type, metadata')
      .eq('note_id', noteId);

    // Get tags for this note
    const { data: noteTags } = await supabase
      .from('note_tags')
      .select('tag_id, tags(id, name)')
      .eq('note_id', noteId);

    const tags = noteTags?.map(nt => nt.tags).filter(Boolean) || [];

    return NextResponse.json({
      note: {
        id: note.id,
        title: note.title,
      },
      connections,
      sources: sources || [],
      tags: tags || [],
    });
  } catch (error: any) {
    console.error('Error analyzing connections:', error);
    
    // Check if it's a quota/rate limit error
    if (error.message?.includes('quota') || error.message?.includes('429') || error.message?.includes('Too Many Requests')) {
      return NextResponse.json(
        { 
          error: 'API quota exceeded',
          details: 'The Gemini API free tier quota has been exceeded. Please wait 24 hours for the quota to reset, or upgrade to a paid plan at https://aistudio.google.com/app/apikey',
          retryAfter: '24 hours'
        },
        { status: 429 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to analyze connections', details: error.message },
      { status: 500 }
    );
  }
}
