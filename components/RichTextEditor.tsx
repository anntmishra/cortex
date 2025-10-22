'use client';

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Type,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  CheckSquare,
  Quote,
  Code,
  Minus,
  Image as ImageIcon,
  Link2,
  Palette,
  Highlighter,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

interface SlashCommand {
  id: string;
  label: string;
  icon: any;
  description: string;
  action: () => void;
  category: string;
}

export default function RichTextEditor({ value, onChange, placeholder = "Start writing..." }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [showSlashMenu, setShowSlashMenu] = useState(false);
  const [slashMenuPosition, setSlashMenuPosition] = useState({ top: 0, left: 0 });
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCommandIndex, setSelectedCommandIndex] = useState(0);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHighlightPicker, setShowHighlightPicker] = useState(false);
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikeThrough: false,
  });

  const colors = [
    { name: 'Default', value: '#ffffff' },
    { name: 'Gray', value: '#9ca3af' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f97316' },
    { name: 'Yellow', value: '#eab308' },
    { name: 'Green', value: '#22c55e' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
  ];

  const highlights = [
    { name: 'None', value: 'transparent' },
    { name: 'Red', value: '#fecaca' },
    { name: 'Orange', value: '#fed7aa' },
    { name: 'Yellow', value: '#fef08a' },
    { name: 'Green', value: '#bbf7d0' },
    { name: 'Blue', value: '#bfdbfe' },
    { name: 'Purple', value: '#e9d5ff' },
    { name: 'Pink', value: '#fbcfe8' },
  ];

  const slashCommands: SlashCommand[] = [
    {
      id: 'heading1',
      label: 'Heading 1',
      icon: Heading1,
      description: 'Large section heading',
      action: () => insertBlock('h1'),
      category: 'Basic Blocks',
    },
    {
      id: 'heading2',
      label: 'Heading 2',
      icon: Heading2,
      description: 'Medium section heading',
      action: () => insertBlock('h2'),
      category: 'Basic Blocks',
    },
    {
      id: 'heading3',
      label: 'Heading 3',
      icon: Heading3,
      description: 'Small section heading',
      action: () => insertBlock('h3'),
      category: 'Basic Blocks',
    },
    {
      id: 'paragraph',
      label: 'Text',
      icon: Type,
      description: 'Plain text paragraph',
      action: () => insertBlock('p'),
      category: 'Basic Blocks',
    },
    {
      id: 'bulletList',
      label: 'Bullet List',
      icon: List,
      description: 'Create a bullet list',
      action: () => insertBlock('ul'),
      category: 'Basic Blocks',
    },
    {
      id: 'numberedList',
      label: 'Numbered List',
      icon: ListOrdered,
      description: 'Create a numbered list',
      action: () => insertBlock('ol'),
      category: 'Basic Blocks',
    },
    {
      id: 'todo',
      label: 'To-do List',
      icon: CheckSquare,
      description: 'Track tasks with checkboxes',
      action: () => insertBlock('todo'),
      category: 'Basic Blocks',
    },
    {
      id: 'quote',
      label: 'Quote',
      icon: Quote,
      description: 'Capture a quote',
      action: () => insertBlock('blockquote'),
      category: 'Basic Blocks',
    },
    {
      id: 'code',
      label: 'Code Block',
      icon: Code,
      description: 'Display code with syntax',
      action: () => insertBlock('code'),
      category: 'Basic Blocks',
    },
    {
      id: 'divider',
      label: 'Divider',
      icon: Minus,
      description: 'Visually divide blocks',
      action: () => insertBlock('hr'),
      category: 'Basic Blocks',
    },
  ];

  const filteredCommands = slashCommands.filter(cmd =>
    cmd.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cmd.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const insertBlock = (type: string) => {
    const selection = window.getSelection();
    if (!selection || !editorRef.current) return;

    const range = selection.getRangeAt(0);
    const lineStart = range.startContainer;
    
    // Remove the slash command text
    const textNode = lineStart.textContent || '';
    const slashIndex = textNode.lastIndexOf('/');
    if (slashIndex !== -1) {
      const newText = textNode.substring(0, slashIndex);
      if (lineStart.nodeType === Node.TEXT_NODE) {
        lineStart.textContent = newText;
      }
    }

    let newElement: HTMLElement;
    
    switch (type) {
      case 'h1':
        newElement = document.createElement('h1');
        newElement.className = 'text-4xl font-bold text-white mb-4';
        newElement.textContent = 'Heading 1';
        break;
      case 'h2':
        newElement = document.createElement('h2');
        newElement.className = 'text-3xl font-bold text-white mb-3';
        newElement.textContent = 'Heading 2';
        break;
      case 'h3':
        newElement = document.createElement('h3');
        newElement.className = 'text-2xl font-bold text-white mb-2';
        newElement.textContent = 'Heading 3';
        break;
      case 'ul':
        newElement = document.createElement('ul');
        newElement.className = 'list-disc list-inside text-white mb-4';
        const li = document.createElement('li');
        li.textContent = 'List item';
        newElement.appendChild(li);
        break;
      case 'ol':
        newElement = document.createElement('ol');
        newElement.className = 'list-decimal list-inside text-white mb-4';
        const oli = document.createElement('li');
        oli.textContent = 'List item';
        newElement.appendChild(oli);
        break;
      case 'todo':
        newElement = document.createElement('div');
        newElement.className = 'flex items-start space-x-2 mb-2';
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'mt-1';
        const span = document.createElement('span');
        span.className = 'text-white';
        span.textContent = 'To-do item';
        newElement.appendChild(checkbox);
        newElement.appendChild(span);
        break;
      case 'blockquote':
        newElement = document.createElement('blockquote');
        newElement.className = 'border-l-4 border-indigo-500 pl-4 italic text-gray-300 mb-4';
        newElement.textContent = 'Quote';
        break;
      case 'code':
        newElement = document.createElement('pre');
        newElement.className = 'bg-zinc-900 border border-zinc-700 rounded-lg p-4 mb-4';
        const code = document.createElement('code');
        code.className = 'text-sm text-gray-300 font-mono';
        code.textContent = '// Code here';
        newElement.appendChild(code);
        break;
      case 'hr':
        newElement = document.createElement('hr');
        newElement.className = 'border-zinc-700 my-6';
        break;
      default:
        newElement = document.createElement('p');
        newElement.className = 'text-white mb-4';
        newElement.textContent = 'Text';
    }

    editorRef.current.appendChild(newElement);
    
    // Focus the new element
    const newRange = document.createRange();
    const sel = window.getSelection();
    newRange.selectNodeContents(newElement);
    newRange.collapse(false);
    sel?.removeAllRanges();
    sel?.addRange(newRange);
    
    setShowSlashMenu(false);
    setSearchQuery('');
    updateContent();
  };

  const checkActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikeThrough: document.queryCommandState('strikeThrough'),
    });
  };

  const applyFormat = (command: string, value?: string) => {
    // Ensure editor has focus
    if (editorRef.current) {
      editorRef.current.focus();
    }
    
    // Apply the formatting command
    document.execCommand(command, false, value);
    
    // Keep focus on the editor so formatting persists
    if (editorRef.current) {
      editorRef.current.focus();
    }
    
    updateContent();
    checkActiveFormats();
  };

  const applyColor = (color: string) => {
    applyFormat('foreColor', color);
    setShowColorPicker(false);
    // Refocus editor after closing picker
    setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.focus();
      }
    }, 0);
  };

  const applyHighlight = (color: string) => {
    applyFormat('backColor', color);
    setShowHighlightPicker(false);
    // Refocus editor after closing picker
    setTimeout(() => {
      if (editorRef.current) {
        editorRef.current.focus();
      }
    }, 0);
  };

  const updateContent = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleInput = () => {
    updateContent();
    checkForSlashCommand();
    checkActiveFormats();
  };

  const checkForSlashCommand = () => {
    const selection = window.getSelection();
    if (!selection || !editorRef.current) return;

    const range = selection.getRangeAt(0);
    const textNode = range.startContainer;
    const text = textNode.textContent || '';
    
    // Check if we just typed a slash
    const beforeCursor = text.substring(0, range.startOffset);
    const lastSlashIndex = beforeCursor.lastIndexOf('/');
    
    if (lastSlashIndex !== -1 && lastSlashIndex === beforeCursor.length - 1) {
      // Get cursor position
      const rect = range.getBoundingClientRect();
      const editorRect = editorRef.current.getBoundingClientRect();
      
      setSlashMenuPosition({
        top: rect.bottom - editorRect.top + 5,
        left: rect.left - editorRect.left,
      });
      setShowSlashMenu(true);
      setSearchQuery('');
      setSelectedCommandIndex(0);
    } else if (lastSlashIndex !== -1 && lastSlashIndex < beforeCursor.length - 1) {
      // Extract search query after slash
      const query = beforeCursor.substring(lastSlashIndex + 1);
      setSearchQuery(query);
      setSelectedCommandIndex(0);
    } else {
      setShowSlashMenu(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (showSlashMenu) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedCommandIndex(prev => 
          prev < filteredCommands.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedCommandIndex(prev => prev > 0 ? prev - 1 : 0);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedCommandIndex]) {
          filteredCommands[selectedCommandIndex].action();
        }
      } else if (e.key === 'Escape') {
        setShowSlashMenu(false);
      }
    }
  };

  useEffect(() => {
    if (editorRef.current && value && !editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value;
    }

    // Listen for selection changes to update active formats
    const handleSelectionChange = () => {
      checkActiveFormats();
    };

    document.addEventListener('selectionchange', handleSelectionChange);
    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
    };
  }, []);

  return (
    <div className="relative">
      {/* Toolbar */}
      <div className="sticky top-14 z-30 bg-zinc-900/95 backdrop-blur-sm border-b border-zinc-800 p-2">
        <div className="flex items-center space-x-1 flex-wrap gap-1">
          {/* Text Formatting */}
          <button
            onClick={() => applyFormat('bold')}
            className={`p-2 rounded transition-all ${
              activeFormats.bold
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/50'
                : 'hover:bg-zinc-800 text-gray-400 hover:text-white'
            }`}
            title="Bold (Cmd+B)"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => applyFormat('italic')}
            className={`p-2 rounded transition-all ${
              activeFormats.italic
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/50'
                : 'hover:bg-zinc-800 text-gray-400 hover:text-white'
            }`}
            title="Italic (Cmd+I)"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => applyFormat('underline')}
            className={`p-2 rounded transition-all ${
              activeFormats.underline
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/50'
                : 'hover:bg-zinc-800 text-gray-400 hover:text-white'
            }`}
            title="Underline (Cmd+U)"
          >
            <Underline className="w-4 h-4" />
          </button>
          <button
            onClick={() => applyFormat('strikeThrough')}
            className={`p-2 rounded transition-all ${
              activeFormats.strikeThrough
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/50'
                : 'hover:bg-zinc-800 text-gray-400 hover:text-white'
            }`}
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-zinc-700 mx-2" />

          {/* Color Picker */}
          <div className="relative">
            <button
              onClick={() => {
                setShowColorPicker(!showColorPicker);
                setShowHighlightPicker(false);
              }}
              className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
              title="Text Color"
            >
              <Palette className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {showColorPicker && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 left-0 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl p-2 z-50"
                >
                  <div className="grid grid-cols-3 gap-2">
                    {colors.map((color) => (
                      <button
                        key={color.value}
                        onClick={() => applyColor(color.value)}
                        className="w-8 h-8 rounded border border-zinc-700 hover:scale-110 transition-transform"
                        style={{ backgroundColor: color.value }}
                        title={color.name}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Highlight Picker */}
          <div className="relative">
            <button
              onClick={() => {
                setShowHighlightPicker(!showHighlightPicker);
                setShowColorPicker(false);
              }}
              className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
              title="Highlight"
            >
              <Highlighter className="w-4 h-4" />
            </button>
            <AnimatePresence>
              {showHighlightPicker && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-full mt-2 left-0 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl p-2 z-50"
                >
                  <div className="grid grid-cols-3 gap-2">
                    {highlights.map((highlight) => (
                      <button
                        key={highlight.value}
                        onClick={() => applyHighlight(highlight.value)}
                        className="w-8 h-8 rounded border border-zinc-700 hover:scale-110 transition-transform"
                        style={{ backgroundColor: highlight.value }}
                        title={highlight.name}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="w-px h-6 bg-zinc-700 mx-2" />

          {/* Alignment */}
          <button
            onClick={() => applyFormat('justifyLeft')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => applyFormat('justifyCenter')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            onClick={() => applyFormat('justifyRight')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>

          <div className="w-px h-6 bg-zinc-700 mx-2" />

          {/* Quick Blocks */}
          <button
            onClick={() => insertBlock('ul')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Bullet List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertBlock('ol')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertBlock('blockquote')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Quote"
          >
            <Quote className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertBlock('code')}
            className="p-2 hover:bg-zinc-800 rounded transition-colors text-gray-400 hover:text-white"
            title="Code Block"
          >
            <Code className="w-4 h-4" />
          </button>

          <div className="flex-1" />

          {/* Slash Command Hint */}
          <span className="text-xs text-gray-500 px-2">
            Type <kbd className="px-1.5 py-0.5 bg-zinc-800 rounded text-[10px]">/</kbd> for commands
          </span>
        </div>
      </div>

      {/* Editor */}
      <div className="relative">
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          className="min-h-[500px] p-6 focus:outline-none text-white text-lg leading-relaxed"
          data-placeholder={placeholder}
          style={{
            caretColor: '#6366f1',
          }}
        />

        {/* Slash Command Menu */}
        <AnimatePresence>
          {showSlashMenu && filteredCommands.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              style={{
                position: 'absolute',
                top: slashMenuPosition.top,
                left: slashMenuPosition.left,
              }}
              className="bg-zinc-900 border border-zinc-800 rounded-lg shadow-2xl overflow-hidden z-50 w-80"
            >
              <div className="p-2 max-h-96 overflow-y-auto">
                <div className="text-xs text-gray-500 px-2 py-1 uppercase tracking-wide font-medium">
                  Basic Blocks
                </div>
                {filteredCommands.map((command, index) => {
                  const Icon = command.icon;
                  return (
                    <button
                      key={command.id}
                      onClick={() => command.action()}
                      className={`w-full flex items-start space-x-3 px-3 py-2 rounded-md text-left transition-colors ${
                        index === selectedCommandIndex
                          ? 'bg-indigo-600 text-white'
                          : 'hover:bg-zinc-800 text-gray-300'
                      }`}
                    >
                      <Icon className="w-5 h-5 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">{command.label}</div>
                        <div className={`text-xs ${
                          index === selectedCommandIndex ? 'text-indigo-200' : 'text-gray-500'
                        }`}>
                          {command.description}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="border-t border-zinc-800 p-2 text-xs text-gray-500 flex items-center justify-between">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #6b7280;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
}
