'use client';

import { useState, useEffect, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Hash } from 'lucide-react';
import { createClientComponentClient } from '@/lib/supabase/client';

interface Tag {
  id: string;
  name: string;
  color: string;
}

interface TagInputProps {
  noteId?: string;
  selectedTags: string[];
  onTagsChange: (tagIds: string[]) => void;
}

export default function TagInput({ noteId, selectedTags, onTagsChange }: TagInputProps) {
  const supabase = createClientComponentClient();
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredTags, setFilteredTags] = useState<Tag[]>([]);

  useEffect(() => {
    loadTags();
  }, []);

  useEffect(() => {
    if (inputValue) {
      const filtered = allTags.filter(tag =>
        tag.name.toLowerCase().includes(inputValue.toLowerCase()) &&
        !selectedTags.includes(tag.id)
      );
      setFilteredTags(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setFilteredTags([]);
      setShowSuggestions(false);
    }
  }, [inputValue, allTags, selectedTags]);

  const loadTags = async () => {
    const { data } = await supabase
      .from('tags')
      .select('*')
      .order('name');
    setAllTags(data || []);
  };

  const createTag = async (name: string) => {
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const colors = ['#6366f1', '#9333ea', '#ec4899', '#10b981', '#f59e0b', '#3b82f6'];
      const randomColor = colors[Math.floor(Math.random() * colors.length)];

      const { data, error } = await supabase
        .from('tags')
        .insert({ 
          name, 
          color: randomColor,
          user_id: user.id,
        })
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setAllTags([...allTags, data]);
        return data;
      }
      return null;
    } catch (error) {
      console.error('Error creating tag:', error);
      return null;
    }
  };

  const handleKeyDown = async (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      
      // Check if tag already exists
      let tag = allTags.find(t => t.name.toLowerCase() === inputValue.toLowerCase());
      
      // Create new tag if it doesn't exist
      if (!tag) {
        tag = await createTag(inputValue.trim());
      }

      if (tag && !selectedTags.includes(tag.id)) {
        onTagsChange([...selectedTags, tag.id]);
      }

      setInputValue('');
      setShowSuggestions(false);
    } else if (e.key === 'Backspace' && !inputValue && selectedTags.length > 0) {
      // Remove last tag on backspace when input is empty
      onTagsChange(selectedTags.slice(0, -1));
    }
  };

  const handleSelectTag = (tagId: string) => {
    if (!selectedTags.includes(tagId)) {
      onTagsChange([...selectedTags, tagId]);
    }
    setInputValue('');
    setShowSuggestions(false);
  };

  const handleRemoveTag = (tagId: string) => {
    onTagsChange(selectedTags.filter(id => id !== tagId));
  };

  const selectedTagObjects = allTags.filter(tag => selectedTags.includes(tag.id));

  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2 p-3 bg-zinc-900/50 border border-zinc-800 rounded-lg focus-within:border-indigo-500 transition-colors">
        {/* Selected Tags */}
        {selectedTagObjects.map((tag) => (
          <motion.div
            key={tag.id}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="flex items-center space-x-1 px-2 py-1 rounded-md text-xs font-medium"
            style={{ backgroundColor: `${tag.color}20`, color: tag.color }}
          >
            <Hash className="w-3 h-3" />
            <span>{tag.name}</span>
            <button
              onClick={() => handleRemoveTag(tag.id)}
              className="hover:bg-black/20 rounded p-0.5 transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </motion.div>
        ))}

        {/* Input */}
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={selectedTags.length === 0 ? "Add tags... (press Enter)" : ""}
          className="flex-1 min-w-[120px] bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none"
        />
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute z-10 w-full mt-2 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl overflow-hidden"
          >
            <div className="max-h-48 overflow-y-auto p-1">
              {filteredTags.map((tag) => (
                <button
                  key={tag.id}
                  onClick={() => handleSelectTag(tag.id)}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm hover:bg-zinc-800 rounded transition-colors"
                >
                  <Hash className="w-4 h-4" style={{ color: tag.color }} />
                  <span className="text-white">{tag.name}</span>
                </button>
              ))}
              {inputValue && !filteredTags.some(t => t.name.toLowerCase() === inputValue.toLowerCase()) && (
                <div className="px-3 py-2 text-xs text-gray-500 flex items-center space-x-2">
                  <Plus className="w-3 h-3" />
                  <span>Press Enter to create "{inputValue}"</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
