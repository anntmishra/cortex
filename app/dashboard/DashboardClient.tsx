'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { 
  BookOpen, 
  FolderOpen, 
  Search, 
  Plus, 
  LogOut, 
  Settings,
  User,
  Star,
  Clock,
  Tag,
  FileText,
  MoreVertical,
  Filter,
  Grid3X3,
  List,
  TrendingUp,
  Zap,
  Brain,
  Sparkles,
  Calendar,
  Hash,
  Link2,
  ChevronDown,
  Bell,
  Moon,
  Sun,
  X,
  Folder,
  Loader2,
  Trash2,
  AlertCircle
} from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';
import { motion, AnimatePresence } from 'framer-motion';
import CommandPalette from '@/components/CommandPalette';
import { ToastContainer } from '@/components/Toast';
import NotePreviewCard from '@/components/NotePreviewCard';
import FolderManager from '@/components/FolderManager';
import CortexLogo from '@/components/CortexLogo';
import EmptyState from '@/components/EmptyState';
import TagInput from '@/components/TagInput';
import ContextChat from '@/components/ContextChat';
import TemplatesModal from '@/components/TemplatesModal';
import NotificationPanel from '@/components/NotificationPanel';
import SettingsPanel from '@/components/SettingsPanel';
import KnowledgeGraph from '@/components/KnowledgeGraph';
import { useDebounce } from '@/lib/hooks/useDebounce';
import type { NoteTemplate } from '@/lib/templates';

interface DashboardClientProps {
  user: any;
  profile: any;
}

export default function DashboardClient({ user, profile }: DashboardClientProps) {
  const router = useRouter();
  const supabase = createClientComponentClient();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedTab, setSelectedTab] = useState('all');
  const [notes, setNotes] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalNotes: 0,
    favorites: 0,
    folders: 0,
    tags: 0,
    thisWeek: 0,
  });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [quickActions, setQuickActions] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showCommandPalette, setShowCommandPalette] = useState(false);
  const [showFAB, setShowFAB] = useState(false);
  const [toasts, setToasts] = useState<Array<{ id: string; type: 'success' | 'error' | 'warning' | 'info'; message: string }>>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [showCreateFolderModal, setShowCreateFolderModal] = useState(false);
  const [showCreateNoteModal, setShowCreateNoteModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#6366f1');
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteFolderId, setNewNoteFolderId] = useState<string | null>(null);
  const [newNoteTags, setNewNoteTags] = useState<string[]>([]);
  const [folders, setFolders] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [selectedTagId, setSelectedTagId] = useState<string | null>(null);
  const [showContextChat, setShowContextChat] = useState(false);
  const [generatingEmbeddings, setGeneratingEmbeddings] = useState(false);
  const [showTemplatesModal, setShowTemplatesModal] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<NoteTemplate | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showKnowledgeGraph, setShowKnowledgeGraph] = useState(false);
  const [tagToDelete, setTagToDelete] = useState<any>(null);
  const [showDeleteTagModal, setShowDeleteTagModal] = useState(false);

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

  const addToast = (type: 'success' | 'error' | 'warning' | 'info', message: string) => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, type, message }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const handleSearch = useCallback(async (query: string) => {
    const { data } = await supabase
      .from('notes')
      .select(`
        *,
        folders (
          id,
          name,
          color
        ),
        note_tags (
          tags (
            id,
            name,
            color
          )
        )
      `)
      .or(`title.ilike.%${query}%,content.ilike.%${query}%`)
      .order('updated_at', { ascending: false })
      .limit(50);
    
    // Transform the data to flatten tags array
    const notesWithTags = data?.map(note => ({
      ...note,
      tags: note.note_tags?.map((nt: any) => nt.tags).filter(Boolean) || [],
      folder: note.folders || null,
    })) || [];
    
    setNotes(notesWithTags);
  }, [supabase]);

  const loadNotes = useCallback(async () => {
    let query = supabase
      .from('notes')
      .select(`
        *,
        folders (
          id,
          name,
          color
        ),
        note_tags (
          tags (
            id,
            name,
            color
          )
        )
      `);

    // Filter by tab
    if (selectedTab === 'favorites') {
      query = query.eq('is_favorite', true);
    }

    // Filter by folder
    if (selectedFolderId) {
      query = query.eq('folder_id', selectedFolderId);
    }

    const { data } = await query
      .order('updated_at', { ascending: false })
      .limit(50);

    // Transform the data to flatten tags array
    let notesWithTags = data?.map(note => ({
      ...note,
      tags: note.note_tags?.map((nt: any) => nt.tags).filter(Boolean) || [],
      folder: note.folders || null,
    })) || [];

    // Filter by tag if a tag is selected
    if (selectedTagId) {
      notesWithTags = notesWithTags.filter(note => 
        note.tags.some((tag: any) => tag.id === selectedTagId)
      );
    }

    setNotes(notesWithTags);
  }, [supabase, selectedTab, selectedFolderId, selectedTagId]);

  const loadStats = useCallback(async () => {
    // Calculate date for "this week" (last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const oneWeekAgoISO = oneWeekAgo.toISOString();

    const [notesCount, favoritesCount, foldersCount, tagsCount, thisWeekCount] = await Promise.all([
      supabase.from('notes').select('id', { count: 'exact', head: true }),
      supabase.from('notes').select('id', { count: 'exact', head: true }).eq('is_favorite', true),
      supabase.from('folders').select('id', { count: 'exact', head: true }),
      supabase.from('tags').select('id', { count: 'exact', head: true }),
      supabase.from('notes').select('id', { count: 'exact', head: true }).gte('created_at', oneWeekAgoISO),
    ]);

    setStats({
      totalNotes: notesCount.count || 0,
      favorites: favoritesCount.count || 0,
      folders: foldersCount.count || 0,
      tags: tagsCount.count || 0,
      thisWeek: thisWeekCount.count || 0,
    });
  }, [supabase]);

  const loadFolders = useCallback(async () => {
    const { data } = await supabase
      .from('folders')
      .select('*')
      .order('name');
    setFolders(data || []);
  }, [supabase]);

  const loadTags = useCallback(async () => {
    const { data } = await supabase
      .from('tags')
      .select('*')
      .order('name');
    setTags(data || []);
  }, [supabase]);

  const loadRecentActivity = useCallback(async () => {
    const { data } = await supabase
      .from('notes')
      .select('id, title, created_at, updated_at')
      .order('updated_at', { ascending: false })
      .limit(5);
    
    setRecentActivity(data || []);
  }, [supabase]);

  const handleSignOut = useCallback(async () => {
    setLoading(true);
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  }, [supabase, router]);

  const handleCreateNote = useCallback(() => {
    setShowCreateNoteModal(true);
  }, []);

  const handleQuickCreateNote = useCallback(() => {
    router.push('/dashboard/notes/new');
    addToast('info', '📝 Opening note editor...');
  }, [router]);

  const handleGenerateEmbeddings = useCallback(async () => {
    setGeneratingEmbeddings(true);
    addToast('info', '🔄 Generating embeddings for your notes...');
    
    try {
      const response = await fetch('/api/embeddings/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      const data = await response.json();

      if (response.ok) {
        if (data.processed > 0) {
          addToast('success', `✅ Generated embeddings for ${data.processed} notes!`);
        } else {
          addToast('info', '✨ All notes already have embeddings!');
        }
      } else {
        throw new Error(data.error || 'Failed to generate embeddings');
      }
    } catch (error: any) {
      console.error('Error generating embeddings:', error);
      addToast('error', error.message || 'Failed to generate embeddings');
    } finally {
      setGeneratingEmbeddings(false);
    }
  }, []);

  const handleSelectTemplate = useCallback(async (template: NoteTemplate) => {
    try {
      // Determine the title - use template name if blank template
      const noteTitle = template.id === 'blank' ? 'Untitled Note' : template.name;
      
      // Create note with template content
      const { data, error } = await supabase
        .from('notes')
        .insert({
          title: noteTitle,
          content: template.content,
          user_id: user.id,
          is_favorite: false,
          folder_id: selectedFolderId,
        })
        .select()
        .single();

      if (error) throw error;

      // Add template tags if any
      if (template.tags && template.tags.length > 0) {
        // First, find or create the tags
        for (const tagName of template.tags) {
          const { data: existingTag } = await supabase
            .from('tags')
            .select('id')
            .eq('name', tagName)
            .eq('user_id', user.id)
            .single();

          let tagId = existingTag?.id;

          if (!tagId) {
            // Create new tag
            const { data: newTag } = await supabase
              .from('tags')
              .insert({ name: tagName, user_id: user.id, color: template.color })
              .select()
              .single();
            tagId = newTag?.id;
          }

          if (tagId) {
            // Link tag to note
            await supabase
              .from('note_tags')
              .insert({ note_id: data.id, tag_id: tagId });
          }
        }
      }

      addToast('success', `✅ Created note from "${template.name}" template`);
      router.push(`/dashboard/notes/${data.id}`);
    } catch (error) {
      console.error('Error creating note from template:', error);
      addToast('error', 'Failed to create note from template');
    }
  }, [supabase, user, selectedFolderId, router]);

  const handleCreateNoteWithDetails = useCallback(async () => {
    if (!newNoteTitle.trim()) {
      addToast('warning', 'Please enter a note title');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('notes')
        .insert({
          title: newNoteTitle,
          content: '',
          user_id: user.id,
          is_favorite: false,
          folder_id: newNoteFolderId,
        })
        .select()
        .single();

      if (error) throw error;

      // Save tags if any
      if (newNoteTags.length > 0) {
        await supabase
          .from('note_tags')
          .insert(newNoteTags.map(tagId => ({ note_id: data.id, tag_id: tagId })));
      }

      // Reset form
      setNewNoteTitle('');
      setNewNoteFolderId(null);
      setNewNoteTags([]);
      setShowCreateNoteModal(false);

      // Navigate to edit the new note
      addToast('success', '✅ Note created successfully');
      router.push(`/dashboard/notes/${data.id}`);
    } catch (error) {
      console.error('Error creating note:', error);
      addToast('error', 'Failed to create note');
    }
  }, [supabase, user, newNoteTitle, newNoteFolderId, newNoteTags, router]);

  const handleToggleFavorite = useCallback(async (noteId: string, isFavorite: boolean) => {
    try {
      const { error } = await supabase
        .from('notes')
        .update({ is_favorite: !isFavorite })
        .eq('id', noteId);

      if (error) throw error;

      setNotes(prev => prev.map(note => 
        note.id === noteId ? { ...note, is_favorite: !isFavorite } : note
      ));

      addToast('success', isFavorite ? 'Removed from favorites' : '⭐ Added to favorites');
    } catch (error) {
      addToast('error', 'Failed to update favorite');
    }
  }, [supabase]);

  const handleDeleteNote = useCallback(async (noteId: string) => {
    if (!confirm('Delete this note?')) return;

    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId);

      if (error) throw error;

      setNotes(prev => prev.filter(note => note.id !== noteId));
      loadStats(); // Reload stats after deletion
      addToast('success', '🗑️ Note deleted');
    } catch (error) {
      addToast('error', 'Failed to delete note');
    }
  }, [supabase, loadStats]);

  const handleDeleteTag = useCallback(async (tagId: string) => {
    try {
      // First, delete all note_tags relationships
      const { error: noteTagsError } = await supabase
        .from('note_tags')
        .delete()
        .eq('tag_id', tagId);

      if (noteTagsError) throw noteTagsError;

      // Then delete the tag itself
      const { error: tagError } = await supabase
        .from('tags')
        .delete()
        .eq('id', tagId);

      if (tagError) throw tagError;

      // Update local state
      setTags(prev => prev.filter(tag => tag.id !== tagId));
      if (selectedTagId === tagId) {
        setSelectedTagId(null);
      }
      
      // Reload notes to update their tag associations
      await loadNotes();
      loadStats();
      
      setShowDeleteTagModal(false);
      setTagToDelete(null);
      addToast('success', '🗑️ Tag deleted successfully');
    } catch (error) {
      console.error('Error deleting tag:', error);
      addToast('error', 'Failed to delete tag');
    }
  }, [supabase, selectedTagId, loadNotes, loadStats]);

  const handleCreateFolder = useCallback(async () => {
    if (!newFolderName.trim()) {
      addToast('warning', 'Please enter a folder name');
      return;
    }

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

      setNewFolderName('');
      setSelectedColor('#6366f1');
      setShowCreateFolderModal(false);
      loadStats(); // Reload stats to update folder count
      addToast('success', `📁 Folder "${data.name}" created`);
    } catch (error) {
      console.error('Error creating folder:', error);
      addToast('error', 'Failed to create folder');
    }
  }, [supabase, newFolderName, selectedColor, loadStats]);

  const handleOpenNote = useCallback((noteId: string) => {
    addToast('info', '📖 Opening note...');
    router.push(`/dashboard/notes/${noteId}`);
  }, [router]);

  const handleFocusSearch = useCallback(() => {
    searchInputRef.current?.focus();
    addToast('success', '🔍 Search bar focused');
  }, []);

  const handleFilterFavorites = useCallback(() => {
    setSelectedTab('favorites');
    setSelectedFolderId(null);
    setSelectedTagId(null);
    addToast('success', '⭐ Showing favorite notes');
  }, []);

  useEffect(() => {
    loadNotes();
    loadStats();
    loadRecentActivity();
    loadFolders();
    loadTags();
  }, [selectedTab, selectedFolderId, selectedTagId, loadNotes, loadStats, loadRecentActivity, loadFolders, loadTags]);

  // Debounced search effect
  useEffect(() => {
    if (debouncedSearchQuery) {
      handleSearch(debouncedSearchQuery);
    } else if (searchQuery === '') {
      loadNotes();
    }
  }, [debouncedSearchQuery, handleSearch, loadNotes, searchQuery]);

  // Show FAB on scroll
  useEffect(() => {
    const handleScroll = () => {
      setShowFAB(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K for command palette
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandPalette(true);
      }
      // Cmd/Ctrl + N for new note
      if ((e.metaKey || e.ctrlKey) && e.key === 'n') {
        e.preventDefault();
        handleCreateNote();
      }
      // Esc to close command palette
      if (e.key === 'Escape') {
        setShowCommandPalette(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleCreateNote]);

  return (
    <div className="min-h-screen bg-black">
      {/* Command Palette */}
      <CommandPalette 
        isOpen={showCommandPalette}
        onClose={() => setShowCommandPalette(false)}
        onCreateNote={handleCreateNote}
        onCreateFolder={() => setShowCreateFolderModal(true)}
        onOpenContextChat={() => setShowContextChat(true)}
        onOpenSettings={() => setShowSettings(true)}
        onOpenKnowledgeGraph={() => setShowKnowledgeGraph(true)}
        onFilterFavorites={handleFilterFavorites}
        onFocusSearch={handleFocusSearch}
        onSignOut={handleSignOut}
        onShowToast={addToast}
      />
      {/* Clean Header */}
      <header className="bg-zinc-900/50 backdrop-blur-sm border-b border-zinc-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14">
            {/* Logo */}
            <CortexLogo size={28} animated={true} />

            {/* Search Bar */}
            <div className="flex-1 max-w-xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search notes..."
                  className="w-full pl-9 pr-3 py-1.5 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>

            {/* Right Menu */}
            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setQuickActions(!quickActions)}
                className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 text-xs text-gray-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Quick Actions</span>
              </button>
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 text-gray-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
              </button>
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 text-gray-400 hover:text-white hover:bg-zinc-800 rounded-md transition-colors"
              >
                <Settings className="w-4 h-4" />
              </button>
              
              <div className="relative">
                <button
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 px-2 py-1.5 rounded-md hover:bg-zinc-800 transition-colors"
                >
                  <div className="w-7 h-7 rounded-full bg-indigo-600 flex items-center justify-center">
                    <span className="text-xs font-medium text-white">
                      {(profile?.full_name || user.email)?.[0]?.toUpperCase()}
                    </span>
                  </div>
                  <ChevronDown className="w-3 h-3 text-gray-400" />
                </button>

                <AnimatePresence>
                  {showUserMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl overflow-hidden z-50"
                    >
                      <div className="p-3 border-b border-zinc-800">
                        <p className="text-sm font-medium text-white truncate">{profile?.full_name || user.email?.split('@')[0]}</p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                      <div className="p-1">
                        <button
                          onClick={handleSignOut}
                          disabled={loading}
                          className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded transition-colors disabled:opacity-50"
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Quick Actions Panel */}
        <AnimatePresence>
          {quickActions && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-gradient-to-r from-indigo-600/10 via-purple-600/10 to-pink-600/10 border border-indigo-500/20 rounded-lg p-4"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-sm font-medium text-white">Quick Actions</h3>
                </div>
                <button 
                  onClick={() => setQuickActions(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                <button 
                  onClick={handleCreateNote}
                  className="flex items-center space-x-2 px-4 py-3 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white transition-colors group"
                >
                  <Plus className="w-4 h-4 text-indigo-400 group-hover:scale-110 transition-transform" />
                  <span>New Note</span>
                </button>
                <button 
                  onClick={() => setShowTemplatesModal(true)}
                  className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-pink-600/20 to-orange-600/20 hover:from-pink-600/30 hover:to-orange-600/30 border border-pink-500/30 rounded-lg text-sm text-white transition-all group"
                >
                  <FileText className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
                  <span>From Template</span>
                </button>
                <button 
                  onClick={() => setShowCreateFolderModal(true)}
                  className="flex items-center space-x-2 px-4 py-3 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-700 rounded-lg text-sm text-white transition-colors group"
                >
                  <FolderOpen className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                  <span>New Folder</span>
                </button>
                <button 
                  onClick={handleGenerateEmbeddings}
                  disabled={generatingEmbeddings}
                  className="flex items-center space-x-2 px-4 py-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/30 rounded-lg text-sm text-white transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {generatingEmbeddings ? (
                    <>
                      <Loader2 className="w-4 h-4 text-green-400 animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 text-green-400 group-hover:scale-110 transition-transform" />
                      <span>Sync AI</span>
                    </>
                  )}
                </button>
                <button 
                  onClick={() => setShowContextChat(true)}
                  className="flex items-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 hover:from-purple-600/30 hover:to-indigo-600/30 border border-purple-500/30 rounded-lg text-sm text-white transition-all group relative overflow-hidden"
                >
                  <Sparkles className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
                  <span>Context Chat</span>
                  <span className="absolute top-1 right-1 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Clean Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20 space-y-3">
              {/* Create Note Button */}
              <button
                onClick={handleCreateNote}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm font-medium transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New Note</span>
              </button>

              {/* Navigation */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2">
                <nav className="space-y-1">
                  <button
                    onClick={() => {
                      setSelectedTab('all');
                      setSelectedFolderId(null);
                    }}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedTab === 'all' && !selectedFolderId
                        ? 'bg-zinc-800 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span className="flex-1 text-left">All Notes</span>
                    <span className="text-xs text-gray-500">{stats.totalNotes}</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTab('favorites');
                      setSelectedFolderId(null);
                    }}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedTab === 'favorites'
                        ? 'bg-zinc-800 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                  >
                    <Star className="w-4 h-4" />
                    <span className="flex-1 text-left">Favorites</span>
                    <span className="text-xs text-gray-500">{stats.favorites}</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTab('recent');
                      setSelectedFolderId(null);
                    }}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedTab === 'recent'
                        ? 'bg-zinc-800 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span className="flex-1 text-left">Recent</span>
                  </button>
                  <button
                    onClick={() => router.push('/connections')}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors text-gray-400 hover:text-white hover:bg-zinc-800/50 group`}
                  >
                    <Sparkles className="w-4 h-4 group-hover:text-indigo-400 transition-colors" />
                    <span className="flex-1 text-left">Connections</span>
                    <span className="text-xs px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded">AI</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedTab('tags');
                      setSelectedFolderId(null);
                      setSelectedTagId(null);
                    }}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                      selectedTab === 'tags'
                        ? 'bg-zinc-800 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
                    }`}
                  >
                    <Tag className="w-4 h-4" />
                    <span className="flex-1 text-left">Browse Tags</span>
                    <span className="text-xs text-gray-500">{stats.tags}</span>
                  </button>
                  <button
                    onClick={() => router.push('/extension')}
                    className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors text-gray-400 hover:text-white hover:bg-zinc-800/50 group`}
                  >
                    <svg className="w-4 h-4 group-hover:text-purple-400 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <line x1="9" y1="3" x2="9" y2="21"/>
                    </svg>
                    <span className="flex-1 text-left">Get Extension</span>
                    <span className="text-xs px-1.5 py-0.5 bg-purple-500/10 text-purple-400 rounded">New</span>
                  </button>
                </nav>
              </div>

              {/* Folders */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2">
                <div className="px-3 py-2 flex items-center justify-between">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">Folders</h3>
                  <button
                    onClick={() => router.push('/dashboard/folders')}
                    className="text-xs text-indigo-400 hover:text-indigo-300"
                  >
                    Manage
                  </button>
                </div>
                <FolderManager 
                  compact 
                  onSelectFolder={(folderId) => {
                    setSelectedFolderId(folderId);
                    setSelectedTab('all');
                    setSelectedTagId(null);
                  }}
                  selectedFolderId={selectedFolderId}
                />
              </div>

              {/* Tags */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-2">
                <div className="px-3 py-2 flex items-center justify-between">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">Tags</h3>
                  {tags.length > 0 && (
                    <button
                      onClick={() => {
                        setSelectedTagId(null);
                        setSelectedTab('all');
                        setSelectedFolderId(null);
                      }}
                      className="text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {tags.length > 0 ? (
                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {tags.map((tag) => (
                      <button
                        key={tag.id}
                        onClick={() => {
                          setSelectedTagId(tag.id);
                          setSelectedTab('all');
                          setSelectedFolderId(null);
                        }}
                        className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
                          selectedTagId === tag.id ? 'bg-zinc-800 text-white' : 'text-gray-400 hover:bg-zinc-800/50 hover:text-white'
                        }`}
                      >
                        <Hash className="w-3 h-3" style={{ color: tag.color }} />
                        <span className="flex-1 text-left truncate">{tag.name}</span>
                        <span className="text-xs text-gray-600">
                          {notes.filter(note => note.tags?.some((t: any) => t.id === tag.id)).length}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="px-3 py-4 text-center">
                    <p className="text-xs text-gray-500">No tags yet</p>
                    <p className="text-xs text-gray-600 mt-1">Add tags to your notes</p>
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Statistics</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Total Notes</span>
                    <span className="font-medium text-white">{stats.totalNotes}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Folders</span>
                    <span className="font-medium text-white">{stats.folders}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Tags</span>
                    <span className="font-medium text-white">{stats.tags}</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              {recentActivity.length > 0 && (
                <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-3">
                  <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Recent Activity</h3>
                  <div className="space-y-2">
                    {recentActivity.map((item) => (
                      <div 
                        key={item.id}
                        className="flex items-start space-x-2 text-xs cursor-pointer hover:bg-zinc-800/50 p-2 rounded transition-colors"
                      >
                        <FileText className="w-3 h-3 text-gray-500 mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-white truncate">{item.title}</p>
                          <p className="text-gray-500 text-[10px]">
                            {new Date(item.updated_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Productivity Tips */}
              <div className="bg-gradient-to-br from-indigo-600/10 to-purple-600/10 border border-indigo-500/20 rounded-lg p-3">
                <div className="flex items-center space-x-2 mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <h3 className="text-xs font-medium text-white">Pro Tip</h3>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Use <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-[10px] text-white">Cmd+K</kbd> to quickly search your notes
                </p>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {/* Extension Promotion Banner */}
            <div className="mb-6 bg-gradient-to-r from-purple-600/10 via-indigo-600/10 to-purple-600/10 border border-purple-500/30 rounded-xl p-5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-indigo-500/5"></div>
              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                      <line x1="9" y1="3" x2="9" y2="21"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-white flex items-center gap-2">
                      Get the Chrome Extension
                      <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 text-xs font-medium rounded-full">NEW</span>
                    </h3>
                    <p className="text-sm text-gray-400 mt-0.5">
                      Capture content from any website directly to Cortex with one click
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => router.push('/extension')}
                  className="px-5 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-lg font-medium transition-all hover:shadow-lg hover:shadow-purple-500/30 flex items-center space-x-2 flex-shrink-0"
                >
                  <span>Install Now</span>
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Welcome Message */}
            {notes.length > 0 && (
              <div className="mb-6 bg-gradient-to-r from-indigo-600/5 via-purple-600/5 to-pink-600/5 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-white mb-1">
                      Welcome back, {profile?.full_name || user.email?.split('@')[0]}! 👋
                    </h2>
                    <p className="text-sm text-gray-400">
                      You have {stats.totalNotes} {stats.totalNotes === 1 ? 'note' : 'notes'} in your knowledge base
                    </p>
                  </div>
                  <div className="hidden md:flex items-center space-x-2">
                    <div className="text-right">
                      <p className="text-xs text-gray-500">This week</p>
                      <p className="text-lg font-semibold text-indigo-400">
                        {stats.thisWeek > 0 ? `+${stats.thisWeek}` : stats.thisWeek}
                      </p>
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                </div>
              </div>
            )}

            {/* Header Controls */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-xl font-semibold text-white flex items-center gap-2">
                  {selectedTagId ? (
                    <>
                      <Hash className="w-5 h-5" style={{ color: tags.find(t => t.id === selectedTagId)?.color }} />
                      <span>{tags.find(t => t.id === selectedTagId)?.name}</span>
                    </>
                  ) : (
                    <>
                      {selectedTab === 'all' && 'All Notes'}
                      {selectedTab === 'favorites' && 'Favorites'}
                      {selectedTab === 'recent' && 'Recent'}
                      {selectedTab === 'tags' && 'Tags'}
                    </>
                  )}
                </h1>
                <p className="text-sm text-gray-500 mt-0.5">
                  {notes.length > 0 ? `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}` : 'No notes yet'}
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <div className="flex items-center bg-zinc-900/50 border border-zinc-800 rounded-lg p-0.5">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-1.5 rounded transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-zinc-800 text-white'
                        : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-1.5 rounded transition-colors ${
                      viewMode === 'list'
                        ? 'bg-zinc-800 text-white'
                        : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
                <button className="flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 rounded-lg text-gray-400 hover:text-white text-sm transition-colors">
                  <Filter className="w-4 h-4" />
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Notes Display */}
            {notes.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-xl p-16 text-center"
              >
                <div className="max-w-2xl mx-auto">
                  {/* Animated Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring" }}
                    className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 flex items-center justify-center relative"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl blur-xl opacity-20 animate-pulse"></div>
                    {selectedTab === 'favorites' ? (
                      <Star className="w-10 h-10 text-yellow-400 relative z-10" />
                    ) : selectedTab === 'recent' ? (
                      <Clock className="w-10 h-10 text-indigo-400 relative z-10" />
                    ) : selectedTab === 'tags' ? (
                      <Tag className="w-10 h-10 text-pink-400 relative z-10" />
                    ) : selectedFolderId ? (
                      <Folder className="w-10 h-10 text-purple-400 relative z-10" />
                    ) : (
                      <BookOpen className="w-10 h-10 text-indigo-400 relative z-10" />
                    )}
                  </motion.div>

                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-2xl font-bold text-white mb-3"
                  >
                    {selectedTab === 'favorites' ? 'No Favorite Notes Yet' :
                     selectedTab === 'recent' ? 'No Recent Notes' :
                     selectedTab === 'tags' ? 'No Tagged Notes' :
                     selectedFolderId ? 'No Notes in This Folder' :
                     'Start Your Knowledge Journey'}
                  </motion.h2>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="text-gray-400 mb-8 max-w-md mx-auto"
                  >
                    {selectedTab === 'favorites' ? (
                      <>
                        Star your important notes to find them quickly here. 
                        <span className="text-yellow-400"> Click the star icon on any note to add it to favorites.</span>
                      </>
                    ) : selectedTab === 'recent' ? (
                      <>
                        Your recently accessed notes will appear here.
                        <span className="text-indigo-400"> Start creating or opening notes to see them here.</span>
                      </>
                    ) : selectedTab === 'tags' ? (
                      <>
                        Notes with tags will appear here. 
                        <span className="text-pink-400"> Add tags to your notes to organize them better.</span>
                      </>
                    ) : selectedFolderId ? (
                      <>
                        This folder is empty. 
                        <span className="text-purple-400"> Create a note and assign it to this folder.</span>
                      </>
                    ) : (
                      <>
                        Create your first note and unlock the power of AI-enhanced note-taking. 
                        <span className="text-indigo-400"> Your ideas deserve better organization.</span>
                      </>
                    )}
                  </motion.p>

                  {/* Action Buttons - Hide for favorites tab */}
                  {selectedTab !== 'favorites' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
                    >
                      <button
                        onClick={handleCreateNote}
                        className="group flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg text-white font-medium transition-all shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40"
                      >
                        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                        <span>
                          {selectedTab === 'recent' || selectedTab === 'tags' || selectedFolderId 
                            ? 'Create New Note' 
                            : 'Create Your First Note'}
                        </span>
                      </button>
                      {!selectedTab || selectedTab === 'all' ? (
                        <button className="flex items-center space-x-2 px-6 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-white transition-colors">
                          <Sparkles className="w-5 h-5" />
                          <span>Take a Tour</span>
                        </button>
                      ) : null}
                    </motion.div>
                  )}

                  {/* Helpful tip for favorites */}
                  {selectedTab === 'favorites' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="mb-12"
                    >
                      <div className="inline-flex items-center space-x-2 px-4 py-2 bg-yellow-600/10 border border-yellow-500/20 rounded-lg">
                        <Star className="w-4 h-4 text-yellow-400" />
                        <span className="text-sm text-gray-300">
                          Go to <span className="text-white font-medium">All Notes</span> and click the star icon on notes you want to favorite
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {/* Feature Grid - Only show on "all notes" tab */}
                  {(!selectedTab || selectedTab === 'all') && !selectedFolderId && (
                    <motion.div 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left"
                    >
                      <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 hover:border-indigo-500/30 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600/20 to-indigo-600/5 flex items-center justify-center mb-3">
                          <Brain className="w-5 h-5 text-indigo-400" />
                        </div>
                        <h3 className="text-sm font-semibold text-white mb-2">Smart Search</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          Find notes by meaning, not just keywords. AI understands context.
                        </p>
                      </div>

                      <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 hover:border-purple-500/30 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600/20 to-purple-600/5 flex items-center justify-center mb-3">
                          <Link2 className="w-5 h-5 text-purple-400" />
                        </div>
                        <h3 className="text-sm font-semibold text-white mb-2">Source Tracking</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          Never lose track of where your ideas came from. Reference with ease.
                        </p>
                      </div>

                      <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 hover:border-pink-500/30 transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-600/20 to-pink-600/5 flex items-center justify-center mb-3">
                          <TrendingUp className="w-5 h-5 text-pink-400" />
                        </div>
                        <h3 className="text-sm font-semibold text-white mb-2">Knowledge Graph</h3>
                        <p className="text-xs text-gray-500 leading-relaxed">
                          See how your ideas connect. Discover insights you didn't know existed.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* Keyboard Shortcuts Hint */}
                  {(!selectedTab || selectedTab === 'all') && !selectedFolderId && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="mt-8 pt-8 border-t border-zinc-800"
                    >
                      <p className="text-xs text-gray-500 mb-3">Keyboard Shortcuts</p>
                      <div className="flex items-center justify-center gap-4 flex-wrap">
                        <div className="flex items-center space-x-2 text-xs">
                          <kbd className="px-2 py-1 bg-zinc-800 rounded text-gray-400 font-mono">⌘ K</kbd>
                          <span className="text-gray-500">Quick Search</span>
                        </div>
                        <div className="flex items-center space-x-2 text-xs">
                          <kbd className="px-2 py-1 bg-zinc-800 rounded text-gray-400 font-mono">⌘ N</kbd>
                          <span className="text-gray-500">New Note</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ) : selectedTab === 'tags' && !selectedTagId ? (
              /* Tags Browse View */
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-pink-600/5 via-purple-600/5 to-indigo-600/5 border border-zinc-800 rounded-lg p-4">
                  <h3 className="text-sm font-medium text-white mb-1">Browse by Tags</h3>
                  <p className="text-xs text-gray-400">Click on any tag to view notes with that tag</p>
                </div>
                
                {tags.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {tags.map((tag) => {
                      const tagNoteCount = notes.filter(note => 
                        note.tags?.some((t: any) => t.id === tag.id)
                      ).length;
                      
                      return (
                        <motion.div
                          key={tag.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          whileHover={{ scale: 1.02 }}
                          className="group relative"
                        >
                          <button
                            onClick={() => {
                              setSelectedTagId(tag.id);
                              setSelectedTab('all');
                            }}
                            className="w-full p-4 bg-zinc-900/50 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-lg transition-all text-left"
                            style={{ 
                              borderColor: selectedTagId === tag.id ? tag.color : undefined,
                              backgroundColor: selectedTagId === tag.id ? `${tag.color}10` : undefined
                            }}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <Hash className="w-5 h-5 flex-shrink-0" style={{ color: tag.color }} />
                              <span className="text-xs text-gray-500 bg-zinc-800 px-2 py-0.5 rounded-full">
                                {tagNoteCount}
                              </span>
                            </div>
                            <h4 className="text-sm font-medium text-white truncate mb-1">{tag.name}</h4>
                            <p className="text-xs text-gray-500">
                              {tagNoteCount} {tagNoteCount === 1 ? 'note' : 'notes'}
                            </p>
                          </button>
                          
                          {/* Delete button */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setTagToDelete(tag);
                              setShowDeleteTagModal(true);
                            }}
                            className="absolute top-2 right-2 p-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 rounded-md opacity-0 group-hover:opacity-100 transition-all"
                            title="Delete tag"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-400" />
                          </button>
                        </motion.div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Tag className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                    <p className="text-gray-400">No tags created yet</p>
                    <p className="text-sm text-gray-500 mt-1">Create a note and add tags to organize your knowledge</p>
                  </div>
                )}
              </div>
            ) : (
              <div className={`grid gap-3 ${
                viewMode === 'grid'
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                  : 'grid-cols-1'
              }`}>
                {notes.map((note) => (
                  <NotePreviewCard
                    key={note.id}
                    note={note}
                    onOpen={handleOpenNote}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={handleDeleteNote}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Floating Action Button (Mobile) */}
      <AnimatePresence>
        {showFAB && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            onClick={handleCreateNote}
            className="fixed bottom-6 right-6 lg:hidden w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-full shadow-lg shadow-indigo-500/25 flex items-center justify-center z-50 group"
          >
            <Plus className="w-6 h-6 text-white group-hover:rotate-90 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemoveToast={removeToast} />

      {/* Create Note Modal */}
      <AnimatePresence>
        {showCreateNoteModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowCreateNoteModal(false);
                setNewNoteTitle('');
                setNewNoteFolderId(null);
                setNewNoteTags([]);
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
                <h3 className="text-lg font-semibold text-white">Create New Note</h3>
                <button
                  onClick={() => {
                    setShowCreateNoteModal(false);
                    setNewNoteTitle('');
                    setNewNoteFolderId(null);
                    setNewNoteTags([]);
                  }}
                  className="p-1 hover:bg-zinc-800 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                {/* Note Title */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Note Title *
                  </label>
                  <input
                    type="text"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newNoteTitle.trim()) {
                        handleCreateNoteWithDetails();
                      }
                    }}
                    placeholder="Enter note title..."
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    autoFocus
                  />
                </div>

                {/* Folder Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Folder (Optional)
                  </label>
                  <select
                    value={newNoteFolderId || ''}
                    onChange={(e) => setNewNoteFolderId(e.target.value || null)}
                    className="w-full px-3 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">No Folder</option>
                    {folders.map((folder) => (
                      <option key={folder.id} value={folder.id}>
                        {folder.name}
                      </option>
                    ))}
                  </select>
                  {folders.length === 0 && (
                    <p className="mt-1 text-xs text-gray-500">
                      No folders yet. Create one from the sidebar.
                    </p>
                  )}
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">
                    Tags (Optional)
                  </label>
                  <TagInput
                    selectedTags={newNoteTags}
                    onTagsChange={setNewNoteTags}
                  />
                </div>

                {/* Quick tip */}
                <div className="flex items-start space-x-2 p-3 bg-indigo-600/10 border border-indigo-500/20 rounded-lg">
                  <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-indigo-300 font-medium mb-1">Pro Tip</p>
                    <p className="text-xs text-gray-400">
                      You can also add folders and tags while editing the note
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 p-4 border-t border-zinc-800">
                <button
                  onClick={() => {
                    setShowCreateNoteModal(false);
                    setNewNoteTitle('');
                    setNewNoteFolderId(null);
                    setNewNoteTags([]);
                  }}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleQuickCreateNote}
                  className="px-4 py-2 bg-zinc-700 hover:bg-zinc-600 rounded-lg text-white text-sm transition-colors"
                >
                  Quick Create
                </button>
                <button
                  onClick={handleCreateNoteWithDetails}
                  disabled={!newNoteTitle.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm transition-colors"
                >
                  Create & Edit
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create Folder Modal */}
      <AnimatePresence>
        {showCreateFolderModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowCreateFolderModal(false);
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
                    setShowCreateFolderModal(false);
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
                    setShowCreateFolderModal(false);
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

      {/* Context Chat */}
      <ContextChat
        isOpen={showContextChat}
        onClose={() => setShowContextChat(false)}
        onNoteClick={(noteId) => {
          router.push(`/dashboard/notes/${noteId}`);
          setShowContextChat(false);
        }}
        filters={{
          folderIds: selectedFolderId ? [selectedFolderId] : undefined,
          tagIds: selectedTagId ? [selectedTagId] : undefined,
        }}
      />

      {/* Templates Modal */}
      <TemplatesModal
        isOpen={showTemplatesModal}
        onClose={() => setShowTemplatesModal(false)}
        onSelectTemplate={handleSelectTemplate}
      />

      {/* Notification Panel */}
      <NotificationPanel
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        userId={user?.id}
      />

      {/* Settings Panel */}
      <SettingsPanel
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        user={user}
        onShowToast={addToast}
      />

      {/* Knowledge Graph Modal */}
      <AnimatePresence>
        {showKnowledgeGraph && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowKnowledgeGraph(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="absolute inset-4 bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">Knowledge Graph</h2>
                    <p className="text-sm text-gray-400">
                      Visualize semantic connections between your notes
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowKnowledgeGraph(false)}
                  className="p-2 bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="h-[calc(100%-5rem)]">
                <KnowledgeGraph
                  noteId={notes.length > 0 ? notes[0].id : undefined}
                  onNodeClick={(node) => {
                    if (node.type === 'note') {
                      router.push(`/dashboard/notes/${node.id}`);
                      setShowKnowledgeGraph(false);
                    }
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Tag Confirmation Modal */}
      <AnimatePresence>
        {showDeleteTagModal && tagToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            onClick={() => {
              setShowDeleteTagModal(false);
              setTagToDelete(null);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-800 p-6 max-w-md w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Warning Icon */}
              <div className="flex justify-center mb-4">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-400" />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white text-center mb-2">
                Delete Tag?
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-center mb-2">
                Are you sure you want to delete the tag{' '}
                <span className="font-semibold" style={{ color: tagToDelete.color }}>
                  #{tagToDelete.name}
                </span>
                ?
              </p>

              {/* Tag usage info */}
              {(() => {
                const tagNoteCount = notes.filter(note => 
                  note.tags?.some((t: any) => t.id === tagToDelete.id)
                ).length;
                
                return tagNoteCount > 0 ? (
                  <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                    <p className="text-sm text-yellow-200 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>
                        This tag is used in <strong>{tagNoteCount}</strong> {tagNoteCount === 1 ? 'note' : 'notes'}. 
                        It will be removed from all notes.
                      </span>
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 p-3 bg-gray-800/50 border border-gray-700 rounded-lg">
                    <p className="text-sm text-gray-400 text-center">
                      This tag is not used in any notes.
                    </p>
                  </div>
                );
              })()}

              <p className="text-sm text-gray-500 text-center mt-3">
                This action cannot be undone.
              </p>

              {/* Buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => {
                    setShowDeleteTagModal(false);
                    setTagToDelete(null);
                  }}
                  className="flex-1 px-4 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteTag(tagToDelete.id)}
                  className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors font-medium flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete Tag
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-indigo-600 rounded-full mix-blend-normal filter blur-3xl opacity-10 animate-blob" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-purple-600 rounded-full mix-blend-normal filter blur-3xl opacity-10 animate-blob animation-delay-2000" />
        <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-normal filter blur-3xl opacity-10 animate-blob animation-delay-4000" />
      </div>
    </div>
  );
}
