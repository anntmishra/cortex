import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { generateEmbedding, prepareTextForEmbedding } from '@/lib/gemini/embeddings';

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

    const body = await request.json().catch(() => ({}));
    const { noteId } = body;

    // Single note embedding generation
    if (noteId) {
      const { data: note, error: noteError } = await supabase
        .from('notes')
        .select('id, title, content')
        .eq('id', noteId)
        .eq('user_id', user.id)
        .single();

      if (noteError || !note) {
        return NextResponse.json({ error: 'Note not found' }, { status: 404 });
      }

      try {
        const embeddingText = `${note.title}\n\n${prepareTextForEmbedding(note.content)}`;
        const embedding = await generateEmbedding(embeddingText);
        
        await supabase
          .from('notes')
          .update({ embedding })
          .eq('id', note.id);

        return NextResponse.json({
          success: true,
          message: 'Embedding generated successfully'
        });
      } catch (error: any) {
        console.error('Error generating single note embedding:', error);
        return NextResponse.json(
          { error: 'Failed to generate embedding', details: error.message },
          { status: 500 }
        );
      }
    }

    // Batch generation - Get all notes without embeddings
    // Need to check for both null and empty arrays
    const { data: allNotes, error: notesError } = await supabase
      .from('notes')
      .select('id, title, content, embedding')
      .eq('user_id', user.id);

    if (notesError) {
      throw notesError;
    }

    // Filter notes that don't have valid embeddings
    const notes = allNotes?.filter(note => 
      !note.embedding || 
      !Array.isArray(note.embedding) || 
      note.embedding.length === 0
    ) || [];

    console.log(`Found ${notes.length} notes without embeddings out of ${allNotes?.length || 0} total notes`);

    if (notes.length === 0) {
      return NextResponse.json({ 
        message: 'All notes already have embeddings',
        processed: 0 
      });
    }

    let processed = 0;
    let failed = 0;

    console.log(`Starting to generate embeddings for ${notes.length} notes...`);

    // Generate embeddings for each note
    for (const note of notes) {
      try {
        console.log(`Processing note: ${note.id} - "${note.title}"`);
        const embeddingText = `${note.title}\n\n${prepareTextForEmbedding(note.content)}`;
        const embedding = await generateEmbedding(embeddingText);
        
        console.log(`Generated embedding with ${embedding.length} dimensions`);
        
        const { error: updateError } = await supabase
          .from('notes')
          .update({ embedding })
          .eq('id', note.id);
        
        if (updateError) {
          throw updateError;
        }
        
        console.log(`✅ Successfully updated note ${note.id}`);
        processed++;
        
        // Add a small delay to avoid rate limiting
        await new Promise(resolve => setTimeout(resolve, 500));
      } catch (error) {
        console.error(`❌ Failed to generate embedding for note ${note.id}:`, error);
        failed++;
      }
    }

    console.log(`Completed: ${processed} processed, ${failed} failed`);

    return NextResponse.json({
      message: 'Embeddings generated successfully',
      processed,
      failed,
      total: notes.length,
    });
  } catch (error: any) {
    console.error('Error generating embeddings:', error);
    
    // Check if it's a quota/rate limit error
    if (error.message?.includes('quota') || error.message?.includes('429') || error.message?.includes('Too Many Requests')) {
      return NextResponse.json(
        { 
          error: 'API quota exceeded',
          details: 'The Gemini API free tier quota has been exceeded. Please wait 24 hours for the quota to reset, or upgrade to a paid plan.',
          retryAfter: '24 hours'
        },
        { status: 429 }
      );
    }
    
    return NextResponse.json(
      { error: 'Failed to generate embeddings', details: error.message },
      { status: 500 }
    );
  }
}
