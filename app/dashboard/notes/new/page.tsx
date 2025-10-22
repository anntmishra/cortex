import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import NoteEditor from '@/components/NoteEditor';

export default async function NewNotePage() {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  return <NoteEditor user={user} />;
}
