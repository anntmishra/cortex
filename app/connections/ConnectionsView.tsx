'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Search,
  FileText,
  TrendingUp,
  Zap,
  Info
} from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';
import KnowledgeGraph from '@/components/KnowledgeGraph';

interface Note {
  id: string;
  title: string;
  content: string;
  created_at: string;
}

export default function ConnectionsView() {
  const supabase = createClientComponentClient();
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [generating, setGenerating] = useState(false);
  const [embeddingsStatus, setEmbeddingsStatus] = useState<string>('');

  const loadNotes = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('notes')
      .select('id, title, content, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (data) {
      setNotes(data);
      if (data.length > 0 && !selectedNoteId) {
        setSelectedNoteId(data[0].id);
      }
    }
  }, [supabase, selectedNoteId]);

  useEffect(() => {
    loadNotes();
  }, [loadNotes]);

  const generateEmbeddings = async () => {
    setGenerating(true);
    setEmbeddingsStatus('Generating embeddings for your notes...');
    
    try {
      const response = await fetch('/api/embeddings/generate', {
        method: 'POST',
      });

      const result = await response.json();
      setEmbeddingsStatus(
        `✅ Generated embeddings for ${result.processed} notes! ${
          result.failed > 0 ? `(${result.failed} failed)` : ''
        }`
      );
      
      setTimeout(() => {
        setEmbeddingsStatus('');
        if (selectedNoteId) {
          // Reload to get fresh connections
          window.location.reload();
        }
      }, 3000);
    } catch (error) {
      setEmbeddingsStatus('❌ Failed to generate embeddings. Please try again.');
    } finally {
      setGenerating(false);
    }
  };

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col bg-black">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-indigo-600 rounded-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Semantic Connections</h1>
                <p className="text-sm text-gray-400">AI-powered knowledge graph</p>
              </div>
            </div>

            <button
              onClick={generateEmbeddings}
              disabled={generating}
              className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm font-medium transition-colors"
            >
              <Zap className="w-4 h-4" />
              <span>{generating ? 'Generating...' : 'Generate Embeddings'}</span>
            </button>
          </div>

          {embeddingsStatus && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-sm text-indigo-300"
            >
              {embeddingsStatus}
            </motion.div>
          )}
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Note List */}
        <div className="w-80 border-r border-zinc-800 bg-zinc-900/30 flex flex-col">
          <div className="p-4 border-b border-zinc-800">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes..."
                className="w-full pl-10 pr-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredNotes.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-sm">
                No notes found. Create some notes to see connections!
              </div>
            ) : (
              <div className="p-2 space-y-1">
                {filteredNotes.map((note) => (
                  <button
                    key={note.id}
                    onClick={() => setSelectedNoteId(note.id)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      selectedNoteId === note.id
                        ? 'bg-indigo-600 text-white'
                        : 'text-gray-300 hover:bg-zinc-800'
                    }`}
                  >
                    <div className="flex items-start space-x-2">
                      <FileText className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">
                          {note.title}
                        </div>
                        <div className="text-xs opacity-70 mt-1">
                          {new Date(note.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Panel */}
          <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
            <div className="flex items-start space-x-2 text-xs text-gray-400">
              <Info className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <div>
                <p className="mb-1">Select a note to visualize its semantic connections.</p>
                <p>Click &quot;Generate Embeddings&quot; to enable AI analysis.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content - Graph View */}
        <div className="flex-1 relative">
          {selectedNoteId ? (
            <KnowledgeGraph
              noteId={selectedNoteId}
              onNodeClick={(node) => {
                if (node.type === 'note' && node.id !== selectedNoteId) {
                  setSelectedNoteId(node.id);
                }
              }}
            />
          ) : (
            <div className="h-full flex items-center justify-center text-gray-500">
              <div className="text-center">
                <TrendingUp className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p className="text-lg">Select a note to view connections</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
