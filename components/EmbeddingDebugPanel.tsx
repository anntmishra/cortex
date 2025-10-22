'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bug, X, RefreshCw, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

interface EmbeddingStats {
  totalNotes: number;
  notesWithEmbeddings: number;
  notesWithoutEmbeddings: number;
  percentageComplete: number;
}

interface NoteSample {
  id: string;
  title: string;
  embeddingLength?: number;
  hasEmbedding?: boolean;
  embeddingValue?: any;
  created_at: string;
}

interface DebugData {
  stats: EmbeddingStats;
  samples: {
    withEmbeddings: NoteSample[];
    withoutEmbeddings: NoteSample[];
  };
  recommendation: string;
}

export default function EmbeddingDebugPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DebugData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkEmbeddings = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/debug/embeddings');
      if (!response.ok) {
        throw new Error('Failed to fetch debug info');
      }
      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    checkEmbeddings();
  };

  return (
    <>
      {/* Debug Button */}
      <button
        onClick={handleOpen}
        className="fixed bottom-4 right-4 p-3 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 rounded-full shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 z-50"
        title="Debug Embeddings"
      >
        <Bug className="w-5 h-5 text-purple-400" />
      </button>

      {/* Debug Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />

            {/* Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-200 dark:border-gray-800 z-[101]"
            >
              {/* Header */}
              <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Bug className="w-6 h-6 text-purple-500" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Embedding Debug Panel
                  </h2>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={checkEmbeddings}
                    disabled={loading}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors disabled:opacity-50"
                    title="Refresh"
                  >
                    <RefreshCw className={`w-5 h-5 text-gray-600 dark:text-gray-400 ${loading ? 'animate-spin' : ''}`} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {loading && (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
                  </div>
                )}

                {error && (
                  <div className="flex items-start space-x-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-red-900 dark:text-red-200">Error</p>
                      <p className="text-sm text-red-700 dark:text-red-300 mt-1">{error}</p>
                    </div>
                  </div>
                )}

                {data && !loading && (
                  <>
                    {/* Stats */}
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Embedding Statistics
                      </h3>
                      
                      <div className="grid grid-cols-3 gap-4">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Total Notes</p>
                          <p className="text-2xl font-bold text-blue-900 dark:text-blue-100 mt-1">
                            {data.stats.totalNotes}
                          </p>
                        </div>
                        
                        <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                          <p className="text-sm text-green-600 dark:text-green-400 font-medium">With Embeddings</p>
                          <p className="text-2xl font-bold text-green-900 dark:text-green-100 mt-1">
                            {data.stats.notesWithEmbeddings}
                          </p>
                        </div>
                        
                        <div className="p-4 bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg">
                          <p className="text-sm text-orange-600 dark:text-orange-400 font-medium">Missing</p>
                          <p className="text-2xl font-bold text-orange-900 dark:text-orange-100 mt-1">
                            {data.stats.notesWithoutEmbeddings}
                          </p>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">Progress</span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {data.stats.percentageComplete}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
                            style={{ width: `${data.stats.percentageComplete}%` }}
                          />
                        </div>
                      </div>

                      {/* Recommendation */}
                      <div className={`flex items-start space-x-3 p-4 rounded-lg ${
                        data.stats.notesWithoutEmbeddings > 0
                          ? 'bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800'
                          : 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      }`}>
                        {data.stats.notesWithoutEmbeddings > 0 ? (
                          <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        )}
                        <p className={`text-sm ${
                          data.stats.notesWithoutEmbeddings > 0
                            ? 'text-orange-900 dark:text-orange-200'
                            : 'text-green-900 dark:text-green-200'
                        }`}>
                          {data.recommendation}
                        </p>
                      </div>
                    </div>

                    {/* Samples */}
                    {data.samples.withEmbeddings.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Sample Notes with Embeddings
                        </h3>
                        <div className="space-y-2">
                          {data.samples.withEmbeddings.map(note => (
                            <div
                              key={note.id}
                              className="p-3 bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-lg"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                                    {note.title}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Embedding: {note.embeddingLength} dimensions
                                  </p>
                                </div>
                                <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {data.samples.withoutEmbeddings.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Sample Notes without Embeddings
                        </h3>
                        <div className="space-y-2">
                          {data.samples.withoutEmbeddings.map(note => (
                            <div
                              key={note.id}
                              className="p-3 bg-orange-50 dark:bg-orange-900/10 border border-orange-200 dark:border-orange-800 rounded-lg"
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <p className="font-medium text-gray-900 dark:text-white text-sm">
                                    {note.title}
                                  </p>
                                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                    Status: No embedding
                                  </p>
                                </div>
                                <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
