import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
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

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get all notes with raw embedding data
    const { data: allNotes, error: notesError } = await supabase
      .from('notes')
      .select('id, title, embedding')
      .eq('user_id', user.id);

    if (notesError) {
      return NextResponse.json({ error: notesError.message }, { status: 500 });
    }

    // Detailed analysis of embeddings
    const analysis = allNotes?.map(note => ({
      id: note.id,
      title: note.title,
      hasEmbedding: !!note.embedding,
      embeddingType: typeof note.embedding,
      isArray: Array.isArray(note.embedding),
      embeddingLength: Array.isArray(note.embedding) ? note.embedding.length : 0,
      sampleValues: Array.isArray(note.embedding) ? note.embedding.slice(0, 5) : null,
      rawValue: typeof note.embedding === 'string' ? note.embedding.substring(0, 100) : note.embedding,
    }));

    return NextResponse.json({
      success: true,
      totalNotes: allNotes?.length || 0,
      analysis,
    });
  } catch (error: any) {
    console.error('Check embeddings error:', error);
    return NextResponse.json(
      { error: 'Failed to check embeddings', details: error.message },
      { status: 500 }
    );
  }
}
