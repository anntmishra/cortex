# 🐛 Context Chat Troubleshooting - Finding Zero Notes

## Problem
Context Chat returns: "I couldn't find any notes relevant to your query" even after clicking "Sync AI" button.

## Diagnostic Tool Added

### Embedding Debug Panel
**Location:** Fixed purple bug icon (🐛) in bottom-right corner of dashboard

**Features:**
- Real-time embedding statistics
- Progress visualization
- Sample notes with/without embeddings
- One-click refresh
- Clear recommendations

## Step-by-Step Diagnosis

### Step 1: Open Debug Panel
1. Go to your Dashboard
2. Look for purple **bug icon** in bottom-right corner
3. Click to open Embedding Debug Panel
4. Panel shows:
   - Total notes count
   - Notes with embeddings
   - Notes without embeddings
   - Completion percentage
   - Sample notes from each category

### Step 2: Interpret Results

#### Scenario A: All Notes Have Embeddings ✅
```
Total Notes: 10
With Embeddings: 10
Missing: 0
Progress: 100%
```

**Status:** Embeddings are fine. Issue is elsewhere.

**Next Steps:**
1. Check if notes have content (not just titles)
2. Try different search queries
3. Check similarity threshold (0.3 default)
4. Verify notes are in English (or matching language)

#### Scenario B: Some Notes Missing Embeddings ⚠️
```
Total Notes: 10
With Embeddings: 3
Missing: 7
Progress: 30%
```

**Status:** Partial sync. Sync wasn't completed.

**Solution:**
1. Click "Sync AI" button in Quick Actions
2. Wait for completion toast
3. Click refresh in Debug Panel
4. Verify all notes now have embeddings

#### Scenario C: No Notes Have Embeddings ❌
```
Total Notes: 10
With Embeddings: 0
Missing: 10
Progress: 0%
```

**Status:** Embeddings never generated. Critical issue.

**Solutions:**

**Option 1: Manual Sync**
```bash
1. Click "Sync AI" button
2. Watch browser console for errors
3. Check for API key issues
```

**Option 2: Check API Configuration**
```bash
# In .env.local
NEXT_PUBLIC_GEMINI_API_KEY=your_key_here
NEXT_PUBLIC_HUGGINGFACE_API_KEY=your_key_here
```

**Option 3: Test Single Note**
```bash
1. Create new test note
2. Add content: "This is a test note about AI and machine learning"
3. Save the note
4. Open Debug Panel
5. Click Refresh
6. Check if test note has embedding
```

### Step 3: Common Issues & Fixes

#### Issue 1: API Quota Exceeded
**Symptoms:**
- Console shows: "429 quota exceeded"
- Sync AI fails silently
- Debug panel shows 0% progress

**Solution:**
```bash
# Wait 24 hours for quota reset
# OR use different API key
# OR use HuggingFace fallback
```

#### Issue 2: Invalid API Key
**Symptoms:**
- Console shows: "401 unauthorized" or "invalid API key"
- Embeddings not generating
- API calls failing

**Solution:**
```bash
# 1. Verify .env.local has correct keys
NEXT_PUBLIC_GEMINI_API_KEY=AIza...
NEXT_PUBLIC_HUGGINGFACE_API_KEY=hf_...

# 2. Restart dev server
npm run dev

# 3. Hard refresh browser (Cmd/Ctrl + Shift + R)
```

#### Issue 3: Database Connection Issues
**Symptoms:**
- Debug panel shows error
- Can't fetch notes
- Supabase errors in console

**Solution:**
```bash
# Check Supabase connection
# Verify .env.local has correct Supabase URLs
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Test connection in browser console:
fetch('/api/debug/embeddings')
  .then(r => r.json())
  .then(console.log)
```

#### Issue 4: Embedding Dimension Mismatch
**Symptoms:**
- Some notes work, others don't
- Debug panel shows mixed results
- Similarity calculations fail

**Solution:**
```sql
-- Run in Supabase SQL Editor
-- Check embedding dimensions
SELECT 
  id, 
  title, 
  array_length(embedding, 1) as dimensions
FROM notes 
WHERE embedding IS NOT NULL
LIMIT 10;

-- Should show:
-- Gemini: 768 dimensions
-- HuggingFace: 384 dimensions

-- If mixed, regenerate all:
UPDATE notes SET embedding = NULL;
-- Then click "Sync AI"
```

#### Issue 5: Notes Without Content
**Symptoms:**
- Embeddings generated but Context Chat finds nothing
- Debug shows 100% but still 0 results
- Notes exist but seem invisible

**Check:**
```sql
-- Run in Supabase SQL Editor
SELECT 
  id, 
  title, 
  length(content) as content_length,
  array_length(embedding, 1) as embedding_dims
FROM notes 
WHERE user_id = '<your-user-id>'
LIMIT 10;
```

**Solution:**
- Notes need actual content (not just titles)
- Minimum ~20 words for meaningful embeddings
- Add more detailed content to notes

### Step 4: Verify Fix

After applying solutions:

1. **Open Debug Panel**
   - Should show 100% progress
   - All notes with embeddings
   - Green checkmark

2. **Test Context Chat**
   ```
   Query: "Summarize my notes"
   Expected: Should find and summarize notes
   ```

3. **Create Test Note**
   ```
   Title: "AI Test"
   Content: "This is a comprehensive note about artificial intelligence,
            machine learning, neural networks, and deep learning concepts."
   Save → Auto-embedding should generate
   ```

4. **Verify in Debug Panel**
   - Refresh panel
   - New note should appear in "With Embeddings" section
   - Should show 768 or 384 dimensions

## Debug API Endpoint

### Manual Testing
```bash
# Test in browser console or Postman
GET /api/debug/embeddings

# Response:
{
  "success": true,
  "stats": {
    "totalNotes": 15,
    "notesWithEmbeddings": 15,
    "notesWithoutEmbeddings": 0,
    "percentageComplete": 100
  },
  "samples": {
    "withEmbeddings": [...],
    "withoutEmbeddings": []
  },
  "recommendation": "All notes have embeddings! Context Chat should work now."
}
```

### Using cURL
```bash
# Replace with your auth token
curl -X GET http://localhost:3000/api/debug/embeddings \
  -H "Cookie: your-supabase-auth-token"
```

## Monitoring Console Logs

### What to Look For

**When Saving Note:**
```javascript
// Should see:
"Generating embeddings for note: <note-id>"
"Embedding generated successfully"

// OR (if error):
"Error generating embedding (non-blocking): <error>"
```

**When Clicking "Sync AI":**
```javascript
// Should see:
"Generating embeddings for X notes..."
"Processed: X, Failed: Y, Total: Z"

// OR (if all synced):
"All notes already have embeddings"
```

**When Using Context Chat:**
```javascript
// Should see:
"Context Chat - User message: <your-query>"
"Question embedding generated, length: 768"
"Found X notes to search"
"Found Y relevant notes"

// OR (if error):
"Error generating question embedding: <error>"
"Error fetching notes: <error>"
```

## Expected Behavior After Fix

### ✅ Normal Operation

1. **Creating Note:**
   - Type content → Save
   - Embedding generates in background (1-2 seconds)
   - No user action needed

2. **Using Context Chat:**
   - Ask question
   - Sees "Thinking..." animation
   - Gets response with note references
   - Shows similarity scores

3. **Debug Panel:**
   - Shows 100% progress
   - All notes with embeddings
   - Green success message

## Still Not Working?

### Advanced Debugging

1. **Check Browser Console** (F12 → Console)
   - Look for red errors
   - Note any 401, 429, or 500 errors
   - Copy error messages

2. **Check Network Tab** (F12 → Network)
   - Look for failed requests
   - Check `/api/chat/context` calls
   - Verify response codes

3. **Check Supabase Logs**
   - Go to Supabase dashboard
   - Logs & Reports section
   - Look for errors in last hour

4. **Manual Embedding Test**
   ```bash
   # Run in browser console
   fetch('/api/embeddings/generate', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ noteId: 'paste-note-id-here' })
   })
   .then(r => r.json())
   .then(console.log)
   .catch(console.error);
   ```

### Get Help

If still stuck, gather this info:

1. **Debug Panel Screenshot**
   - Stats showing counts
   - Samples section

2. **Console Errors**
   - Full error messages
   - Stack traces if any

3. **Environment**
   - Node version: `node --version`
   - Next.js version: Check `package.json`
   - Browser: Chrome/Firefox/Safari

4. **API Status**
   - Gemini API working?
   - HuggingFace API working?
   - Supabase connected?

## Quick Reference

| Symptom | Likely Cause | Fix |
|---------|-------------|-----|
| 0% progress, no embeddings | API key missing | Add keys to `.env.local` |
| Partial progress (e.g., 30%) | Sync interrupted | Click "Sync AI" again |
| 100% but still no results | Content too short | Add more detail to notes |
| Mixed dimensions | Multiple APIs used | Reset and regenerate all |
| API quota exceeded | Too many requests | Wait 24h or new key |
| 401 errors | Auth issues | Restart dev server |

---

**Debug Panel Location:** Bottom-right purple bug icon 🐛

**Need Help?** Check console logs first, then use Debug Panel to diagnose.
