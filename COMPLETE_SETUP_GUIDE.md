# 🚀 COMPLETE SETUP GUIDE - Semantic Connections

## 🔴 Current Errors & Fixes

### Error 1: `type "vector" does not exist`
**Cause**: pgvector extension not enabled in database
**Fix**: ✅ Updated migration file to enable extension first

### Error 2: `404 on /api/connections/analyze`
**Cause**: API route configuration issue
**Fix**: ✅ Added `export const dynamic = 'force-dynamic'` to routes

### Error 3: `Error: Note not found`
**Cause**: API returning 404, so no note data available
**Fix**: ✅ Will be resolved after database setup

---

## ✅ STEP-BY-STEP SETUP (Do These in Order!)

### Step 1: Enable pgvector Extension in Supabase

**Option A: Via Supabase Dashboard (Recommended)**
1. Go to https://supabase.com
2. Open your Cortex project
3. Click **"Database"** in left sidebar
4. Click **"Extensions"** tab
5. Search for **"vector"**
6. Toggle **ON** the `vector` extension
7. Wait for it to activate (green checkmark)

**Option B: Via SQL Editor**
1. Go to Supabase → SQL Editor
2. Run this command:
```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

### Step 2: Run the Database Migration

1. Go to Supabase → **SQL Editor**
2. Click **"+ New query"**
3. Copy the ENTIRE contents of this file:
   `/Users/anantmishra/Documents/Github/cortex/database-embeddings-setup.sql`
4. Paste into SQL Editor
5. Click **"Run"** or press **Cmd+Enter**

**Expected Output:**
```
Success. No rows returned
```

### Step 3: Verify the Migration

Run this query to confirm:
```sql
-- Check if embedding column exists
SELECT column_name, data_type, udt_name
FROM information_schema.columns 
WHERE table_name = 'notes' 
AND column_name = 'embedding';

-- Check if vector extension is enabled
SELECT * FROM pg_extension WHERE extname = 'vector';
```

**Expected Results:**
```
column_name | data_type     | udt_name
------------|---------------|----------
embedding   | USER-DEFINED  | vector

extname | extversion
--------|------------
vector  | 0.5.1 (or higher)
```

### Step 4: Restart the Dev Server

```bash
# In terminal, stop current server (Ctrl+C)
# Then restart:
cd /Users/anantmishra/Documents/Github/cortex
npm run dev
```

**Note**: Server will start on port 3002 (or next available)

### Step 5: Test the Connections Feature

1. Go to **http://localhost:3002/connections**
2. You should see your notes in the sidebar
3. Select a note
4. Click **"Generate Embeddings"** button
5. Wait 5-10 seconds (processes all notes)
6. You should see: ✅ Generated embeddings for X notes!
7. Graph will appear showing semantic connections

---

## 📋 Complete Migration SQL (Updated)

Here's what will run (now with pgvector extension):

```sql
-- Enable pgvector extension FIRST
CREATE EXTENSION IF NOT EXISTS vector;

-- Add embedding column to notes table
ALTER TABLE public.notes 
ADD COLUMN IF NOT EXISTS embedding vector(768);

-- Add embedding column to sources table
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
```

---

## 🔍 Troubleshooting

### Still Getting "type vector does not exist"?

**Try this**:
```sql
-- Check if extension exists
SELECT * FROM pg_available_extensions WHERE name = 'vector';

-- If available but not installed:
CREATE EXTENSION vector;

-- If not available, contact Supabase support
-- (pgvector should be available on all plans)
```

### Still Getting 404 on API routes?

1. **Clear Next.js cache**:
```bash
cd cortex
rm -rf .next
npm run dev
```

2. **Check API route exists**:
```bash
ls -la app/api/connections/analyze/route.ts
# Should show the file
```

3. **Test API directly**:
```bash
curl -X POST http://localhost:3002/api/connections/analyze \
  -H "Content-Type: application/json" \
  -d '{"noteId": "test", "threshold": 0.3}'
```

### "Note not found" after fixing database?

**This is normal if**:
- You don't have any notes yet
- The selected note doesn't exist
- You're not logged in

**Solution**: 
1. Make sure you're logged in
2. Go to Dashboard and create 2-3 notes
3. Return to Connections page
4. Select a note from sidebar
5. Generate embeddings

---

## 🎯 What Each Part Does

### pgvector Extension
- Enables vector data type in PostgreSQL
- Required for storing 768-dimensional embeddings
- Provides fast similarity search operators

### embedding Column
- Stores AI-generated semantic embeddings
- Type: `vector(768)` (768 dimensions from Gemini)
- Allows mathematical similarity comparisons

### IVFFlat Index
- Speeds up similarity searches
- Uses approximate nearest neighbor algorithm
- Essential for performance with many notes

### find_similar_notes Function
- Helper function for similarity queries
- Returns top N most similar notes
- Filters by user_id and threshold

---

## ✅ Success Checklist

Before using Connections:
- [ ] pgvector extension enabled in Supabase
- [ ] Database migration ran successfully
- [ ] `embedding` column exists in `notes` table
- [ ] Dev server restarted
- [ ] Logged in to application
- [ ] At least 2-3 notes created
- [ ] Gemini API key in `.env.local`

After setup:
- [ ] Can access /connections page
- [ ] Can see notes list in sidebar
- [ ] Can select a note
- [ ] "Generate Embeddings" button works
- [ ] No console errors
- [ ] Graph appears after generation
- [ ] Can click nodes to navigate

---

## 📊 Expected Timeline

| Step | Time Required |
|------|---------------|
| Enable pgvector | 10 seconds |
| Run migration | 5 seconds |
| Restart server | 10 seconds |
| Generate embeddings (10 notes) | 5-10 seconds |
| View first graph | Instant |
| **Total** | **< 1 minute** |

---

## 🚨 Common Mistakes

### ❌ Don't Do This:
1. ❌ Running migration before enabling pgvector
2. ❌ Forgetting to restart dev server
3. ❌ Trying to use without logging in
4. ❌ Expecting graph without generating embeddings
5. ❌ Using on empty notes list

### ✅ Do This Instead:
1. ✅ Enable pgvector FIRST (via Extensions tab)
2. ✅ Then run migration
3. ✅ Restart server after migration
4. ✅ Log in before accessing /connections
5. ✅ Create notes, then generate embeddings
6. ✅ Select note, view graph

---

## 💡 Pro Tips

### Tip 1: Use Supabase Extensions Tab
The Extensions tab in Supabase is the easiest way to enable pgvector - just toggle it on!

### Tip 2: Test with Rich Content
For better connections, write notes with:
- Multiple paragraphs
- Detailed explanations
- Related concepts
- Varied vocabulary

### Tip 3: Initial Embedding Generation
Run "Generate Embeddings" once after creating several notes, then new notes will auto-generate (future feature).

### Tip 4: Connection Threshold
Current threshold: 30% similarity. Lower = more connections shown, Higher = only strongest connections.

---

## 🎉 You're Almost There!

The fixes are in place. Now just:

1. **Enable pgvector** in Supabase Dashboard → Database → Extensions
2. **Run migration** from `database-embeddings-setup.sql`
3. **Restart dev server** (Ctrl+C, then `npm run dev`)
4. **Visit /connections** and click "Generate Embeddings"

That's it! Your semantic knowledge graph will be ready! 🧠✨

---

## 📝 Quick Command Summary

```bash
# Restart server
cd /Users/anantmishra/Documents/Github/cortex
npm run dev

# Clear cache if needed
rm -rf .next && npm run dev

# Check API routes exist
ls app/api/connections/analyze/route.ts
ls app/api/embeddings/generate/route.ts

# Current server
http://localhost:3002
```

---

**Current Status**: 
- ✅ Migration file updated with pgvector extension
- ✅ API routes configured with proper exports
- ✅ Error handling in place
- ⚠️ **Action needed**: Enable pgvector in Supabase, then run migration!
