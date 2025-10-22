import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import FolderManager from '@/components/FolderManager';

export default async function FoldersPage() {
  const supabase = await createClient();
  
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <FolderManager />
      </div>
    </div>
  );
}
