'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FileText, 
  FolderOpen, 
  Tag, 
  Star, 
  Settings, 
  LogOut,
  Plus,
  Clock,
  TrendingUp,
  Brain,
  Zap,
  X
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateNote: () => void;
  onCreateFolder?: () => void;
  onOpenContextChat?: () => void;
  onOpenSettings?: () => void;
  onOpenKnowledgeGraph?: () => void;
  onFilterFavorites?: () => void;
  onFocusSearch?: () => void;
  onSignOut: () => void;
  onShowToast?: (type: 'success' | 'error' | 'warning' | 'info', message: string) => void;
}

export default function CommandPalette({ 
  isOpen, 
  onClose, 
  onCreateNote, 
  onCreateFolder,
  onOpenContextChat,
  onOpenSettings,
  onOpenKnowledgeGraph,
  onFilterFavorites,
  onFocusSearch,
  onSignOut,
  onShowToast,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = [
    { 
      id: 'new-note', 
      icon: Plus, 
      label: 'Create New Note', 
      shortcut: '⌘N', 
      action: () => {
        onCreateNote();
      }
    },
    { 
      id: 'new-folder', 
      icon: FolderOpen, 
      label: 'Create New Folder', 
      action: () => {
        if (onCreateFolder) {
          onCreateFolder();
        } else {
          onShowToast?.('info', 'Use Quick Actions to create folders');
        }
      }
    },
    { 
      id: 'new-tag', 
      icon: Tag, 
      label: 'Create New Tag', 
      action: () => {
        onShowToast?.('info', '🏷️ Add tags directly when editing notes');
      }
    },
    { 
      id: 'search', 
      icon: Search, 
      label: 'Search Notes', 
      shortcut: '⌘K', 
      action: () => {
        if (onFocusSearch) {
          onFocusSearch();
        } else {
          onShowToast?.('info', '🔍 Use the search bar at the top of the page');
        }
      }
    },
    { 
      id: 'recent', 
      icon: Clock, 
      label: 'View Recent Notes', 
      action: () => {
        onShowToast?.('info', '⏰ Recent notes feature coming soon!');
      }
    },
    { 
      id: 'favorites', 
      icon: Star, 
      label: 'View Favorites', 
      action: () => {
        if (onFilterFavorites) {
          onFilterFavorites();
        } else {
          onShowToast?.('info', '⭐ Use the sidebar to filter favorite notes');
        }
      }
    },
    { 
      id: 'knowledge-graph', 
      icon: TrendingUp, 
      label: 'Open Knowledge Graph', 
      action: () => {
        if (onOpenKnowledgeGraph) {
          onOpenKnowledgeGraph();
          onClose();
        } else {
          onShowToast?.('info', '🔗 Knowledge graph visualization coming soon!');
        }
      }
    },
    { 
      id: 'ai-assistant', 
      icon: Brain, 
      label: 'AI Assistant', 
      shortcut: '⌘/', 
      action: () => {
        if (onOpenContextChat) {
          onOpenContextChat();
        } else {
          onShowToast?.('info', 'AI Assistant not available');
        }
      }
    },
    { 
      id: 'settings', 
      icon: Settings, 
      label: 'Open Settings', 
      action: () => {
        if (onOpenSettings) {
          onOpenSettings();
        } else {
          onShowToast?.('info', 'Click the settings icon in the header');
        }
      }
    },
    { 
      id: 'sign-out', 
      icon: LogOut, 
      label: 'Sign Out', 
      action: () => {
        onSignOut();
      }
    },
  ];

  const filteredCommands = commands.filter(cmd =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setSelectedIndex(0);
    } else {
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Reset selected index when query changes
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setSelectedIndex((prev) => 
            prev < filteredCommands.length - 1 ? prev + 1 : prev
          );
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSelectedIndex((prev) => (prev > 0 ? prev - 1 : 0));
          break;
        case 'Enter':
          e.preventDefault();
          if (filteredCommands[selectedIndex]) {
            handleCommand(filteredCommands[selectedIndex].action);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  const handleCommand = (action: () => void) => {
    action();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />

        {/* Command Palette */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
        >
          {/* Search Input */}
          <div className="flex items-center border-b border-zinc-800 px-4 py-3">
            <Search className="w-5 h-5 text-gray-500 mr-3" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command or search..."
              className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
            />
            <button
              onClick={onClose}
              className="p-1 hover:bg-zinc-800 rounded transition-colors"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          </div>

          {/* Commands List */}
          <div className="max-h-[400px] overflow-y-auto py-2 px-2">
            {filteredCommands.length === 0 ? (
              <div className="text-center py-8 text-gray-500 text-sm">
                No commands found
              </div>
            ) : (
              <div className="space-y-1">
                {filteredCommands.map((cmd, index) => (
                  <button
                    key={cmd.id}
                    onClick={() => handleCommand(cmd.action)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors group ${
                      selectedIndex === index
                        ? 'bg-indigo-600/20 border border-indigo-500/30'
                        : 'hover:bg-zinc-800 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                        selectedIndex === index
                          ? 'bg-indigo-600/30'
                          : 'bg-zinc-800 group-hover:bg-indigo-600/20'
                      }`}>
                        <cmd.icon className={`w-4 h-4 transition-colors ${
                          selectedIndex === index
                            ? 'text-indigo-400'
                            : 'text-gray-400 group-hover:text-indigo-400'
                        }`} />
                      </div>
                      <span className={`text-sm ${
                        selectedIndex === index ? 'text-white font-medium' : 'text-white'
                      }`}>
                        {cmd.label}
                      </span>
                    </div>
                    {cmd.shortcut && (
                      <kbd className={`px-2 py-1 rounded text-xs font-mono ${
                        selectedIndex === index
                          ? 'bg-indigo-600/30 text-indigo-300'
                          : 'bg-zinc-800 text-gray-400'
                      }`}>
                        {cmd.shortcut}
                      </kbd>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-zinc-800 px-4 py-2 bg-zinc-900/50">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-4">
                <span className="flex items-center space-x-1">
                  <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-[10px]">↑↓</kbd>
                  <span>Navigate</span>
                </span>
                <span className="flex items-center space-x-1">
                  <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-[10px]">↵</kbd>
                  <span>Select</span>
                </span>
              </div>
              <span className="flex items-center space-x-1">
                <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-[10px]">Esc</kbd>
                <span>Close</span>
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
