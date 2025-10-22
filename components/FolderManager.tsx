'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FolderOpen, 
  Plus, 
  Edit2, 
  Trash2, 
  X,
  Folder as FolderIcon,
  ChevronRight
} from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';

interface Folder {
  id: string;
  name: string;
  color: string;
  created_at: string;
  note_count?: number;
}

interface FolderManagerProps {
  onSelectFolder?: (folderId: string | null) => void;
  selectedFolderId?: string | null;
  compact?: boolean;
}

export default function FolderManager({ 
  onSelectFolder, 
  selectedFolderId,
  compact = false 
}: FolderManagerProps) {
  const supabase = createClientComponentClient();
  const [folders, setFolders] = useState<Folder[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingFolder, setEditingFolder] = useState<Folder | null>(null);
  const [newFolderName, setNewFolderName] = useState('');
  const [selectedColor, setSelectedColor] = useState('#6366f1');
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const colors = [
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
    setMounted(true);
    loadFolders();
  }, []);

  useEffect(() => {
    console.log('Modal state changed - showCreateModal:', showCreateModal, 'editingFolder:', editingFolder);
  }, [showCreateModal, editingFolder]);

  const loadFolders = async () => {
    const { data, error } = await supabase
      .from('folders')
      .select('*')
      .order('name');

    if (!error && data) {
      // Load note counts for each folder
      const foldersWithCounts = await Promise.all(
        data.map(async (folder) => {
          const { count } = await supabase
            .from('notes')
            .select('id', { count: 'exact', head: true })
            .eq('folder_id', folder.id);
          return { ...folder, note_count: count || 0 };
        })
      );
      setFolders(foldersWithCounts);
    }
  };

  const handleCreate = async () => {
    if (!newFolderName.trim()) {
      console.log('Folder name is empty');
      return;
    }

    console.log('Creating folder:', newFolderName, 'with color:', selectedColor);
    setLoading(true);
    try {
      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();
      
      if (userError) {
        console.error('Auth error:', userError);
        throw new Error('Authentication error: ' + userError.message);
      }
      
      if (!user) {
        console.error('No user found');
        throw new Error('User not authenticated');
      }

      console.log('User authenticated:', user.id);

      const { data, error } = await supabase
        .from('folders')
        .insert({
          name: newFolderName,
          color: selectedColor,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) {
        console.error('Database error:', error);
        throw error;
      }

      console.log('Folder created successfully:', data);

      setFolders([...folders, { ...data, note_count: 0 }]);
      setNewFolderName('');
      setSelectedColor('#6366f1');
      setShowCreateModal(false);
      
      // Reload folders to ensure consistency
      await loadFolders();
    } catch (error: any) {
      console.error('Error creating folder:', error);
      alert(`Failed to create folder: ${error.message || 'Unknown error'}`);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!editingFolder || !newFolderName.trim()) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('folders')
        .update({
          name: newFolderName,
          color: selectedColor,
        })
        .eq('id', editingFolder.id);

      if (error) throw error;

      setFolders(folders.map(f => 
        f.id === editingFolder.id 
          ? { ...f, name: newFolderName, color: selectedColor }
          : f
      ));
      setEditingFolder(null);
      setNewFolderName('');
      setSelectedColor('#6366f1');
    } catch (error) {
      console.error('Error updating folder:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (folderId: string) => {
    if (!confirm('Delete this folder? Notes inside will not be deleted.')) return;

    try {
      const { error } = await supabase
        .from('folders')
        .delete()
        .eq('id', folderId);

      if (error) throw error;

      setFolders(folders.filter(f => f.id !== folderId));
      if (selectedFolderId === folderId && onSelectFolder) {
        onSelectFolder(null);
      }
    } catch (error) {
      console.error('Error deleting folder:', error);
    }
  };

  const openEditModal = (folder: Folder) => {
    setEditingFolder(folder);
    setNewFolderName(folder.name);
    setSelectedColor(folder.color);
  };

  if (compact) {
    return (
      <div className="space-y-1">
        <button
          onClick={() => onSelectFolder?.(null)}
          className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md text-sm transition-colors ${
            selectedFolderId === null
              ? 'bg-zinc-800 text-white'
              : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
          }`}
        >
          <FolderOpen className="w-4 h-4" />
          <span>All Notes</span>
        </button>

        {folders.map((folder) => (
          <button
            key={folder.id}
            onClick={() => onSelectFolder?.(folder.id)}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors group ${
              selectedFolderId === folder.id
                ? 'bg-zinc-800 text-white'
                : 'text-gray-400 hover:text-white hover:bg-zinc-800/50'
            }`}
          >
            <div className="flex items-center space-x-2 flex-1 min-w-0">
              <FolderIcon 
                className="w-4 h-4 flex-shrink-0" 
                style={{ color: folder.color }}
              />
              <span className="truncate">{folder.name}</span>
            </div>
            <span className="text-xs text-gray-500 ml-2">
              {folder.note_count}
            </span>
          </button>
        ))}

        <button
          onClick={(e) => {
            e.stopPropagation();
            console.log('New Folder button clicked');
            setShowCreateModal(true);
            console.log('showCreateModal set to:', true);
          }}
          className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-400 hover:text-white hover:bg-zinc-800/50 rounded-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Folder</span>
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white">Folders</h2>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center space-x-2 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Folder</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {folders.map((folder) => (
          <motion.div
            key={folder.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 rounded-lg p-4 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <FolderIcon 
                  className="w-5 h-5" 
                  style={{ color: folder.color }}
                />
                <h3 className="text-sm font-medium text-white">{folder.name}</h3>
              </div>
              <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEditModal(folder)}
                  className="p-1 hover:bg-zinc-800 rounded transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-gray-400" />
                </button>
                <button
                  onClick={() => handleDelete(folder.id)}
                  className="p-1 hover:bg-red-500/10 rounded transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5 text-gray-400 hover:text-red-400" />
                </button>
              </div>
            </div>
            <div className="text-xs text-gray-500">
              {folder.note_count} {folder.note_count === 1 ? 'note' : 'notes'}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      {mounted && createPortal(
        <AnimatePresence>
          {(showCreateModal || editingFolder) && (
            <div className="fixed inset-0 z-[150] flex items-center justify-center px-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  console.log('Backdrop clicked, closing modal');
                  setShowCreateModal(false);
                  setEditingFolder(null);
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
                <h3 className="text-lg font-semibold text-white">
                  {editingFolder ? 'Edit Folder' : 'Create Folder'}
                </h3>
                <button
                  onClick={() => {
                    setShowCreateModal(false);
                    setEditingFolder(null);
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
                        if (editingFolder) {
                          handleUpdate();
                        } else {
                          handleCreate();
                        }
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
                    {colors.map((color) => (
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
                    setShowCreateModal(false);
                    setEditingFolder(null);
                    setNewFolderName('');
                    setSelectedColor('#6366f1');
                  }}
                  className="px-4 py-2 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={editingFolder ? handleUpdate : handleCreate}
                  disabled={loading || !newFolderName.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-zinc-800 disabled:text-gray-500 rounded-lg text-white text-sm transition-colors"
                >
                  {loading ? 'Saving...' : (editingFolder ? 'Update' : 'Create')}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </div>
  );
}
