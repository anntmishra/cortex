'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Save, 
  X, 
  Bold, 
  Italic, 
  List, 
  Link2, 
  Image as ImageIcon,
  Tag,
  Folder,
  Star,
  MoreHorizontal,
  ArrowLeft,
  Plus,
  Sparkles,
  Calendar as CalendarIcon
} from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import TagInput from '@/components/TagInput';
import RichTextEditor from '@/components/RichTextEditor';
import SmartSourceCapture from '@/components/SmartSourceCapture';
import NoteAIAssistant from '@/components/NoteAIAssistant';
import MeetingScheduler from '@/components/MeetingScheduler';

interface NoteEditorProps {
  user: any;
  note?: any;
}

export default function NoteEditor({ user, note }: NoteEditorProps) {
  const router = useRouter();
  const supabase = createClientComponentClient();
  
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [isFavorite, setIsFavorite] = useState(note?.is_favorite || false);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [folderId, setFolderId] = useState(note?.folder_id || null);
  const [folders, setFolders] = useState<any[]>([]);
  const [showFolderMenu, setShowFolderMenu] = useState(false);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#6366f1');
  const [tagIds, setTagIds] = useState<string[]>([]);
  const [sources, setSources] = useState<any[]>([]);
  const [showAddSource, setShowAddSource] = useState(false);
  const [showSmartCapture, setShowSmartCapture] = useState(false);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceTitle, setSourceTitle] = useState('');
  const [sourceType, setSourceType] = useState('website');
  const [selectedText, setSelectedText] = useState('');
  const [contextBefore, setContextBefore] = useState('');
  const [contextAfter, setContextAfter] = useState('');
  const [paragraphNumber, setParagraphNumber] = useState<number | null>(null);
  const [authorName, setAuthorName] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [accessedDate] = useState(new Date().toISOString());
  const [showSnippetCapture, setShowSnippetCapture] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const isEditing = !!note;

  const folderColors = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Purple', value: '#9333ea' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#10b981' },
    { name: 'Yellow', value: '#f59e0b' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Cyan', value: '#06b6d4' },
  ];

  useEffect(() => {
    loadFolders();
    if (isEditing) {
      loadNoteTags();
      loadSources();
    }
  }, []);

  const loadFolders = async () => {
    const { data } = await supabase
      .from('folders')
      .select('*')
      .order('name');
    setFolders(data || []);
  };

  const loadNoteTags = async () => {
    const { data } = await supabase
      .from('note_tags')
      .select('tag_id')
      .eq('note_id', note.id);
    
    if (data) {
      setTagIds(data.map(nt => nt.tag_id));
    }
  };

  const loadSources = async () => {
    if (!note?.id) return;
    
    const { data } = await supabase
      .from('sources')
      .select('*')
      .eq('note_id', note.id)
      .order('created_at', { ascending: false });
    
    setSources(data || []);
  };

  const handleAddSource = async () => {
    if (!sourceUrl.trim() || !isEditing) return;

    try {
      const metadata: any = {
        accessed_date: accessedDate,
      };

      // Add provenance data if available
      if (selectedText) metadata.selected_text = selectedText;
      if (contextBefore) metadata.context_before = contextBefore;
      if (contextAfter) metadata.context_after = contextAfter;
      if (paragraphNumber !== null) metadata.paragraph_number = paragraphNumber;
      if (authorName) metadata.author = authorName;
      if (publishedDate) metadata.published_date = publishedDate;

      const { error } = await supabase
        .from('sources')
        .insert({
          note_id: note.id,
          url: sourceUrl,
          title: sourceTitle || sourceUrl,
          type: sourceType,
          metadata: metadata,
        });

      if (error) throw error;

      // Reset all fields
      setShowAddSource(false);
      setShowSnippetCapture(false);
      setSourceUrl('');
      setSourceTitle('');
      setSourceType('website');
      setSelectedText('');
      setContextBefore('');
      setContextAfter('');
      setParagraphNumber(null);
      setAuthorName('');
      setPublishedDate('');
      loadSources();
    } catch (error) {
      console.error('Error adding source:', error);
    }
  };

  const handleDeleteSource = async (sourceId: string) => {
    try {
      const { error } = await supabase
        .from('sources')
        .delete()
        .eq('id', sourceId);

      if (error) throw error;
      loadSources();
    } catch (error) {
      console.error('Error deleting source:', error);
    }
  };

  const handleSmartSourceSave = async (sourceData: any) => {
    if (!note?.id) return;

    try {
      const { error } = await supabase
        .from('sources')
        .insert({
          note_id: note.id,
          url: sourceData.url,
          title: sourceData.title,
          type: sourceData.type || 'website',
          metadata: sourceData.metadata,
        });

      if (error) throw error;
      await loadSources();
    } catch (error) {
      console.error('Error saving smart source:', error);
      throw error;
    }
  };

  // Auto-fetch title from URL when pasted
  const handleUrlChange = async (url: string) => {
    setSourceUrl(url);
    
    // Try to extract title from URL if no title is set
    if (!sourceTitle && url) {
      try {
        // Extract domain and path for a basic title
        const urlObj = new URL(url);
        const pathParts = urlObj.pathname.split('/').filter(p => p);
        const lastPart = pathParts[pathParts.length - 1];
        const suggestedTitle = lastPart 
          ? lastPart.replace(/[-_]/g, ' ').replace(/\.\w+$/, '')
          : urlObj.hostname;
        
        setSourceTitle(suggestedTitle.charAt(0).toUpperCase() + suggestedTitle.slice(1));
      } catch (e) {
        // Invalid URL, ignore
      }
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;

    try {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('folders')
        .insert({
          name: newFolderName,
          color: selectedColor,
          user_id: currentUser.id,
        })
        .select()
        .single();

      if (error) throw error;

      // Add new folder to list and select it
      setFolders([...folders, data]);
      setFolderId(data.id);
      setNewFolderName('');
      setSelectedColor('#6366f1');
      setShowCreateFolder(false);
      setShowFolderMenu(false);
    } catch (error) {
      console.error('Error creating folder:', error);
      alert('Failed to create folder. Please try again.');
    }
  };

  const saveNoteTags = async (noteId: string) => {
    // Delete existing tags
    await supabase
      .from('note_tags')
      .delete()
      .eq('note_id', noteId);

    // Insert new tags
    if (tagIds.length > 0) {
      await supabase
        .from('note_tags')
        .insert(tagIds.map(tagId => ({ note_id: noteId, tag_id: tagId })));
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Please add a title');
      return;
    }

    setSaving(true);
    try {
      let savedNoteId: string;
      
      if (isEditing) {
        // Update existing note
        const { error } = await supabase
          .from('notes')
          .update({
            title,
            content,
            is_favorite: isFavorite,
            folder_id: folderId,
            updated_at: new Date().toISOString(),
          })
          .eq('id', note.id);

        if (error) throw error;

        savedNoteId = note.id;
        await saveNoteTags(note.id);
      } else {
        // Create new note
        const { data, error } = await supabase
          .from('notes')
          .insert({
            title,
            content,
            user_id: user.id,
            is_favorite: isFavorite,
            folder_id: folderId,
          })
          .select()
          .single();

        if (error) throw error;

        savedNoteId = data.id;
        await saveNoteTags(data.id);
      }

      // Generate embedding in background (don't wait for it)
      fetch('/api/embeddings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteId: savedNoteId }),
      }).catch(err => {
        console.error('Error generating embedding (non-blocking):', err);
      });

      setLastSaved(new Date());
      setTimeout(() => {
        router.push('/dashboard');
      }, 500);
    } catch (error) {
      console.error('Error saving note:', error);
      alert('Failed to save note');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    const hasChanges = isEditing 
      ? (title !== note.title || content !== note.content || isFavorite !== note.is_favorite)
      : (title || content);

    if (hasChanges) {
      if (confirm('Discard changes?')) {
        router.push('/dashboard');
      }
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Editor Header */}
      <header className="bg-zinc-900/50 backdrop-blur-sm border-b border-zinc-800 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center space-x-3">
              <button
                onClick={handleCancel}
                className="p-2 text-gray-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <button 
                    onClick={() => setShowFolderMenu(!showFolderMenu)}
                    className={`p-2 rounded-md transition-colors ${
                      folderId
                        ? 'text-indigo-400 bg-indigo-600/20'
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    <Folder className="w-4 h-4" />
                  </button>
                  {showFolderMenu && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl z-10">
                      <div className="p-1 max-h-64 overflow-y-auto">
                        <button
                          onClick={() => {
                            setFolderId(null);
                            setShowFolderMenu(false);
                          }}
                          className={`w-full flex items-center space-x-2 px-3 py-2 rounded text-sm transition-colors ${
                            !folderId ? 'bg-zinc-800 text-white' : 'text-gray-400 hover:bg-zinc-800 hover:text-white'
                          }`}
                        >
                          <Folder className="w-4 h-4" />
                          <span>No Folder</span>
                        </button>
                        {folders.map((folder) => (
                          <button
                            key={folder.id}
                            onClick={() => {
                              setFolderId(folder.id);
                              setShowFolderMenu(false);
                            }}
                            className={`w-full flex items-center space-x-2 px-3 py-2 rounded text-sm transition-colors ${
                              folderId === folder.id ? 'bg-zinc-800 text-white' : 'text-gray-400 hover:bg-zinc-800 hover:text-white'
                            }`}
                          >
                            <Folder className="w-4 h-4" style={{ color: folder.color }} />
                            <span>{folder.name}</span>
                          </button>
                        ))}
                        <div className="border-t border-zinc-800 my-1" />
                        <button
                          onClick={() => {
                            setShowCreateFolder(true);
                            setShowFolderMenu(false);
                          }}
                          className="w-full flex items-center space-x-2 px-3 py-2 rounded text-sm text-indigo-400 hover:bg-zinc-800 hover:text-indigo-300 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Create New Folder</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-2 rounded-md transition-colors ${
                    isFavorite
                      ? 'text-yellow-500 hover:text-yellow-400'
                      : 'text-gray-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  <Star className={`w-4 h-4 ${isFavorite ? 'fill-yellow-500' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {lastSaved && (
                <span className="text-xs text-gray-500">
                  Saved {lastSaved.toLocaleTimeString()}
                </span>
              )}
              {isEditing && (
                <button
                  onClick={() => setShowAIAssistant(!showAIAssistant)}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    showAIAssistant
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>AI Assistant</span>
                </button>
              )}
              <button
                onClick={handleCancel}
                className="px-3 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !title.trim()}
                className="flex items-center space-x-2 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-md text-white text-sm font-medium transition-colors"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving...' : (isEditing ? 'Update Note' : 'Save Note')}</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Editor Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {/* Title Input */}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="w-full text-3xl font-bold bg-transparent border-none text-white placeholder-gray-600 focus:outline-none"
          />

          {/* Rich Text Editor with Slash Commands */}
          <RichTextEditor 
            value={content}
            onChange={setContent}
            placeholder="Start writing... Type / for commands"
          />

          {/* Note Info for Existing Notes */}
          {isEditing && note && (
            <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-zinc-800">
              <span>Created: {new Date(note.created_at).toLocaleDateString()} at {new Date(note.created_at).toLocaleTimeString()}</span>
              <span>Last updated: {new Date(note.updated_at).toLocaleDateString()} at {new Date(note.updated_at).toLocaleTimeString()}</span>
            </div>
          )}
        </div>

        {/* Tags Section */}
        <div className="mt-8 pt-8 border-t border-zinc-800">
          <h3 className="text-sm font-medium text-gray-400 mb-4">Tags</h3>
          <TagInput
            noteId={note?.id}
            selectedTags={tagIds}
            onTagsChange={setTagIds}
          />
        </div>

        {/* Source Tracking Section */}
        <div className="mt-8 pt-8 border-t border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-400">Sources</h3>
            {isEditing && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setShowSmartCapture(true)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg text-white text-xs font-medium transition-all shadow-lg shadow-indigo-500/25"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <span>Smart Capture</span>
                </button>
                <button
                  onClick={() => setShowAddSource(true)}
                  className="flex items-center space-x-2 px-3 py-1.5 bg-zinc-900/50 border border-zinc-800 hover:bg-zinc-800 rounded-lg text-gray-400 hover:text-white text-xs transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Manual</span>
                </button>
              </div>
            )}
          </div>
          
          {/* Sources List */}
          {sources.length > 0 ? (
            <div className="space-y-3">
              {sources.map((source) => {
                const metadata = source.metadata || {};
                const hasProvenance = metadata.selected_text || metadata.paragraph_number || metadata.author;
                
                return (
                  <div
                    key={source.id}
                    className="p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg group hover:border-zinc-700 transition-colors"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <Link2 className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                          <span className="text-sm font-medium text-white truncate">
                            {source.title}
                          </span>
                          <span className="text-xs text-gray-500 capitalize px-2 py-0.5 bg-zinc-800 rounded">
                            {source.type}
                          </span>
                          {hasProvenance && (
                            <span className="text-xs text-indigo-400 px-2 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded">
                              📍 Traceable
                            </span>
                          )}
                        </div>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-indigo-400 hover:text-indigo-300 truncate block"
                        >
                          {source.url}
                        </a>
                      </div>
                      <button
                        onClick={() => handleDeleteSource(source.id)}
                        className="ml-2 p-1 text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Provenance Details */}
                    {hasProvenance && (
                      <div className="mt-3 pt-3 border-t border-zinc-800/50 space-y-2">
                        {/* Selected Snippet */}
                        {metadata.selected_text && (
                          <div className="bg-indigo-500/5 border-l-2 border-indigo-500/50 pl-3 py-2">
                            <div className="text-xs text-gray-500 mb-1">Selected Snippet:</div>
                            <div className="text-sm text-gray-300 italic">
                              "{metadata.selected_text}"
                            </div>
                          </div>
                        )}

                        {/* Context */}
                        {(metadata.context_before || metadata.context_after) && (
                          <div className="text-xs text-gray-500 space-y-1">
                            {metadata.context_before && (
                              <div>
                                <span className="text-gray-600">Before:</span> {metadata.context_before}
                              </div>
                            )}
                            {metadata.context_after && (
                              <div>
                                <span className="text-gray-600">After:</span> {metadata.context_after}
                              </div>
                            )}
                          </div>
                        )}

                        {/* AI Summary */}
                        {metadata.summary && (
                          <div className="mt-2 p-3 bg-purple-500/5 border border-purple-500/20 rounded">
                            <div className="text-xs text-purple-300 font-medium mb-1 flex items-center space-x-1">
                              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                              </svg>
                              <span>AI Summary</span>
                            </div>
                            <div className="text-xs text-gray-300">{metadata.summary}</div>
                          </div>
                        )}

                        {/* Key Topics */}
                        {metadata.key_topics && metadata.key_topics.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-2">
                            {metadata.key_topics.map((topic: string, idx: number) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs rounded-full"
                              >
                                {topic}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Metadata Tags */}
                        <div className="flex flex-wrap gap-2 text-xs mt-2">
                          {metadata.paragraph_number && (
                            <span className="px-2 py-1 bg-zinc-800 text-gray-400 rounded">
                              ¶ {metadata.paragraph_number}
                            </span>
                          )}
                          {metadata.author && (
                            <span className="px-2 py-1 bg-zinc-800 text-gray-400 rounded">
                              👤 {metadata.author}
                            </span>
                          )}
                          {metadata.published_date && (
                            <span className="px-2 py-1 bg-zinc-800 text-gray-400 rounded">
                              📅 {new Date(metadata.published_date).toLocaleDateString()}
                            </span>
                          )}
                          {metadata.accessed_date && (
                            <span className="px-2 py-1 bg-zinc-800 text-gray-400 rounded">
                              🔍 Accessed {new Date(metadata.accessed_date).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-sm text-gray-500 text-center py-8 border border-dashed border-zinc-800 rounded-lg">
              No sources added yet. Add references, links, or citations to track your information sources.
            </div>
          )}
        </div>
      </main>

      {/* Create Folder Modal */}
      <AnimatePresence>
        {showCreateFolder && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowCreateFolder(false);
                setNewFolderName('');
                setSelectedColor('#6366f1');
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-zinc-800">
                <h3 className="text-lg font-semibold text-white">Create New Folder</h3>
                <button
                  onClick={() => {
                    setShowCreateFolder(false);
                    setNewFolderName('');
                    setSelectedColor('#6366f1');
                  }}
                  className="p-1 hover:bg-zinc-800 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Folder Name
                  </label>
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newFolderName.trim()) {
                        handleCreateFolder();
                      }
                    }}
                    placeholder="e.g., Work, Personal, Research"
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Color
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {folderColors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => setSelectedColor(color.value)}
                        className={`h-10 rounded-lg transition-all ${
                          selectedColor === color.value
                            ? 'ring-2 ring-white ring-offset-2 ring-offset-zinc-900 scale-110'
                            : 'hover:scale-105'
                        }`}
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 p-4 border-t border-zinc-800">
                <button
                  onClick={() => {
                    setShowCreateFolder(false);
                    setNewFolderName('');
                    setSelectedColor('#6366f1');
                  }}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateFolder}
                  disabled={!newFolderName.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm transition-colors"
                >
                  Create Folder
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add Source Modal */}
      <AnimatePresence>
        {showAddSource && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowAddSource(false);
                setSourceUrl('');
                setSourceTitle('');
                setSourceType('website');
              }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 border-b border-zinc-800">
                <div className="flex items-center space-x-2">
                  <Link2 className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-lg font-semibold text-white">Add Source</h3>
                </div>
                <button
                  onClick={() => {
                    setShowAddSource(false);
                    setSourceUrl('');
                    setSourceTitle('');
                    setSourceType('website');
                  }}
                  className="p-1 hover:bg-zinc-800 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                {/* Basic Info Section */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      URL <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="url"
                      value={sourceUrl}
                      onChange={(e) => handleUrlChange(e.target.value)}
                      placeholder="https://example.com/article"
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      autoFocus
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={sourceTitle}
                      onChange={(e) => setSourceTitle(e.target.value)}
                      placeholder="Source title (optional)"
                      className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['website', 'article', 'research', 'video', 'book', 'other'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setSourceType(type)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                            sourceType === type
                              ? 'bg-indigo-600 text-white'
                              : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                          }`}
                        >
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Provenance Section */}
                <div className="pt-4 border-t border-zinc-800">
                  <button
                    onClick={() => setShowSnippetCapture(!showSnippetCapture)}
                    className="flex items-center justify-between w-full text-left mb-3"
                  >
                    <span className="text-sm font-medium text-indigo-400">
                      📍 Source Provenance (Recommended)
                    </span>
                    <span className="text-xs text-gray-500">
                      {showSnippetCapture ? 'Hide' : 'Show'}
                    </span>
                  </button>
                  
                  <AnimatePresence>
                    {showSnippetCapture && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="space-y-4 overflow-hidden"
                      >
                        <div className="text-xs text-gray-500 mb-3 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                          💡 Capture the exact snippet and context. This makes your research traceable and trustworthy.
                        </div>

                        {/* Selected Text/Snippet */}
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Selected Snippet
                          </label>
                          <textarea
                            value={selectedText}
                            onChange={(e) => setSelectedText(e.target.value)}
                            placeholder="Paste the exact text you want to reference..."
                            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 min-h-[80px] text-sm"
                          />
                        </div>

                        {/* Context Before */}
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Context Before (Optional)
                          </label>
                          <input
                            type="text"
                            value={contextBefore}
                            onChange={(e) => setContextBefore(e.target.value)}
                            placeholder="Text that appears before the snippet..."
                            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                          />
                        </div>

                        {/* Context After */}
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Context After (Optional)
                          </label>
                          <input
                            type="text"
                            value={contextAfter}
                            onChange={(e) => setContextAfter(e.target.value)}
                            placeholder="Text that appears after the snippet..."
                            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                          />
                        </div>

                        {/* Paragraph Number */}
                        <div>
                          <label className="block text-sm font-medium text-gray-400 mb-2">
                            Paragraph/Section Number
                          </label>
                          <input
                            type="number"
                            value={paragraphNumber || ''}
                            onChange={(e) => setParagraphNumber(e.target.value ? parseInt(e.target.value) : null)}
                            placeholder="e.g., 3 (which paragraph)"
                            className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                          />
                        </div>

                        {/* Author & Date */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">
                              Author
                            </label>
                            <input
                              type="text"
                              value={authorName}
                              onChange={(e) => setAuthorName(e.target.value)}
                              placeholder="Author name"
                              className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-400 mb-2">
                              Published Date
                            </label>
                            <input
                              type="date"
                              value={publishedDate}
                              onChange={(e) => setPublishedDate(e.target.value)}
                              className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 p-4 border-t border-zinc-800">
                <button
                  onClick={() => {
                    setShowAddSource(false);
                    setSourceUrl('');
                    setSourceTitle('');
                    setSourceType('website');
                  }}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddSource}
                  disabled={!sourceUrl.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm transition-colors"
                >
                  Add Source
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Smart Source Capture Modal */}
      {isEditing && (
        <SmartSourceCapture
          isOpen={showSmartCapture}
          onClose={() => setShowSmartCapture(false)}
          onSave={handleSmartSourceSave}
          noteId={note.id}
        />
      )}

      {/* AI Assistant Sidebar */}
      {isEditing && (
        <NoteAIAssistant
          isOpen={showAIAssistant}
          onClose={() => setShowAIAssistant(false)}
          noteId={note.id}
          noteTitle={title}
          noteContent={content}
        />
      )}
    </div>
  );
}
