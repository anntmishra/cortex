'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Calendar, 
  Star, 
  X, 
  Clock,
  Eye,
  Edit,
  FolderOpen
} from 'lucide-react';

// Helper function to strip HTML tags and entities
function stripHtml(html: string): string {
  if (!html) return '';
  
  // Remove HTML tags
  let text = html.replace(/<[^>]*>/g, '');
  
  // Decode HTML entities
  text = text.replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&ldquo;/g, '"')
    .replace(/&rdquo;/g, '"')
    .replace(/&lsquo;/g, "'")
    .replace(/&rsquo;/g, "'");
  
  // Clean up whitespace
  text = text.replace(/\s+/g, ' ').trim();
  
  return text;
}

interface NotePreviewCardProps {
  note: {
    id: string;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
    is_favorite: boolean;
    tags?: Array<{ id: string; name: string; color: string }>;
    folder?: { id: string; name: string; color: string } | null;
  };
  onOpen: (id: string) => void;
  onToggleFavorite: (id: string, isFavorite: boolean) => void;
  onDelete: (id: string) => void;
}

export default function NotePreviewCard({ 
  note, 
  onOpen, 
  onToggleFavorite, 
  onDelete 
}: NotePreviewCardProps) {
  const [showPreview, setShowPreview] = useState(false);

  const readingTime = Math.max(1, Math.ceil((note.content?.length || 100) / 500));
  const cleanContent = stripHtml(note.content || '');
  const previewText = cleanContent.slice(0, 300) || 'No content yet...';

  return (
    <div
      className="relative"
      onMouseEnter={() => setShowPreview(true)}
      onMouseLeave={() => setShowPreview(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="group bg-zinc-900/50 border border-zinc-800 hover:border-indigo-500/30 rounded-lg p-5 cursor-pointer transition-all hover:shadow-lg hover:shadow-indigo-500/5"
        onClick={() => onOpen(note.id)}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-3 gap-3">
          <div className="flex items-start space-x-3 flex-1 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600/20 to-purple-600/20 flex items-center justify-center flex-shrink-0">
              <FileText className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-medium text-white line-clamp-2 group-hover:text-indigo-400 transition-colors">
                {note.title}
              </h3>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(note.id, note.is_favorite);
              }}
              className={`p-2 hover:bg-zinc-800 rounded-md transition-colors ${
                note.is_favorite ? 'text-yellow-500' : 'text-gray-500'
              }`}
              title={note.is_favorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Star className={`w-4 h-4 ${note.is_favorite ? 'fill-yellow-500' : ''}`} />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(note.id);
              }}
              className="p-2 hover:bg-red-500/10 rounded-md transition-colors text-gray-500 hover:text-red-400"
              title="Delete note"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        {/* Preview Text */}
        {note.content && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-4 ml-13">
            {cleanContent}
          </p>
        )}

        {/* Tags and Folder */}
        {(note.tags && note.tags.length > 0) || note.folder && (
          <div className="flex items-center gap-2 mb-3 ml-13 flex-wrap">
            {/* Folder Badge */}
            {note.folder && (
              <span 
                className="inline-flex items-center space-x-1 px-2 py-1 rounded text-[10px] font-medium"
                style={{
                  backgroundColor: `${note.folder.color}15`,
                  color: note.folder.color,
                  border: `1px solid ${note.folder.color}30`
                }}
              >
                <FolderOpen className="w-3 h-3" />
                <span>{note.folder.name}</span>
              </span>
            )}
            
            {/* Tags */}
            {note.tags && note.tags.slice(0, 3).map((tag: any) => (
              <span 
                key={tag.id}
                className="inline-flex items-center px-2 py-1 rounded text-[10px] font-medium"
                style={{
                  backgroundColor: `${tag.color}15`,
                  color: tag.color,
                  border: `1px solid ${tag.color}30`
                }}
              >
                #{tag.name}
              </span>
            ))}
            {note.tags && note.tags.length > 3 && (
              <span className="text-[10px] text-gray-500">
                +{note.tags.length - 3} more
              </span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between text-xs ml-13">
          <div className="flex items-center space-x-1.5 text-gray-500">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(note.updated_at).toLocaleDateString()}</span>
          </div>
          <span className="px-2.5 py-1.5 bg-zinc-800 rounded-md text-xs text-gray-400">
            {readingTime} min read
          </span>
        </div>

        {/* Hover Overlay - Click to Open */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 rounded-lg pointer-events-none">
          <div className="flex items-center space-x-2 px-4 py-2.5 bg-indigo-600 border border-indigo-500 rounded-lg text-sm font-medium text-white shadow-xl">
            <Eye className="w-4 h-4" />
            <span>Click to open</span>
          </div>
        </div>
      </motion.div>

      {/* Hover Preview Popup */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full mt-2 z-50"
            onMouseEnter={() => setShowPreview(true)}
            onMouseLeave={() => setShowPreview(false)}
          >
            <div className="bg-zinc-900 border border-zinc-700 rounded-lg shadow-2xl shadow-black/50 p-4 max-w-md">
              {/* Preview Header */}
              <div className="flex items-start justify-between mb-3 pb-3 border-b border-zinc-800">
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-white mb-1 line-clamp-1">
                    {note.title}
                  </h4>
                  <div className="flex items-center space-x-3 text-[10px] text-gray-500">
                    <span className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Created {new Date(note.created_at).toLocaleDateString()}</span>
                    </span>
                    {note.is_favorite && (
                      <span className="flex items-center space-x-1 text-yellow-500">
                        <Star className="w-3 h-3 fill-yellow-500" />
                        <span>Favorite</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Preview Content */}
              <div className="mb-3">
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-6">
                  {previewText}
                  {cleanContent.length > 300 && '...'}
                </p>
              </div>

              {/* Preview Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-zinc-800 rounded text-[10px] text-gray-400">
                    {cleanContent.split(/\s+/).filter(w => w.length > 0).length || 0} words
                  </span>
                  <span className="px-2 py-1 bg-zinc-800 rounded text-[10px] text-gray-400">
                    {readingTime} min
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen(note.id);
                  }}
                  className="flex items-center space-x-1 text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors px-2 py-1 hover:bg-indigo-500/10 rounded"
                >
                  <Edit className="w-3 h-3" />
                  <span>Click to edit</span>
                </button>
              </div>

              {/* Arrow pointer */}
              <div className="absolute -top-2 left-8 w-4 h-4 bg-zinc-900 border-l border-t border-zinc-700 transform rotate-45" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
