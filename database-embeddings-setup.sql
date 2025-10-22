-- Add embedding columns to notes and sources tables for semantic connections

-- First, enable the pgvector extension (required for vector data type)
CREATE EXTENSION IF NOT EXISTS vector;

-- Add embedding column to notes table
ALTER TABLE public.notes 
ADD COLUMN IF NOT EXISTS embedding vector(768);

-- Add embedding column to sources table (for source snippets)
ALTER TABLE public.sources 
ADD COLUMN IF NOT EXISTS embedding vector(768);

-- Create indexes for faster similarity searches
CREATE INDEX IF NOT EXISTS notes_embedding_idx 
ON public.notes 
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

CREATE INDEX IF NOT EXISTS sources_embedding_idx 
ON public.sources 
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- Function to find similar notes using cosine similarity
CREATE OR REPLACE FUNCTION find_similar_notes(
  target_embedding vector(768),
  match_threshold float DEFAULT 0.3,
  match_count int DEFAULT 10,
  target_user_id uuid DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  title text,
  content text,
  similarity float
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT
    notes.id,
    notes.title,
    notes.content,
    1 - (notes.embedding <=> target_embedding) as similarity
  FROM notes
  WHERE 
    (target_user_id IS NULL OR notes.user_id = target_user_id)
    AND notes.embedding IS NOT NULL
    AND 1 - (notes.embedding <=> target_embedding) > match_threshold
  ORDER BY notes.embedding <=> target_embedding
  LIMIT match_count;
END;
$$;
