'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  MessageSquare,
  Send,
  Sparkles,
  X,
  FileText,
  Filter,
  Loader2,
  Copy,
  Check,
  Trash2,
  User,
  Bot,
  AlertCircle,
  RefreshCw,
  Download,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  TrendingUp,
  Link as LinkIcon,
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  context?: {
    notesUsed: number;
    sourcesUsed: number;
    notes: Array<{
      id: string;
      title: string;
      similarity: number;
      excerpt: string;
    }>;
  };
}

interface ContextChatProps {
  isOpen: boolean;
  onClose: () => void;
  onNoteClick?: (noteId: string) => void;
  filters?: {
    noteIds?: string[];
    folderIds?: string[];
    tagIds?: string[];
  };
}

export default function ContextChat({
  isOpen,
  onClose,
  onNoteClick,
  filters = {},
}: ContextChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [expandedContextIndex, setExpandedContextIndex] = useState<number | null>(null);
  const [showSuggestedPrompts, setShowSuggestedPrompts] = useState(true);
  const [streamingMessage, setStreamingMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError('');

    try {
      console.log('Sending chat message:', userMessage.content);
      console.log('With filters:', filters);
      
      const response = await fetch('/api/chat/context', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          conversationHistory: messages,
          filters,
          maxResults: 10,
        }),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          error: `Server error: ${response.status}` 
        }));
        console.error('API error:', errorData);
        throw new Error(errorData.error || errorData.details || 'Failed to get response');
      }

      const data = await response.json();
      console.log('Response data:', data);

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.response,
        timestamp: new Date(),
        context: data.context,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err: any) {
      console.error('Chat error:', err);
      setError(err.message || 'Failed to send message');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const copyToClipboard = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const clearChat = () => {
    setMessages([]);
    setError('');
  };

  // Enhanced suggested prompts with categories
  const suggestedPrompts = {
    analysis: [
      { icon: TrendingUp, text: "What are the key themes in my notes?", color: "indigo" },
      { icon: Sparkles, text: "Find connections between my ideas", color: "purple" },
      { icon: Lightbulb, text: "What insights can you extract from my notes?", color: "yellow" },
    ],
    summaries: [
      { icon: FileText, text: "Summarize my notes about [topic]", color: "blue" },
      { icon: MessageSquare, text: "What did I learn from recent notes?", color: "green" },
    ],
    research: [
      { icon: LinkIcon, text: "What sources did I reference about [topic]?", color: "pink" },
      { icon: FileText, text: "Show me all notes from this week", color: "cyan" },
    ],
  };

  // Export conversation
  const exportConversation = () => {
    const content = messages
      .map(m => `${m.role.toUpperCase()}: ${m.content}\n`)
      .join('\n');
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `context-chat-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Regenerate last response
  const regenerateLastResponse = async () => {
    if (messages.length < 2) return;
    
    // Find last user message
    const lastUserMessage = [...messages].reverse().find(m => m.role === 'user');
    if (!lastUserMessage) return;

    // Remove last assistant response and regenerate
    const indexOfLastUser = messages.lastIndexOf(lastUserMessage);
    setMessages(prev => prev.slice(0, indexOfLastUser + 1));
    
    // Resend the same question
    setInput(lastUserMessage.content);
    setTimeout(() => handleSend(), 100);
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
            className="relative w-full max-w-4xl h-[85vh] bg-zinc-900 border border-zinc-800 rounded-xl shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white flex items-center space-x-2">
                    <span>Context Chat</span>
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                  </h3>
                  <p className="text-xs text-gray-400">Chat with your knowledge base</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {messages.length > 0 && (
                  <>
                    <button
                      onClick={regenerateLastResponse}
                      className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
                      title="Regenerate last response"
                    >
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button
                      onClick={exportConversation}
                      className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
                      title="Export conversation"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      onClick={clearChat}
                      className="p-2 hover:bg-zinc-800 rounded-lg transition-colors text-gray-400 hover:text-white"
                      title="Clear chat"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </>
                )}
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center mb-4">
                    <Sparkles className="w-8 h-8 text-indigo-400" />
                  </div>
                  <h4 className="text-xl font-semibold text-white mb-2">
                    Start a Conversation
                  </h4>
                  <p className="text-gray-400 mb-6 max-w-md">
                    Ask questions about your notes, request summaries, or explore connections between your ideas.
                  </p>
                  
                  {/* Suggested Questions by Category */}
                  {showSuggestedPrompts && (
                    <div className="w-full max-w-2xl space-y-4">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-sm text-gray-500">Suggested prompts:</p>
                        <button
                          onClick={() => setShowSuggestedPrompts(false)}
                          className="text-xs text-gray-600 hover:text-gray-400 transition-colors"
                        >
                          Hide
                        </button>
                      </div>
                      
                      {/* Analysis Prompts */}
                      <div>
                        <h5 className="text-xs font-medium text-gray-500 mb-2 flex items-center space-x-2">
                          <TrendingUp className="w-3 h-3" />
                          <span>Analysis & Insights</span>
                        </h5>
                        <div className="grid grid-cols-1 gap-2">
                          {suggestedPrompts.analysis.map((prompt, index) => {
                            const Icon = prompt.icon;
                            return (
                              <button
                                key={index}
                                onClick={() => setInput(prompt.text)}
                                className="p-3 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 hover:border-indigo-500/50 rounded-lg text-left text-sm text-gray-300 transition-all group"
                              >
                                <span className="flex items-center space-x-2">
                                  <Icon className={`w-4 h-4 text-${prompt.color}-500 group-hover:text-${prompt.color}-400`} />
                                  <span>{prompt.text}</span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Summaries */}
                      <div>
                        <h5 className="text-xs font-medium text-gray-500 mb-2 flex items-center space-x-2">
                          <FileText className="w-3 h-3" />
                          <span>Summaries</span>
                        </h5>
                        <div className="grid grid-cols-1 gap-2">
                          {suggestedPrompts.summaries.map((prompt, index) => {
                            const Icon = prompt.icon;
                            return (
                              <button
                                key={index}
                                onClick={() => setInput(prompt.text)}
                                className="p-3 bg-zinc-800/50 hover:bg-zinc-800 border border-zinc-700 hover:border-green-500/50 rounded-lg text-left text-sm text-gray-300 transition-all group"
                              >
                                <span className="flex items-center space-x-2">
                                  <Icon className={`w-4 h-4 text-${prompt.color}-500 group-hover:text-${prompt.color}-400`} />
                                  <span>{prompt.text}</span>
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Privacy Note */}
                  <div className="mt-8 p-4 bg-green-500/10 border border-green-500/30 rounded-lg max-w-md">
                    <div className="flex items-start space-x-2">
                      <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-400 text-xs">🔒</span>
                      </div>
                      <div className="text-xs text-green-300">
                        <strong>Privacy-first:</strong> Your data stays private. Only you can access your knowledge base.
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`flex max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'} space-x-3`}>
                        {/* Avatar */}
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                          message.role === 'user' 
                            ? 'bg-indigo-600' 
                            : 'bg-gradient-to-br from-purple-600 to-indigo-600'
                        }`}>
                          {message.role === 'user' ? (
                            <User className="w-4 h-4 text-white" />
                          ) : (
                            <Bot className="w-4 h-4 text-white" />
                          )}
                        </div>

                        {/* Message Content */}
                        <div className={`flex-1 ${message.role === 'user' ? 'mr-3' : 'ml-3'}`}>
                          <div className={`rounded-lg p-4 ${
                            message.role === 'user'
                              ? 'bg-indigo-600 text-white'
                              : 'bg-zinc-800 text-gray-200'
                          }`}>
                            {message.role === 'user' ? (
                              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                            ) : (
                              <div className="text-sm prose prose-invert prose-sm max-w-none">
                                <ReactMarkdown 
                                  remarkPlugins={[remarkGfm]}
                                  components={{
                                    // Style headings
                                    h1: ({node, ...props}) => <h1 className="text-lg font-bold mb-2 text-white" {...props} />,
                                    h2: ({node, ...props}) => <h2 className="text-base font-bold mb-2 text-white" {...props} />,
                                    h3: ({node, ...props}) => <h3 className="text-sm font-bold mb-1 text-white" {...props} />,
                                    // Style lists
                                    ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-1 mb-2" {...props} />,
                                    ol: ({node, ...props}) => <ol className="list-decimal list-inside space-y-1 mb-2" {...props} />,
                                    li: ({node, ...props}) => <li className="text-gray-200" {...props} />,
                                    // Style paragraphs
                                    p: ({node, ...props}) => <p className="mb-2 last:mb-0 text-gray-200" {...props} />,
                                    // Style strong/bold
                                    strong: ({node, ...props}) => <strong className="font-bold text-white" {...props} />,
                                    // Style emphasis/italic
                                    em: ({node, ...props}) => <em className="italic text-gray-300" {...props} />,
                                    // Style code blocks
                                    code: ({node, inline, ...props}: any) => 
                                      inline ? (
                                        <code className="bg-zinc-900 px-1 py-0.5 rounded text-indigo-400 text-xs" {...props} />
                                      ) : (
                                        <code className="block bg-zinc-900 p-2 rounded text-xs overflow-x-auto" {...props} />
                                      ),
                                    // Style links
                                    a: ({node, ...props}) => (
                                      <a className="text-indigo-400 hover:text-indigo-300 underline" {...props} />
                                    ),
                                    // Style blockquotes
                                    blockquote: ({node, ...props}) => (
                                      <blockquote className="border-l-4 border-indigo-600 pl-3 italic text-gray-400" {...props} />
                                    ),
                                  }}
                                >
                                  {message.content}
                                </ReactMarkdown>
                              </div>
                            )}
                            
                            {/* Context Info */}
                            {message.role === 'assistant' && message.context && (
                              <div className="mt-3 pt-3 border-t border-zinc-700/50">
                                <button
                                  onClick={() => setExpandedContextIndex(expandedContextIndex === index ? null : index)}
                                  className="flex items-center space-x-2 text-xs text-gray-400 hover:text-gray-300 transition-colors"
                                >
                                  {expandedContextIndex === index ? (
                                    <ChevronUp className="w-3 h-3" />
                                  ) : (
                                    <ChevronDown className="w-3 h-3" />
                                  )}
                                  <FileText className="w-3 h-3" />
                                  <span>
                                    Used {message.context.notesUsed} note{message.context.notesUsed !== 1 ? 's' : ''}
                                    {message.context.sourcesUsed > 0 && ` and ${message.context.sourcesUsed} source${message.context.sourcesUsed !== 1 ? 's' : ''}`}
                                  </span>
                                </button>

                                {/* Context Details */}
                                {expandedContextIndex === index && message.context.notes.length > 0 && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    className="mt-2 space-y-2"
                                  >
                                    {message.context.notes.map((note) => (
                                      <button
                                        key={note.id}
                                        onClick={() => onNoteClick?.(note.id)}
                                        className="w-full p-2 bg-zinc-900/50 hover:bg-zinc-900 rounded text-left transition-colors group"
                                      >
                                        <div className="flex items-center justify-between mb-1">
                                          <span className="text-xs font-medium text-gray-300 group-hover:text-white">
                                            {note.title}
                                          </span>
                                          <span className="text-xs text-indigo-400">
                                            {(note.similarity * 100).toFixed(0)}%
                                          </span>
                                        </div>
                                        <p className="text-xs text-gray-500 line-clamp-2">
                                          {note.excerpt}
                                        </p>
                                      </button>
                                    ))}
                                  </motion.div>
                                )}
                              </div>
                            )}
                          </div>

                          {/* Message Actions */}
                          <div className="flex items-center space-x-2 mt-2">
                            <span className="text-xs text-gray-500">
                              {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <button
                              onClick={() => copyToClipboard(message.content, index)}
                              className="p-1 hover:bg-zinc-800 rounded transition-colors"
                              title="Copy message"
                            >
                              {copiedIndex === index ? (
                                <Check className="w-3 h-3 text-green-400" />
                              ) : (
                                <Copy className="w-3 h-3 text-gray-500 hover:text-gray-400" />
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {/* Loading Indicator */}
                  {isLoading && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center">
                          <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div className="bg-zinc-800 rounded-lg p-4">
                          <div className="flex items-center space-x-2">
                            <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
                            <span className="text-sm text-gray-400">Thinking...</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            {/* Error Message */}
            {error && (
              <div className="px-4 pb-2">
                <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start space-x-2">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-300">{error}</p>
                </div>
              </div>
            )}

            {/* Input Area */}
            <div className="p-4 border-t border-zinc-800 bg-zinc-900/50">
              <div className="flex items-end space-x-3">
                <div className="flex-1 relative">
                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask anything about your notes..."
                    rows={1}
                    className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none max-h-32"
                    style={{ minHeight: '48px' }}
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 bottom-3 text-xs text-gray-500">
                    {input.length > 0 && `${input.length} chars`}
                  </div>
                </div>
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-zinc-800 disabled:to-zinc-800 rounded-lg text-white font-medium transition-all disabled:cursor-not-allowed flex items-center space-x-2 shadow-lg shadow-indigo-500/25 disabled:shadow-none"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter to send, Shift+Enter for new line
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
