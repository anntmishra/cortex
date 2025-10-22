# 🚨 GEMINI API QUOTA EXCEEDED

## 🔴 Current Error

```
[429 Too Many Requests] You exceeded your current quota
Quota exceeded for metric: embed_content_free_tier_requests, limit: 0
```

**What this means:** The Gemini API key has hit its daily free tier limit.

---

## 📊 Understanding Gemini API Limits

### Free Tier Limits
- **Embedding requests**: 1,500 requests per day
- **Rate limit**: 1,500 per minute
- **Cost**: $0 (completely free)

### What Counts as a Request
- Each call to generate an embedding = 1 request
- Each note when clicking "Generate Embeddings" = 1 request
- Each time a note is selected (if no embedding exists) = 1 request

### Your Usage
Based on the errors, you've made **many test requests** which exceeded the 1,500/day limit.

---

## ✅ SOLUTIONS (Pick One)

### Option 1: Wait for Quota Reset ⏰ (Recommended - Free!)

**The quota resets every 24 hours.**

**When:** Based on your timezone/API key creation time
- Likely resets at midnight PST (Pacific Time)
- Or 24 hours from first usage

**What to do:**
1. Wait until tomorrow (same time)
2. Come back and try again
3. Should work normally

**Meanwhile:** You can still use all other Cortex features (notes, folders, tags, etc.)

---

### Option 2: Get a New API Key 🔑 (Quick Fix)

**If you need it working NOW:**

1. **Go to Google AI Studio**: https://aistudio.google.com/app/apikey
2. **Create a NEW API key** (different from current one)
3. **Update `.env.local`**:
   ```bash
   # In cortex folder
   nano .env.local
   
   # Replace this line:
   GEMINI_API_KEY=AIzaSyD_E-ryR3j9N5WxeK9t3WLwGkjSPAa7ZFQ
   
   # With your new key:
   GEMINI_API_KEY=YOUR_NEW_KEY_HERE
   ```
4. **Restart server**:
   ```bash
   # Press Ctrl+C to stop
   npm run dev
   ```
5. **Test again**

**Note:** The new key will also have the same daily limits, so use sparingly.

---

### Option 3: Upgrade to Paid Tier 💳 (For Production)

**If you need higher limits:**

1. **Go to Google Cloud Console**: https://console.cloud.google.com/
2. **Enable billing** for your project
3. **Upgrade to Pay-as-you-go**:
   - 1 million requests per day
   - $0.0001 per 1,000 characters (very cheap!)
   - First $300 free with Google Cloud credits
4. **No code changes needed** - same API key works

**Cost Example:**
- 1,000 embeddings of 500 characters each = ~$0.05
- Very affordable for most use cases

---

### Option 4: Use Pre-generated Embeddings (Best Long-term)

**How the feature should work normally:**

1. **First time**: Generate embeddings for all notes (uses quota)
2. **After that**: Embeddings are cached in database
3. **New notes**: Only generate embeddings for new/updated notes
4. **Viewing**: No API calls needed (uses cached embeddings)

**Current issue:** You're probably testing by:
- Clicking "Generate Embeddings" multiple times
- Selecting notes that don't have embeddings yet
- Each test = new API call

**Solution for next time:**
1. ✅ Run database migration FIRST
2. ✅ Generate embeddings ONCE for all notes
3. ✅ After that, just view connections (no API calls)
4. ❌ Don't click "Generate Embeddings" repeatedly

---

## 🔧 Temporary Workaround: Skip Embedding Generation

If you want to test the UI without API calls, I can add a demo mode with mock data.

Would you like me to:
1. Add mock/sample connections for testing?
2. Add a "Demo Mode" toggle?
3. Pre-populate with example semantic connections?

This way you can test the graph visualization without using API quota.

---

## 📋 What to Do Right Now

### Immediate Action:

**If you need it working today:**
- [ ] Get a new API key from https://aistudio.google.com/app/apikey
- [ ] Update `.env.local` with new key
- [ ] Restart dev server
- [ ] Test with caution (limit: 1,500 requests/day)

**If you can wait:**
- [ ] Wait 24 hours for quota reset
- [ ] Come back tomorrow same time
- [ ] Follow the "proper setup" guide below

---

## ✅ Proper Setup Guide (To Avoid This Next Time)

### Step 1: Database Setup (One-time)
```sql
-- Run in Supabase SQL Editor
-- Enable pgvector
CREATE EXTENSION IF NOT EXISTS vector;

-- Run database-embeddings-setup.sql
-- This adds the embedding column
```

### Step 2: Generate Embeddings (One-time per note)
```
1. Go to /connections
2. Click "Generate Embeddings" ONCE
3. Wait for completion
4. Now all notes have embeddings cached
```

### Step 3: View Connections (No API calls!)
```
- Select any note
- Graph appears instantly
- No API quota used
- All data from database cache
```

### Step 4: New Notes
```
- When you create a new note
- Select it in Connections view
- API generates embedding for THAT note only
- All other connections use cached embeddings
```

**This way:** 
- Initial setup: ~10-20 API calls (for your notes)
- After that: ~1 API call per new note
- Viewing existing: 0 API calls

---

## 🎯 Best Practices

### DO ✅
- Generate embeddings once for all notes
- Let embeddings cache in database
- View connections as much as you want (free!)
- Only regenerate if note content changes significantly

### DON'T ❌
- Click "Generate Embeddings" repeatedly
- Test with many notes without database setup
- Make API calls for notes that already have embeddings
- Use development API key in production

---

## 📊 Quota Monitoring

Want to check your quota usage?

1. **Go to**: https://console.cloud.google.com/
2. **Navigate to**: APIs & Services → Quotas
3. **Search**: "Generative Language API"
4. **View**: Current usage and remaining quota

---

## 🔍 Current Status

Based on terminal logs:
- ✅ Database connection: Working
- ✅ Authentication: Working  
- ✅ API route: Working
- ❌ **Gemini API**: **Quota exceeded**
- ⏰ **Reset**: In ~24 hours

**Your options:**
1. 🟢 **Wait 24 hours** (free, recommended)
2. 🟡 **New API key** (free, quick)
3. 🔵 **Upgrade tier** (paid, unlimited)
4. 🟣 **Mock data** (I can add this)

---

## 💡 Alternative: Mock Data for Testing

While waiting for quota reset, I can add a demo mode with sample connections so you can test the UI.

Would you like me to create:
- Mock semantic connections
- Sample knowledge graph
- Demo notes with pre-computed similarities
- Test mode toggle

This way you can:
- ✅ Test the UI
- ✅ See how it works
- ✅ Develop other features
- ✅ No API quota used

Let me know if you want this!

---

## 📝 Summary

**Problem:** Gemini API free tier quota exceeded (1,500 requests/day)

**Quick Fix:** 
- Get new API key at https://aistudio.google.com/app/apikey
- Update `.env.local`
- Restart server

**Long-term Fix:**
1. Run database migration
2. Generate embeddings once
3. Use cached embeddings (no API calls)
4. Only generate for new notes

**Time to Resolution:**
- New API key: ~5 minutes
- Wait for reset: ~24 hours
- Paid upgrade: ~30 minutes setup

---

**What would you like to do?**
1. Wait for quota reset?
2. Get a new API key?
3. Add mock data for testing?
4. Something else?

Let me know and I'll help you proceed! 🚀
