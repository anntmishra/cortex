'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Scissors } from 'lucide-react';

interface SnippetCaptureProps {
  onCapture: (data: {
    selectedText: string;
    contextBefore: string;
    contextAfter: string;
    paragraphNumber: number | null;
  }) => void;
}

export default function SnippetCapture({ onCapture }: SnippetCaptureProps) {
  const [copied, setCopied] = useState(false);

  const handleCaptureFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      
      // Simple heuristic to extract context
      const lines = text.split('\n').filter(line => line.trim());
      
      if (lines.length > 0) {
        const middleIndex = Math.floor(lines.length / 2);
        const selectedText = lines[middleIndex];
        const contextBefore = lines.slice(Math.max(0, middleIndex - 1), middleIndex).join(' ');
        const contextAfter = lines.slice(middleIndex + 1, middleIndex + 2).join(' ');
        
        onCapture({
          selectedText,
          contextBefore,
          contextAfter,
          paragraphNumber: middleIndex + 1,
        });
        
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      console.error('Failed to read clipboard:', error);
    }
  };

  const handleManualSelection = () => {
    // Prompt user with instructions
    const instructions = `
To capture a snippet with full context:

1. Go to the source webpage
2. Select the exact text you want to reference
3. Copy it (Cmd/Ctrl+C)
4. Return here and click "Paste from Clipboard"

The snippet will be automatically captured with its context!
    `;
    
    alert(instructions.trim());
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <button
          onClick={handleCaptureFromClipboard}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm font-medium transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              <span>Captured!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              <span>Paste from Clipboard</span>
            </>
          )}
        </button>
        
        <button
          onClick={handleManualSelection}
          className="px-4 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-gray-300 transition-colors"
          title="How to capture snippets"
        >
          <Scissors className="w-4 h-4" />
        </button>
      </div>
      
      <div className="text-xs text-gray-500 text-center">
        💡 Tip: Select and copy text from the source, then paste here to auto-fill context
      </div>
    </div>
  );
}
