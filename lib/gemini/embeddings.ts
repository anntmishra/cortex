import { GoogleGenerativeAI } from '@google/generative-ai';
import { HfInference } from '@huggingface/inference';

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

// Hugging Face Inference Client (FREE, no quota limits!)
const HF_API_KEY = process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY || '';
const hf = HF_API_KEY ? new HfInference(HF_API_KEY) : null;

/**
 * Generate embeddings using Hugging Face (Free, no quota limits)
 */
async function generateEmbeddingHuggingFace(text: string): Promise<number[]> {
  if (!hf) {
    throw new Error('Hugging Face API key not configured');
  }

  try {
    const result = await hf.featureExtraction({
      model: 'sentence-transformers/all-mpnet-base-v2',
      inputs: text,
    });

    // Handle different response types
    if (Array.isArray(result)) {
      // If it's already a flat array of numbers, return it
      if (typeof result[0] === 'number') {
        return result as number[];
      }
      // If it's a 2D array (batch of 1), return the first element
      if (Array.isArray(result[0])) {
        return result[0] as number[];
      }
    }
    
    // If it's an object with embeddings property
    if (typeof result === 'object' && result !== null && 'embeddings' in result) {
      return (result as any).embeddings as number[];
    }

    // Default: try to cast to number array
    return result as number[];
  } catch (error) {
    console.error('Error with Hugging Face API:', error);
    throw error;
  }
}

/**
 * Generate embeddings using Google Gemini (Fallback)
 */
async function generateEmbeddingGemini(text: string): Promise<number[]> {
  try {
    const model = genAI.getGenerativeModel({ model: 'embedding-001' });
    const result = await model.embedContent(text);
    const embedding = result.embedding;
    return embedding.values;
  } catch (error) {
    console.error('Error generating embedding with Gemini:', error);
    throw error;
  }
}

/**
 * Generate embeddings for text (automatically chooses best available API)
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  // Prefer Hugging Face (free, no limits)
  if (HF_API_KEY) {
    try {
      return await generateEmbeddingHuggingFace(text);
    } catch (error) {
      console.warn('Hugging Face failed, falling back to Gemini:', error);
    }
  }

  // Fallback to Gemini
  return await generateEmbeddingGemini(text);
}

/**
 * Generate embeddings for multiple texts in batch
 */
export async function generateEmbeddings(texts: string[]): Promise<number[][]> {
  try {
    const embeddings = await Promise.all(
      texts.map(text => generateEmbedding(text))
    );
    return embeddings;
  } catch (error) {
    console.error('Error generating embeddings:', error);
    throw error;
  }
}

/**
 * Calculate cosine similarity between two vectors
 */
export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  // Validate inputs
  if (!Array.isArray(vecA) || !Array.isArray(vecB)) {
    throw new Error('Both inputs must be arrays');
  }
  
  if (vecA.length === 0 || vecB.length === 0) {
    throw new Error('Vectors cannot be empty');
  }
  
  if (vecA.length !== vecB.length) {
    throw new Error(`Vectors must have the same length (got ${vecA.length} and ${vecB.length})`);
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    // Ensure values are numbers
    const a = Number(vecA[i]);
    const b = Number(vecB[i]);
    
    if (isNaN(a) || isNaN(b)) {
      throw new Error(`Invalid number in vectors at index ${i}`);
    }
    
    dotProduct += a * b;
    normA += a * a;
    normB += b * b;
  }

  const magnitude = Math.sqrt(normA) * Math.sqrt(normB);
  
  if (magnitude === 0) return 0;
  
  return dotProduct / magnitude;
}

/**
 * Find similar items based on embedding similarity
 */
export function findSimilarItems(
  targetEmbedding: number[],
  items: Array<{ id: string; embedding: number[]; [key: string]: any }>,
  threshold: number = 0.5,
  limit: number = 10
): Array<{ id: string; similarity: number; [key: string]: any }> {
  const similarities = items.map(item => ({
    ...item,
    similarity: cosineSimilarity(targetEmbedding, item.embedding),
  }));

  return similarities
    .filter(item => item.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
}

/**
 * Prepare text for embedding (clean and truncate)
 */
export function prepareTextForEmbedding(text: string, maxLength: number = 5000): string {
  // Remove HTML tags
  const cleanText = text.replace(/<[^>]*>/g, ' ');
  
  // Remove extra whitespace
  const normalized = cleanText.replace(/\s+/g, ' ').trim();
  
  // Truncate if too long
  if (normalized.length > maxLength) {
    return normalized.substring(0, maxLength) + '...';
  }
  
  return normalized;
}

/**
 * Create a combined text representation of a note for embedding
 */
export function createNoteEmbeddingText(note: {
  title: string;
  content: string;
  tags?: Array<{ name: string }>;
}): string {
  const parts = [
    `Title: ${note.title}`,
    `Content: ${prepareTextForEmbedding(note.content)}`,
  ];
  
  if (note.tags && note.tags.length > 0) {
    parts.push(`Tags: ${note.tags.map(t => t.name).join(', ')}`);
  }
  
  return parts.join('\n\n');
}

/**
 * Create a combined text representation of a source for embedding
 */
export function createSourceEmbeddingText(source: {
  title: string;
  url: string;
  type: string;
  metadata?: any;
}): string {
  const parts = [
    `Title: ${source.title}`,
    `Type: ${source.type}`,
    `URL: ${source.url}`,
  ];
  
  if (source.metadata?.selected_text) {
    parts.push(`Snippet: ${source.metadata.selected_text}`);
  }
  
  if (source.metadata?.author) {
    parts.push(`Author: ${source.metadata.author}`);
  }
  
  return parts.join('\n');
}
