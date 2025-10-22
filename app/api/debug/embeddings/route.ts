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

    // Get all notes for this user
    const { data: allNotes, error: notesError } = await supabase
      .from('notes')
      .select('id, title, embedding, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (notesError) {
      return NextResponse.json({ error: notesError.message }, { status: 500 });
    }

    const totalNotes = allNotes?.length || 0;
    
    // Check for embeddings - handle both array and string formats (Supabase vector type)
    const hasValidEmbedding = (note: any) => {
      if (!note.embedding) return false;
      // Check if it's an array with length
      if (Array.isArray(note.embedding) && note.embedding.length > 0) return true;
      // Check if it's a string representation of vector (Supabase format)
      if (typeof note.embedding === 'string' && note.embedding.length > 10) return true;
      return false;
    };
    
    const notesWithEmbeddings = allNotes?.filter(hasValidEmbedding).length || 0;
    const notesWithoutEmbeddings = totalNotes - notesWithEmbeddings;

    // Get sample notes with and without embeddings
    const samplesWithEmbeddings = allNotes
      ?.filter(hasValidEmbedding)
      .slice(0, 3)
      .map(n => ({
        id: n.id,
        title: n.title,
        embeddingLength: Array.isArray(n.embedding) ? n.embedding.length : (typeof n.embedding === 'string' ? 768 : 0),
        created_at: n.created_at,
      }));

    const samplesWithoutEmbeddings = allNotes
      ?.filter(n => !hasValidEmbedding(n))
      .slice(0, 3)
      .map(n => ({
        id: n.id,
        title: n.title,
        hasEmbedding: !!n.embedding,
        embeddingType: typeof n.embedding,
        created_at: n.created_at,
      }));

    return NextResponse.json({
      success: true,
      stats: {
        totalNotes,
        notesWithEmbeddings,
        notesWithoutEmbeddings,
        percentageComplete: totalNotes > 0 ? Math.round((notesWithEmbeddings / totalNotes) * 100) : 0,
      },
      samples: {
        withEmbeddings: samplesWithEmbeddings || [],
        withoutEmbeddings: samplesWithoutEmbeddings || [],
      },
      recommendation: notesWithoutEmbeddings > 0 
        ? `You have ${notesWithoutEmbeddings} note(s) without embeddings. Click the "Sync AI" button in your dashboard to generate them.`
        : 'All notes have embeddings! Context Chat should work now.',
    });
  } catch (error: any) {
    console.error('Debug embeddings error:', error);
    return NextResponse.json(
      { error: 'Failed to check embeddings', details: error.message },
      { status: 500 }
    );
  }
}
