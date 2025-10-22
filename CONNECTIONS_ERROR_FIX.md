# 🔧 Connections Error Fix

## ❌ Error Fixed

**Error**: `TypeError: Cannot read properties of undefined (reading 'id')`
**Location**: `components/KnowledgeGraph.tsx:83`
**Cause**: API response was missing `data.note` object

---

## ✅ What Was Fixed

### 1. Updated API Routes to Use @supabase/ssr
Both API routes were using the old `@supabase/auth-helpers-nextjs` package:
- `/app/api/connections/analyze/route.ts` ✅ Fixed
- `/app/api/embeddings/generate/route.ts` ✅ Fixed

**Before**:
```typescript
import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
const supabase = createRouteHandlerClient({ cookies });
```

**After**:
```typescript
import { createServerClient } from '@supabase/ssr';
const cookieStore = await cookies();
const supabase = createServerClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  { cookies: { /* ... */ } }
);
```

### 2. Added Error Handling in KnowledgeGraph Component
- Added `error` state to track failures
- Added response validation before accessing `data.note.id`
- Added error display UI with retry button
- Added proper error messages

### 3. Improved Error Messages
- Clear error states for API failures
- Validation for missing data
- User-friendly error display

---

## 🚀 How to Test Now

### Step 1: Ensure Database is Set Up
Run this in Supabase SQL Editor if you haven't already:
```sql
-- Copy entire contents from: database-embeddings-setup.sql
```

This adds:
- `embedding` column to `notes` table
- `embedding` column to `sources` table  
- Vector indexes for fast searches
- Helper function `find_similar_notes()`

### Step 2: Log In & Create Notes
1. Go to http://localhost:3002/login
2. Log in with your account
3. Go to Dashboard
4. Create at least 2-3 notes with some content

### Step 3: Test Connections Page
1. Click "Connections" button in dashboard
2. You should see your notes listed in the sidebar
3. Select a note from the list
4. Click "Generate Embeddings" button
5. Wait for processing (~500ms per note)
6. Graph should appear showing connections

---

## 🐛 Debugging Steps

### If you still see "Cannot read properties of undefined"

1. **Check Browser Console** for detailed error:
   ```javascript
   // Look for:
   // - "Invalid API response"
   // - "API error: 401" (authentication)
   // - "API error: 404" (note not found)
   ```

2. **Check if you have notes**:
   - Open Supabase dashboard
   - Navigate to Table Editor → `notes`
   - Verify you have notes with your `user_id`

3. **Check authentication**:
   ```javascript
   // In browser console:
   const supabase = // your supabase client
   const { data } = await supabase.auth.getUser();
   console.log(data.user);
   ```

4. **Test API endpoint directly**:
   ```bash
   # Replace NOTE_ID with actual note ID from your database
   curl -X POST http://localhost:3002/api/connections/analyze \
     -H "Content-Type: application/json" \
     -d '{"noteId": "YOUR_NOTE_ID", "threshold": 0.3}'
   ```

### If embedding generation fails

1. **Check Gemini API Key**:
   ```bash
   # In cortex folder
   grep GEMINI_API_KEY .env.local
   ```
   Should show: `GEMINI_API_KEY=AIzaSyD_E-ryR3j9N5WxeK9t3WLwGkjSPAa7ZFQ`

2. **Test Gemini API**:
   ```bash
   # From terminal
   cd cortex
   node -e "
   const { GoogleGenerativeAI } = require('@google/generative-ai');
   const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
   const model = genAI.getGenerativeModel({ model: 'embedding-001' });
   model.embedContent('test').then(r => console.log('✅ API works!'));
   "
   ```

3. **Check network tab** for API request/response

---

## 📋 Error Handling Now Available

The app now shows user-friendly errors for:

1. **Authentication Errors** (401)
   - "Unauthorized - Please log in again"
   
2. **Note Not Found** (404)
   - "Note not found - It may have been deleted"

3. **API Failures** (500)
   - "Failed to analyze connections"
   - Retry button available

4. **Invalid Response**
   - "Invalid response from connections API"
   - Detailed error in console

5. **Network Errors**
   - "Failed to load connections"
   - Retry button available

---

## 🔍 What to Look For

### In Browser Console
```javascript
// Good response:
{
  note: { id: "xxx", title: "My Note" },
  connections: [...],
  sources: [...],
  tags: [...]
}

// Bad response (this caused the error):
{
  error: "Note not found"
}
// or
{
  connections: [...] // Missing 'note' property
}
```

### In Network Tab
- Status: 200 OK ✅
- Status: 401 Unauthorized ❌ (need to log in)
- Status: 404 Not Found ❌ (note doesn't exist)
- Status: 500 Server Error ❌ (check API logs)

---

## ✅ Validation Checklist

Before using Connections page:
- [ ] Database migration ran successfully
- [ ] Logged in with valid account
- [ ] Have at least 2 notes created
- [ ] Notes have some content (not empty)
- [ ] `.env.local` has `GEMINI_API_KEY`
- [ ] Dev server running on port 3002

After fixes applied:
- [ ] No console errors on page load
- [ ] Can see notes list in sidebar
- [ ] Can select a note
- [ ] Can click "Generate Embeddings"
- [ ] See success message after generation
- [ ] Graph appears after generation

---

## 🚨 Common Issues & Solutions

### Issue: "All notes already have embeddings" but no graph shows
**Solution**: The note might not have connections above threshold (30%)
- Try lowering threshold in the code temporarily
- Or add more diverse content to your notes

### Issue: Graph is empty after generation
**Solution**: 
1. Check if embeddings were actually saved:
   ```sql
   SELECT id, title, embedding IS NOT NULL as has_embedding 
   FROM notes 
   WHERE user_id = 'YOUR_USER_ID';
   ```
2. If no embeddings, check API logs for errors

### Issue: "Port 3002 not found"
**Solution**: Check terminal for actual port
```bash
# Terminal output shows:
# ▲ Next.js X.X.X
# - Local:   http://localhost:XXXX
```

---

## 📊 Expected Behavior

### First Time Use
1. Navigate to /connections
2. See list of your notes
3. Select a note
4. See message: "Click Generate Embeddings to enable AI analysis"
5. Click button
6. Wait ~5-10 seconds (for ~10 notes)
7. See success: "✅ Generated embeddings for X notes!"
8. Graph appears automatically

### Subsequent Uses
1. Navigate to /connections
2. Select any note
3. Graph appears immediately (embeddings cached)
4. Click other notes to see their connections
5. Click connected nodes to navigate

---

## 🎯 Next Steps

1. **Test the fixed version**:
   - Dev server is running on port 3002
   - Go to /connections page
   - Check if error still appears

2. **If still broken**:
   - Share the exact error message from browser console
   - Share the API response from Network tab
   - Check if notes exist in database

3. **If working**:
   - Generate embeddings for all notes
   - Explore the knowledge graph
   - Try clicking on connected nodes

---

## 💡 Pro Tips

- **More content = better connections**: Write substantial notes
- **Use descriptive titles**: Helps with semantic matching
- **Add tags**: Creates categorical connections
- **Add sources**: Links reference materials
- **Update notes**: Re-generate embeddings to refresh

---

**Status**: ✅ Fixes applied, ready for testing!
