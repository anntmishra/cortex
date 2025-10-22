# 🚀 Semantic Connections - Quick Setup Guide

## ⚡ Quick Start (5 Minutes)

### Step 1: Database Setup (2 min)
1. Open your Supabase Dashboard
2. Go to SQL Editor
3. Copy and paste the contents of `database-embeddings-setup.sql`
4. Click "Run"
5. Wait for "Success" message

**Important**: This adds vector columns and indexes to your database.

### Step 2: Verify Environment (1 min)
Check that `.env.local` contains:
```bash
NEXT_PUBLIC_GEMINI_API_KEY=AIzaSyD_E-ryR3j9N5WxeK9t3WLwGkjSPAa7ZFQ
```

✅ Already added! You're good to go.

### Step 3: Test the Feature (2 min)
1. **Start your dev server** (if not running):
   ```bash
   cd cortex && npm run dev
   ```

2. **Navigate to Connections**:
   - Open http://localhost:3000/dashboard
   - Click "Connections" in the sidebar (has AI badge)
   - Or go directly to http://localhost:3000/connections

3. **Generate Embeddings**:
   - Click "Generate Embeddings" button (top-right)
   - Wait for processing (shows progress)
   - Success message appears when done

4. **Explore the Graph**:
   - Select a note from the left sidebar
   - Watch the graph appear!
   - Click nodes to see details
   - Pan/zoom to explore

---

## 🎯 What You'll See

### On First Visit
```
┌──────────────────────────────────────┐
│  Connections Page                   │
│  - Note list (left sidebar)         │
│  - "Generate Embeddings" button     │
│  - Empty graph area                 │
└──────────────────────────────────────┘
```

### After Generating Embeddings
```
┌──────────────────────────────────────┐
│  Interactive Knowledge Graph         │
│  - Center node (your note)          │
│  - Connected notes in circles       │
│  - Color-coded connections          │
│  - Sources and tags                 │
└──────────────────────────────────────┘
```

---

## 🧪 Test Scenario

### Create Test Notes
To see connections in action, create these test notes:

**Note 1: "Machine Learning Basics"**
```
Machine learning is a subset of artificial intelligence that 
enables systems to learn from data. Key concepts include 
supervised learning, unsupervised learning, and neural networks.
```

**Note 2: "Neural Networks Explained"**
```
Neural networks are computing systems inspired by biological 
neural networks. They consist of layers of interconnected nodes
that process information through weighted connections.
```

**Note 3: "Deep Learning Overview"**
```
Deep learning uses multiple layers of neural networks to learn 
hierarchical representations of data. Popular applications include
image recognition, natural language processing, and speech recognition.
```

### Expected Result
After generating embeddings:
- Note 1 ↔ Note 2: ~75-85% similarity
- Note 2 ↔ Note 3: ~80-90% similarity
- Note 1 ↔ Note 3: ~70-80% similarity

All three should be connected in the graph!

---

## 🎨 Visual Guide

### Connection Strength Colors
- 🟢 **Green** (>60%): Strong semantic match
- 🟡 **Yellow** (40-60%): Medium match
- 🟠 **Orange** (<40%): Weak but relevant

### Node Types
- 💙 **Indigo**: Your selected note (center)
- 🟢🟡🟠 **Color-coded**: Connected notes (by strength)
- 🔵 **Cyan**: Sources
- 🟣 **Purple**: Tags

---

## ✅ Verification Checklist

Before using:
- [ ] Database migration completed
- [ ] `.env.local` has Gemini API key
- [ ] Dev server is running
- [ ] You have at least 2 notes created
- [ ] Embeddings have been generated

---

## 🐛 Common Issues

### "No connections found"
**Fix**: Click "Generate Embeddings" first, then refresh.

### "Failed to generate embeddings"
**Fix**: Check your internet connection and API key.

### Graph is empty
**Fix**: Select a note from the sidebar first.

### Slow performance
**Fix**: Normal! Takes ~500ms per note to avoid rate limits.

---

## 📱 Navigation

### Sidebar Controls
- **Search box**: Filter notes by title
- **Note list**: Click to select and view graph
- **Info panel**: Shows usage tips

### Graph Controls
- **Pan**: Click and drag background
- **Zoom**: Mouse wheel or +/- buttons
- **Select**: Click any node
- **Refresh**: Top-right button

---

## 🎓 Quick Tips

1. **Write good titles** - Helps with semantic matching
2. **Add meaningful content** - More text = better connections
3. **Use tags** - Creates categorical links
4. **Explore actively** - Click nodes to discover links
5. **Generate regularly** - Keep connections up-to-date

---

## 🚀 You're Ready!

The Semantic Connections system is now fully set up and ready to use.

### Next Steps:
1. Create some notes (if you haven't)
2. Click "Generate Embeddings"
3. Explore your knowledge graph
4. Discover unexpected connections!

**Remember**: This finds *semantic* connections, not just keyword matches. It understands meaning and context! 🧠✨

---

## 📚 More Information

- Full Guide: `SEMANTIC_CONNECTIONS_GUIDE.md`
- API Reference: See guide above
- Troubleshooting: See "Common Issues" section

---

**Happy exploring! 🎉**
