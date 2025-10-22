# 🚨 CRITICAL: Database Migration Required

## ❌ Current Error

```
Error: column notes.embedding does not exist
POST /api/connections/analyze 404
```

## 🔥 MUST DO THIS FIRST

The database doesn't have the `embedding` column yet. **You must run the database migration before using the Connections feature.**

---

## ✅ Step-by-Step Setup

### Step 1: Open Supabase Dashboard

1. Go to https://supabase.com
2. Log in to your account
3. Select your Cortex project

### Step 2: Open SQL Editor

1. Click "SQL Editor" in the left sidebar
2. Click "+ New query"

### Step 3: Run the Migration

1. Open this file: `/Users/anantmishra/Documents/Github/cortex/database-embeddings-setup.sql`
2. Copy the ENTIRE contents
3. Paste into Supabase SQL Editor
4. Click "Run" or press Cmd+Enter

The migration will:
- ✅ Add `embedding` column to `notes` table (vector(768))
- ✅ Add `embedding` column to `sources` table (vector(768))
- ✅ Create vector indexes for fast similarity search
- ✅ Create helper function `find_similar_notes()`

### Step 4: Verify It Worked

Run this query to check:
```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'notes' 
AND column_name = 'embedding';
```

Should return:
```
column_name | data_type
------------|----------
embedding   | USER-DEFINED
```

### Step 5: Restart Dev Server

```bash
# Stop current server (Ctrl+C in terminal)
cd cortex
npm run dev
```

---

## 🐛 Why Are You Seeing 404 Errors?

The API route `/api/connections/analyze` exists but returns 404. This happens when:

1. **Database column missing** (our current issue)
   - Fix: Run database migration

2. **Authentication issues**
   - The logs show: `POST /api/connections/analyze 401`
   - Then changed to: `POST /api/connections/analyze 404`
   - This means auth was failing, then route wasn't found

---

## 📝 Full Migration SQL

Here's what needs to be run in Supabase:

```sql
-- Add embedding columns to notes and sources tables
ALTER TABLE public.notes 
ADD COLUMN IF NOT EXISTS embedding vector(768);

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

-- Function to find similar notes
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
```

---

## ⚠️ Prerequisites

Before running migration, ensure:

1. **pgvector extension is enabled**:
   ```sql
   CREATE EXTENSION IF NOT EXISTS vector;
   ```

2. **You have the correct project**:
   - Check project URL in `.env.local`
   - Should match Supabase dashboard

3. **Notes table exists**:
   ```sql
   SELECT * FROM notes LIMIT 1;
   ```

---

## 🎯 After Migration

Once database is set up:

1. ✅ Go to http://localhost:3002/connections
2. ✅ Click "Generate Embeddings" button
3. ✅ Wait for processing
4. ✅ Select a note to view connections
5. ✅ Graph should appear!

---

## 🔍 Troubleshooting

### "vector type does not exist"

**Problem**: pgvector extension not enabled

**Solution**:
```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### "permission denied"

**Problem**: Your Supabase user doesn't have permission

**Solution**: Run queries as superuser in Supabase SQL Editor (it automatically uses the right permissions)

### Still getting 404

**Problem**: Server needs restart

**Solution**:
```bash
# Terminal
Ctrl+C  # Stop server
npm run dev  # Restart
```

### Migration runs but embedding column still missing

**Problem**: Wrong database/schema

**Solution**: Verify you're on the right project in Supabase dashboard

---

## ✅ Success Indicators

You'll know it worked when:
- ✅ Migration runs without errors
- ✅ Embedding column exists in notes table
- ✅ "Generate Embeddings" button works
- ✅ No more "column does not exist" errors
- ✅ POST /api/connections/analyze returns 200 OK

---

## 🚀 Quick Command Reference

```bash
# Check current server
# Look for: Local: http://localhost:XXXX
# Current: port 3002

# Restart server
cd /Users/anantmishra/Documents/Github/cortex
npm run dev

# Test API (after migration)
curl -X POST http://localhost:3002/api/embeddings/generate \
  -H "Content-Type: application/json"
```

---

## 📊 Current Status

- ❌ Database migration: **NOT RUN**
- ✅ API routes: Fixed (using @supabase/ssr)
- ✅ Error handling: Added
- ⚠️ Server: Running on port 3002
- 🔴 Blocking issue: **Missing embedding column**

---

## 🎯 NEXT ACTION

**👉 Run the database migration in Supabase SQL Editor NOW**

File location: `/Users/anantmishra/Documents/Github/cortex/database-embeddings-setup.sql`

This will fix:
- ❌ "column notes.embedding does not exist"
- ❌ 404 errors on /api/connections/analyze
- ❌ Unable to generate embeddings
- ❌ Graph not appearing

---

**After migration, refresh the page and try clicking "Generate Embeddings" again!**
