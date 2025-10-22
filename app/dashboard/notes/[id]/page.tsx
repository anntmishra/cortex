import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import NoteEditor from '@/components/NoteEditor';

export default async function EditNotePage({ params }: { params: { id: string } }) {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  // Fetch the note
  const { data: note } = await supabase
    .from('notes')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single();

  if (!note) {
    redirect('/dashboard');
  }

  return <NoteEditor user={user} note={note} />;
}
