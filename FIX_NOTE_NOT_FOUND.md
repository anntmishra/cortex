# 🎯 FIX "NOTE NOT FOUND" ERROR - Quick Guide

## 🔴 Current Error
```
Note not found
components/KnowledgeGraph.tsx (79:15)
```

## 🎯 Root Cause
The database doesn't have the `embedding` column yet, so the API query fails when trying to access it.

---

## ✅ SOLUTION: 3 Simple Steps

### Step 1: Enable pgvector Extension (30 seconds)

1. **Go to Supabase**: https://supabase.com
2. **Open your project** (the one used in Cortex)
3. **Click "Database"** in the left sidebar
4. **Click "Extensions"** tab at the top
5. **Search for "vector"** in the search box
6. **Toggle the switch to ON** for `vector` extension
7. **Wait** for the green checkmark (takes 5-10 seconds)

**Visual Guide:**
```
Supabase Dashboard
└── Database (left sidebar)
    └── Extensions (top tab)
        └── Search: "vector"
            └── Toggle: OFF → ON ✅
```

---

### Step 2: Run Database Migration (1 minute)

**Where to find the SQL file:**
```
/Users/anantmishra/Documents/Github/cortex/database-embeddings-setup.sql
```

**What to do:**

1. **Still in Supabase**, click **"SQL Editor"** in left sidebar
2. Click **"+ New query"** button (top right)
3. **Copy ENTIRE contents** from `database-embeddings-setup.sql` (you have it open now!)
4. **Paste** into the SQL Editor
5. Click **"Run"** button (or press **Cmd+Enter**)

**Expected Output:**
```
Success. No rows returned
```

**The SQL will:**
- ✅ Create `embedding` column in `notes` table
- ✅ Create `embedding` column in `sources` table
- ✅ Add vector indexes for fast searches
- ✅ Create helper function `find_similar_notes()`

---

### Step 3: Restart Dev Server & Test (30 seconds)

**In your terminal:**

```bash
# Stop the current server (press Ctrl+C)

# Then restart:
cd /Users/anantmishra/Documents/Github/cortex
npm run dev
```

**Wait for:**
```
✓ Ready in 1200ms
- Local: http://localhost:3002
```

**Then test:**
1. Go to **http://localhost:3002/connections**
2. Select any note from the sidebar
3. You should now see a better error or a setup message
4. Click **"Generate Embeddings"** button
5. Wait ~5-10 seconds
6. Graph should appear! 🎉

---

## 🔍 Verify Each Step

### ✅ Verify Step 1 (pgvector enabled)

Run this in Supabase SQL Editor:
```sql
SELECT * FROM pg_extension WHERE extname = 'vector';
```

**Should return:**
```
extname | extversion
--------|------------
vector  | 0.5.1
```

**If empty:** Go back to Database → Extensions → Enable "vector"

---

### ✅ Verify Step 2 (embedding column added)

Run this in Supabase SQL Editor:
```sql
SELECT column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'notes' 
AND column_name = 'embedding';
```

**Should return:**
```
column_name | data_type
------------|----------
embedding   | USER-DEFINED
```

**If empty:** Re-run the migration SQL

---

### ✅ Verify Step 3 (server running)

Check terminal output:
```
✓ Ready in 1200ms
- Local: http://localhost:3002
```

**If errors:** Look at terminal for specific error message

---

## 🚨 Troubleshooting

### Issue: "extension vector does not exist"

**This means:** pgvector isn't available in your Supabase project

**Solution:** 
- Make sure you're on Supabase Free tier or higher (not local PostgreSQL)
- pgvector should be available by default
- Contact Supabase support if not available

### Issue: "permission denied to create extension"

**This means:** You're trying to run SQL as wrong user

**Solution:** 
- Use Supabase SQL Editor (it has proper permissions)
- Don't use psql or external tools

### Issue: Migration runs but still getting "Note not found"

**Check this:**
1. Are you logged in? (Check top-right corner)
2. Do you have any notes? (Go to Dashboard)
3. Did you restart the server? (Ctrl+C, then npm run dev)
4. Did you refresh the browser? (Cmd+R or F5)

### Issue: "Failed to parse cookie string"

**This means:** Authentication issue

**Solution:**
```bash
# Clear browser cookies for localhost
# Or use Incognito/Private window
# Then log in again
```

---

## 📊 What Happens After Setup

### Before (Current State):
```
User → /connections
  ↓
Select note
  ↓
API query fails ❌
  ↓
"Note not found" error
```

### After (Fixed):
```
User → /connections
  ↓
Select note
  ↓
API query succeeds ✅
  ↓
Check for embeddings
  ↓
If missing: Auto-generate
  ↓
Calculate connections
  ↓
Show graph 🎉
```

---

## 🎯 Quick Checklist

Complete these in order:

**Before starting:**
- [ ] Supabase dashboard open
- [ ] `database-embeddings-setup.sql` file ready
- [ ] Terminal ready

**Step 1: Enable pgvector**
- [ ] Go to Database → Extensions
- [ ] Search for "vector"
- [ ] Toggle ON
- [ ] See green checkmark

**Step 2: Run migration**
- [ ] Go to SQL Editor
- [ ] New query
- [ ] Paste SQL from file
- [ ] Click Run
- [ ] See "Success" message

**Step 3: Restart & test**
- [ ] Stop dev server (Ctrl+C)
- [ ] Run `npm run dev`
- [ ] Server starts on port 3002
- [ ] Go to /connections
- [ ] Error should be gone!

---

## 💡 Pro Tips

### Tip 1: Keep SQL Editor Open
After setup, keep the SQL Editor tab open. Useful for checking data later:
```sql
-- Check notes with embeddings
SELECT id, title, embedding IS NOT NULL as has_embedding 
FROM notes 
LIMIT 10;
```

### Tip 2: First Notes for Testing
Create 3-4 notes with diverse content:
- Note 1: About programming (Python, JavaScript, APIs)
- Note 2: About cooking (recipes, ingredients, techniques)
- Note 3: About travel (destinations, cultures, experiences)
- Note 4: About AI (machine learning, neural networks, GPT)

This gives better test results for semantic connections!

### Tip 3: Watch the Terminal
After restarting, watch for:
- ✅ Good: `✓ Compiled /api/connections/analyze in 204ms`
- ❌ Bad: `POST /api/connections/analyze 404`

### Tip 4: Browser DevTools
Open DevTools (F12) → Network tab → Filter "analyze" to see actual API response.

---

## 🎉 Expected Result

After completing all steps:

1. **Navigate** to http://localhost:3002/connections
2. **See** your notes list in sidebar
3. **Select** any note
4. **Click** "Generate Embeddings"
5. **Wait** ~5-10 seconds (progress shown)
6. **See** success message: "✅ Generated embeddings for X notes!"
7. **Graph appears** showing:
   - Center node (your selected note)
   - Connected notes (similar content)
   - Color-coded by strength
   - Sources and tags

**Click any connected note to navigate and see its connections!**

---

## 📝 Quick Commands

```bash
# Restart server
cd /Users/anantmishra/Documents/Github/cortex
npm run dev

# Check if API route exists
ls -la app/api/connections/analyze/route.ts

# Current server URL
http://localhost:3002

# Connections page
http://localhost:3002/connections
```

---

## 🚀 Ready to Fix It?

You have the `database-embeddings-setup.sql` file open already!

**Just:**
1. 🔵 **Enable pgvector** in Supabase (Database → Extensions)
2. 📋 **Copy the SQL** from your open file
3. ▶️ **Run it** in Supabase SQL Editor
4. 🔄 **Restart** your dev server
5. ✨ **Done!**

The error will transform into a working semantic knowledge graph! 🧠✨

---

**Time required:** ~2 minutes
**Difficulty:** Easy (just copy-paste!)
**Result:** Fully functional AI-powered connections 🎉
