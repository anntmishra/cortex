'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  MarkerType,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Link2, 
  Tag, 
  Sparkles, 
  RefreshCw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  X,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface GraphNode {
  id: string;
  type: 'note' | 'source' | 'tag';
  title: string;
  similarity?: number;
  data?: any;
}

interface GraphConnection {
  from: string;
  to: string;
  strength: number;
}

interface KnowledgeGraphProps {
  noteId?: string;
  onNodeClick?: (node: GraphNode) => void;
}

export default function KnowledgeGraph({ noteId, onNodeClick }: KnowledgeGraphProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null);
  const [analysisData, setAnalysisData] = useState<any>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const loadConnections = async (targetNoteId?: string) => {
    if (!targetNoteId) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/connections/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteId: targetNoteId, threshold: 0.3 }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `API error: ${response.status}`);
      }

      const data = await response.json();
      
      // Validate response data
      if (!data || !data.note || !data.note.id) {
        console.error('Invalid API response:', data);
        throw new Error('Invalid response from connections API. Note data is missing.');
      }
      
      setAnalysisData(data);
      
      // Create graph nodes and edges
      const graphNodes: Node[] = [];
      const graphEdges: Edge[] = [];

      // Add center node (target note)
      graphNodes.push({
        id: data.note.id,
        type: 'custom',
        position: { x: 400, y: 300 },
        data: { 
          label: data.note.title,
          type: 'note',
          isCenter: true,
          icon: FileText,
        },
        style: {
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          border: '2px solid #fff',
          borderRadius: '12px',
          padding: '16px',
          fontSize: '14px',
          fontWeight: '600',
          boxShadow: '0 10px 40px rgba(99, 102, 241, 0.4)',
          width: 200,
        },
      });

      // Add connected notes in a circle
      const radius = 300;
      const angleStep = (2 * Math.PI) / Math.max(data.connections.length, 1);
      
      data.connections.forEach((conn: any, index: number) => {
        const angle = index * angleStep;
        const x = 400 + radius * Math.cos(angle);
        const y = 300 + radius * Math.sin(angle);

        // Determine color based on similarity strength
        const similarity = conn.similarity;
        let bgColor = '#22c55e'; // Strong connection (green)
        if (similarity < 0.5) bgColor = '#eab308'; // Medium (yellow)
        if (similarity < 0.4) bgColor = '#f97316'; // Weak (orange)

        graphNodes.push({
          id: conn.id,
          type: 'custom',
          position: { x, y },
          data: { 
            label: conn.title.length > 30 ? conn.title.substring(0, 30) + '...' : conn.title,
            type: conn.type,
            similarity: conn.similarity,
            icon: FileText,
          },
          style: {
            background: bgColor,
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            padding: '12px',
            fontSize: '12px',
            fontWeight: '500',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
            width: 160,
          },
        });

        // Add edge
        graphEdges.push({
          id: `${data.note.id}-${conn.id}`,
          source: data.note.id,
          target: conn.id,
          animated: similarity > 0.6,
          style: {
            stroke: bgColor,
            strokeWidth: 2 + similarity * 3,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: bgColor,
          },
          label: `${(similarity * 100).toFixed(0)}%`,
          labelStyle: {
            fill: '#fff',
            fontSize: '10px',
            fontWeight: '600',
          },
          labelBgStyle: {
            fill: bgColor,
            fillOpacity: 0.8,
          },
        });
      });

      // Add source nodes
      if (data.sources && data.sources.length > 0) {
        const sourceRadius = 150;
        const sourceAngleStep = (2 * Math.PI) / data.sources.length;
        
        data.sources.forEach((source: any, index: number) => {
          const angle = index * sourceAngleStep;
          const x = 400 + sourceRadius * Math.cos(angle);
          const y = 300 + sourceRadius * Math.sin(angle);

          graphNodes.push({
            id: `source-${source.id}`,
            type: 'custom',
            position: { x, y },
            data: { 
              label: source.title.length > 25 ? source.title.substring(0, 25) + '...' : source.title,
              type: 'source',
              icon: Link2,
            },
            style: {
              background: '#06b6d4',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '8px',
              fontSize: '11px',
              width: 140,
            },
          });

          graphEdges.push({
            id: `${data.note.id}-source-${source.id}`,
            source: data.note.id,
            target: `source-${source.id}`,
            style: {
              stroke: '#06b6d4',
              strokeWidth: 1,
              strokeDasharray: '5,5',
            },
          });
        });
      }

      // Add tag nodes
      if (data.tags && data.tags.length > 0) {
        const tagRadius = 180;
        const tagAngleStep = (2 * Math.PI) / data.tags.length;
        
        data.tags.forEach((tag: any, index: number) => {
          const angle = Math.PI + index * tagAngleStep; // Start from bottom
          const x = 400 + tagRadius * Math.cos(angle);
          const y = 300 + tagRadius * Math.sin(angle);

          graphNodes.push({
            id: `tag-${tag.id}`,
            type: 'custom',
            position: { x, y },
            data: { 
              label: tag.name,
              type: 'tag',
              icon: Tag,
            },
            style: {
              background: '#8b5cf6',
              color: 'white',
              border: 'none',
              borderRadius: '20px',
              padding: '6px 12px',
              fontSize: '11px',
              width: 'auto',
            },
          });

          graphEdges.push({
            id: `${data.note.id}-tag-${tag.id}`,
            source: data.note.id,
            target: `tag-${tag.id}`,
            style: {
              stroke: '#8b5cf6',
              strokeWidth: 1,
              strokeDasharray: '3,3',
            },
          });
        });
      }

      setNodes(graphNodes);
      setEdges(graphEdges);
    } catch (error) {
      console.error('Error loading connections:', error);
      setError(error instanceof Error ? error.message : 'Failed to load connections');
      setNodes([]);
      setEdges([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (noteId) {
      loadConnections(noteId);
    }
  }, [noteId]);

  const handleNodeClick = useCallback((event: any, node: Node) => {
    const graphNode: GraphNode = {
      id: node.id,
      type: node.data.type as 'note' | 'source' | 'tag',
      title: node.data.label as string,
      similarity: node.data.similarity as number | undefined,
      data: node.data,
    };
    setSelectedNode(graphNode);
    onNodeClick?.(graphNode);
  }, [onNodeClick]);

  return (
    <div className="relative w-full h-full bg-zinc-950 rounded-xl overflow-hidden border border-zinc-800">
      {loading && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Sparkles className="w-8 h-8 text-indigo-400" />
          </motion.div>
        </div>
      )}

      {error && !loading && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-red-500/10 border border-red-500/50 rounded-xl p-6 max-w-lg text-center"
          >
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-red-400" />
              </div>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {error.includes('Database not set up') 
                ? 'Setup Required' 
                : error.includes('API quota exceeded')
                ? 'API Quota Exceeded'
                : 'Failed to Load Connections'}
            </h3>
            <p className="text-sm text-gray-400 mb-2">{error}</p>
            {error.includes('API quota exceeded') ? (
              <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-left">
                <p className="text-xs text-yellow-200 mb-2 font-semibold">Options:</p>
                <ol className="text-xs text-yellow-100 space-y-2 list-decimal list-inside">
                  <li>Wait 24 hours for free tier quota to reset</li>
                  <li>Get a new API key at <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-yellow-300 underline hover:text-yellow-200">Google AI Studio</a></li>
                  <li>Upgrade to paid tier for higher limits</li>
                </ol>
                <p className="text-xs text-yellow-300 mt-3">
                  Free tier limits: 1,500 requests/day
                </p>
              </div>
            ) : error.includes('Database not set up') ? (
              <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-left">
                <p className="text-xs text-yellow-200 mb-2 font-semibold">Quick Setup:</p>
                <ol className="text-xs text-yellow-100 space-y-1 list-decimal list-inside">
                  <li>Open Supabase Dashboard → Database → Extensions</li>
                  <li>Enable &quot;vector&quot; extension</li>
                  <li>Go to SQL Editor</li>
                  <li>Run: database-embeddings-setup.sql</li>
                  <li>Refresh this page</li>
                </ol>
              </div>
            ) : (
              <button
                onClick={() => noteId && loadConnections(noteId)}
                className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white text-sm font-medium transition-colors"
              >
                Try Again
              </button>
            )}
          </motion.div>
        </div>
      )}

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={handleNodeClick}
        fitView
        attributionPosition="bottom-left"
        className="bg-zinc-950"
      >
        <Background color="#27272a" gap={16} />
        <Controls
          className="bg-zinc-900 border border-zinc-800 rounded-lg"
          showInteractive={false}
        />
        
        <Panel position="top-right" className="space-y-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => noteId && loadConnections(noteId)}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white text-sm font-medium shadow-lg"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Refresh</span>
          </motion.button>
        </Panel>

        <Panel position="top-left" className="bg-zinc-900/95 backdrop-blur-sm border border-zinc-800 rounded-lg p-4 max-w-xs">
          <div className="flex items-center space-x-2 mb-3">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Semantic Connections</h3>
          </div>
          <div className="space-y-2 text-xs text-gray-400">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded bg-green-500" />
              <span>Strong ({">"} 60%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded bg-yellow-500" />
              <span>Medium (40-60%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded bg-orange-500" />
              <span>Weak ({"<"} 40%)</span>
            </div>
          </div>
          {analysisData && (
            <div className="mt-3 pt-3 border-t border-zinc-800 text-xs text-gray-400">
              <div className="flex items-center justify-between">
                <span>Connections found:</span>
                <span className="text-white font-semibold">{analysisData.connections.length}</span>
              </div>
            </div>
          )}
        </Panel>
      </ReactFlow>

      {/* Node Detail Panel */}
      <AnimatePresence>
        {selectedNode && !selectedNode.data?.isCenter && (
          <motion.div
            initial={{ x: 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 400, opacity: 0 }}
            className="absolute top-0 right-0 bottom-0 w-96 bg-zinc-900 border-l border-zinc-800 p-6 overflow-y-auto z-50"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                {selectedNode.type === 'note' && <FileText className="w-5 h-5 text-indigo-400" />}
                {selectedNode.type === 'source' && <Link2 className="w-5 h-5 text-cyan-400" />}
                {selectedNode.type === 'tag' && <Tag className="w-5 h-5 text-purple-400" />}
                <h3 className="text-lg font-semibold text-white">Connection Details</h3>
              </div>
              <button
                onClick={() => setSelectedNode(null)}
                className="p-1 hover:bg-zinc-800 rounded transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="text-xs text-gray-500 mb-1">Title</div>
                <div className="text-sm text-white font-medium">{selectedNode.title}</div>
              </div>

              {selectedNode.similarity !== undefined && (
                <div>
                  <div className="text-xs text-gray-500 mb-2">Similarity Score</div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedNode.similarity * 100}%` }}
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500"
                      />
                    </div>
                    <span className="text-sm text-white font-semibold">
                      {(selectedNode.similarity * 100).toFixed(1)}%
                    </span>
                  </div>
                </div>
              )}

              <div>
                <div className="text-xs text-gray-500 mb-1">Type</div>
                <div className="inline-flex px-2 py-1 bg-zinc-800 rounded text-xs text-gray-300 capitalize">
                  {selectedNode.type}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
