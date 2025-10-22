'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Link2, 
  Sparkles, 
  X, 
  Upload,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink
} from 'lucide-react';

interface SmartSourceCaptureProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (sourceData: any) => Promise<void>;
  noteId: string;
}

export default function SmartSourceCapture({ 
  isOpen, 
  onClose, 
  onSave,
  noteId
}: SmartSourceCaptureProps) {
  const [step, setStep] = useState<'input' | 'analyzing' | 'review'>('input');
  const [url, setUrl] = useState('');
  const [content, setContent] = useState('');
  const [snippet, setSnippet] = useState('');
  const [extractedData, setExtractedData] = useState<any>(null);
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep('input');
      setUrl('');
      setContent('');
      setSnippet('');
      setExtractedData(null);
      setError('');
    }
  }, [isOpen]);

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    setIsProcessing(true);
    setError('');
    setStep('analyzing');

    try {
      // Call AI extraction API
      const response = await fetch('/api/sources/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: url.trim(),
          content: content.trim() || undefined,
          snippet: snippet.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to extract metadata');
      }

      const result = await response.json();
      setExtractedData(result.data);
      setStep('review');
    } catch (err: any) {
      console.error('Error analyzing source:', err);
      setError(err.message || 'Failed to analyze source. Please try again.');
      setStep('input');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSave = async () => {
    if (!extractedData) return;

    setIsProcessing(true);
    try {
      await onSave({
        url: url.trim(),
        title: extractedData.title,
        type: 'website',
        metadata: {
          author: extractedData.author,
          published_date: extractedData.publishedDate,
          accessed_date: new Date().toISOString(),
          selected_text: extractedData.selectedText,
          context_before: extractedData.contextBefore,
          context_after: extractedData.contextAfter,
          paragraph_number: extractedData.paragraphNumber,
          summary: extractedData.summary,
          key_topics: extractedData.keyTopics,
        },
      });
      onClose();
    } catch (err: any) {
      console.error('Error saving source:', err);
      setError('Failed to save source. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const pasteFromClipboard = async (field: 'url' | 'content' | 'snippet') => {
    try {
      const text = await navigator.clipboard.readText();
      if (field === 'url') setUrl(text);
      else if (field === 'content') setContent(text);
      else setSnippet(text);
    } catch (err) {
      console.error('Failed to read clipboard:', err);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-3xl max-h-[90vh] bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Smart Source Capture</h3>
                  <p className="text-sm text-gray-400">AI-powered metadata extraction</p>
                </div>
              </div>
              <button
                onClick={onClose}
                disabled={isProcessing}
                className="p-2 hover:bg-zinc-800 rounded-lg transition-colors disabled:opacity-50"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Step 1: Input */}
              {step === 'input' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* URL Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Source URL <span className="text-red-400">*</span>
                    </label>
                    <div className="flex space-x-2">
                      <div className="flex-1 relative">
                        <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          type="url"
                          value={url}
                          onChange={(e) => setUrl(e.target.value)}
                          placeholder="https://example.com/article"
                          className="w-full pl-10 pr-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          autoFocus
                        />
                      </div>
                      <button
                        onClick={() => pasteFromClipboard('url')}
                        className="px-4 py-3 bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 rounded-lg text-gray-400 transition-colors"
                        title="Paste from clipboard"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Content Input (Optional) */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Page Content (Optional)
                      <span className="ml-2 text-xs text-gray-500">For better AI analysis</span>
                    </label>
                    <div className="space-y-2">
                      <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Paste the full article text here for AI to extract title, author, date, and key topics..."
                        rows={6}
                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                      />
                      <button
                        onClick={() => pasteFromClipboard('content')}
                        className="w-full px-4 py-2 bg-zinc-800/50 border border-zinc-700 hover:bg-zinc-800 rounded-lg text-gray-400 text-sm transition-colors flex items-center justify-center space-x-2"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Paste Content from Clipboard</span>
                      </button>
                    </div>
                  </div>

                  {/* Snippet Input (Optional) */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Selected Snippet (Optional)
                      <span className="ml-2 text-xs text-gray-500">The specific quote you want to reference</span>
                    </label>
                    <div className="space-y-2">
                      <textarea
                        value={snippet}
                        onChange={(e) => setSnippet(e.target.value)}
                        placeholder="Paste the specific text snippet you want to reference. AI will find its paragraph number and surrounding context..."
                        rows={3}
                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                      />
                      <button
                        onClick={() => pasteFromClipboard('snippet')}
                        className="w-full px-4 py-2 bg-zinc-800/50 border border-zinc-700 hover:bg-zinc-800 rounded-lg text-gray-400 text-sm transition-colors flex items-center justify-center space-x-2"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>Paste Snippet from Clipboard</span>
                      </button>
                    </div>
                  </div>

                  {/* Info Box */}
                  <div className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg">
                    <div className="flex space-x-3">
                      <Sparkles className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <div className="space-y-1 text-sm">
                        <p className="text-indigo-300 font-medium">How it works:</p>
                        <ul className="text-indigo-200/80 space-y-1 list-disc list-inside">
                          <li>AI extracts title, author, date, and key topics</li>
                          <li>Finds paragraph numbers and context for snippets</li>
                          <li>Makes your sources traceable and trustworthy</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start space-x-3">
                      <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-300">{error}</p>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 2: Analyzing */}
              {step === 'analyzing' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-16"
                >
                  <div className="relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="w-16 h-16 rounded-full border-4 border-indigo-500/20 border-t-indigo-500"
                    />
                    <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-indigo-400" />
                  </div>
                  <p className="mt-6 text-lg font-medium text-white">Analyzing source...</p>
                  <p className="mt-2 text-sm text-gray-400">AI is extracting metadata and context</p>
                </motion.div>
              )}

              {/* Step 3: Review */}
              {step === 'review' && extractedData && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center space-x-3 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-green-400" />
                    <p className="text-sm text-green-300">Metadata extracted successfully! Review and edit if needed.</p>
                  </div>

                  {/* Extracted Data */}
                  <div className="space-y-4">
                    {/* Title */}
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Title</label>
                      <input
                        type="text"
                        value={extractedData.title}
                        onChange={(e) => setExtractedData({ ...extractedData, title: e.target.value })}
                        className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    {/* Author */}
                    {extractedData.author && (
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Author</label>
                        <input
                          type="text"
                          value={extractedData.author}
                          onChange={(e) => setExtractedData({ ...extractedData, author: e.target.value })}
                          className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    )}

                    {/* Published Date */}
                    {extractedData.publishedDate && (
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Published Date</label>
                        <input
                          type="date"
                          value={extractedData.publishedDate?.split('T')[0]}
                          onChange={(e) => setExtractedData({ ...extractedData, publishedDate: e.target.value })}
                          className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                      </div>
                    )}

                    {/* Summary */}
                    {extractedData.summary && (
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">AI Summary</label>
                        <div className="p-4 bg-zinc-800/50 border border-zinc-700 rounded-lg text-gray-300 text-sm">
                          {extractedData.summary}
                        </div>
                      </div>
                    )}

                    {/* Key Topics */}
                    {extractedData.keyTopics && extractedData.keyTopics.length > 0 && (
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Key Topics</label>
                        <div className="flex flex-wrap gap-2">
                          {extractedData.keyTopics.map((topic: string, index: number) => (
                            <span
                              key={index}
                              className="px-3 py-1.5 bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm rounded-full"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Snippet Context */}
                    {extractedData.selectedText && (
                      <div className="p-4 bg-indigo-500/5 border border-indigo-500/30 rounded-lg space-y-3">
                        <div className="flex items-center space-x-2 text-indigo-300 font-medium">
                          <FileText className="w-4 h-4" />
                          <span>Selected Snippet</span>
                          {extractedData.paragraphNumber && (
                            <span className="px-2 py-0.5 bg-indigo-500/20 rounded text-xs">
                              ¶ {extractedData.paragraphNumber}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-300 italic border-l-2 border-indigo-500 pl-3">
                          "{extractedData.selectedText}"
                        </p>
                        {(extractedData.contextBefore || extractedData.contextAfter) && (
                          <div className="pt-3 border-t border-zinc-700/50 space-y-2 text-xs text-gray-400">
                            {extractedData.contextBefore && (
                              <div>
                                <span className="text-gray-500 font-medium">Before:</span> {extractedData.contextBefore}
                              </div>
                            )}
                            {extractedData.contextAfter && (
                              <div>
                                <span className="text-gray-500 font-medium">After:</span> {extractedData.contextAfter}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-zinc-800 flex items-center justify-between">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open source</span>
              </a>
              
              <div className="flex items-center space-x-3">
                <button
                  onClick={onClose}
                  disabled={isProcessing}
                  className="px-4 py-2 text-gray-400 hover:text-white transition-colors disabled:opacity-50"
                >
                  Cancel
                </button>
                
                {step === 'input' && (
                  <button
                    onClick={handleAnalyze}
                    disabled={!url.trim() || isProcessing}
                    className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Analyze with AI</span>
                  </button>
                )}
                
                {step === 'review' && (
                  <button
                    onClick={handleSave}
                    disabled={isProcessing}
                    className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 rounded-lg text-white font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isProcessing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4" />
                    )}
                    <span>Save Source</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
