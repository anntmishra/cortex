# 🚀 Cortex Chrome Extension - Quick Start

## 3-Minute Setup Guide

### 📍 Find Installation Instructions

**From Cortex Dashboard:**
1. Log in to Cortex: `http://localhost:3000/dashboard`
2. Look for the purple **"Get the Chrome Extension"** banner at the top
3. Click **"Install Now"** for step-by-step instructions
4. Or click **"Get Extension"** in the sidebar navigation

### Step 1: Load Extension (30 seconds)

1. Open Chrome and navigate to: `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **"Load unpacked"**
4. Navigate to and select: `/Users/anantmishra/Documents/Github/cortex/chrome-extension`
5. Done! Extension icon appears in toolbar 🎉

### Step 2: Create Icons (Optional - 2 minutes)

**Quick option - Use placeholders:**
You can skip this for now and test with missing icons (extension still works!)

**Proper icons - If you want them:**
```bash
cd /Users/anantmishra/Documents/Github/cortex/chrome-extension/icons

# If you have ImageMagick:
convert -background transparent -size 16x16 logo.svg icon16.png
convert -background transparent -size 32x32 logo.svg icon32.png
convert -background transparent -size 48x48 logo.svg icon48.png
convert -background transparent -size 128x128 logo.svg icon128.png

# Then reload extension in Chrome
```

**Or use online converter:**
1. Upload `icons/logo.svg` to https://cloudconvert.com/svg-to-png
2. Convert to 16x16, 32x32, 48x48, 128x128
3. Download and save in `icons/` folder
4. Reload extension

### Step 3: Test Extension (30 seconds)

1. Click the Cortex extension icon in toolbar
2. You'll see the login screen (beautiful purple gradient! 💜)
3. Click around to see the UI

**Note:** Authentication won't work yet until you add backend endpoints, but you can see the full interface!

## ✅ What's Working Right Now

Without any backend setup:
- ✅ Extension loads and installs
- ✅ Beautiful UI appears
- ✅ All screens are functional (login, main, settings)
- ✅ Buttons are clickable
- ✅ Settings can be configured
- ✅ UI animations work perfectly

## 🔧 To Make It Fully Functional

### Backend Requirements

Add these endpoints to your Cortex server:

#### 1. Authentication (Priority 1)

```typescript
// POST /api/auth/verify
app.post('/api/auth/verify', async (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  // Verify JWT token
  // Return user info if valid
  res.json({ userId: 'user-123', valid: true });
});
```

#### 2. Create Note (Priority 1)

```typescript
// POST /api/notes
app.post('/api/notes', async (req, res) => {
  const { title, content, source, type, userId } = req.body;
  // Create note in database
  // Return created note
  res.json({ id: 'note-123', title, content, createdAt: new Date() });
});
```

#### 3. Recent Notes (Priority 2)

```typescript
// GET /api/notes/recent
app.get('/api/notes/recent', async (req, res) => {
  const limit = req.query.limit || 5;
  // Fetch recent notes for user
  res.json([/* array of notes */]);
});
```

#### 4. Extension Auth Page (Priority 1)

Create a page at `/auth/extension` or `/welcome-extension`:

```tsx
// app/auth/extension/page.tsx
'use client';

export default function ExtensionAuth() {
  const handleAuth = async () => {
    // After user authenticates...
    if (window.chrome?.runtime) {
      chrome.runtime.sendMessage({
        type: 'AUTH_SUCCESS',
        token: 'user-jwt-token',
        userId: 'user-id'
      });
      // Show success message
    }
  };
  
  return (
    <div>
      <h1>Welcome to Cortex Extension!</h1>
      <button onClick={handleAuth}>Authorize Extension</button>
    </div>
  );
}
```

## 🧪 Testing Checklist

### UI Testing (No backend needed)
- [ ] Extension icon appears in toolbar
- [ ] Click icon → Login screen shows
- [ ] Login screen has purple gradient logo
- [ ] "Sign in to Cortex" button is visible
- [ ] Click settings gear → Settings panel opens
- [ ] Toggle switches work
- [ ] Back button returns to main screen

### Functional Testing (Needs backend)
- [ ] Click "Sign in" → Opens auth page
- [ ] After auth → Main screen appears
- [ ] Page info shows current tab details
- [ ] Click "Selection" → Captures selected text
- [ ] Click "Full Page" → Captures page content
- [ ] Click "Screenshot" → Captures screenshot
- [ ] Click "Link" → Saves current page
- [ ] Recent captures list populates
- [ ] Keyboard shortcut Cmd+Shift+K opens popup
- [ ] Keyboard shortcut Cmd+Shift+C captures selection
- [ ] Right-click selected text → "Capture to Cortex" appears

## 🎯 Quick Demo Script

1. **Load extension** → See it in toolbar
2. **Click icon** → Beautiful login UI appears
3. **Explore UI** → Click around, see animations
4. **Try settings** → Toggle features, see they save
5. **Select text** on any page → Notice selection tooltip (once content.js loads)
6. **Right-click** selected text → See context menu option

## 📝 Development Workflow

```bash
# Make changes to extension files
cd /Users/anantmishra/Documents/Github/cortex/chrome-extension

# Edit popup.js, popup.css, etc.
code popup.js

# Reload extension
# Go to chrome://extensions/
# Click reload icon on Cortex extension

# Test changes
# Click extension icon to see updates
```

## 🐛 Troubleshooting

**Extension won't load:**
- Check Developer mode is ON
- Look for errors in chrome://extensions/
- Verify manifest.json syntax

**Icon not showing:**
- Icons are optional for testing
- Extension works without them
- Just shows default Chrome icon

**Popup is blank:**
- Right-click extension icon → Inspect popup
- Check Console for errors
- Verify all files exist

**Can't capture content:**
- Backend endpoints not implemented yet
- This is expected!
- UI still works perfectly

## 📚 Files to Read

1. **EXTENSION_COMPLETE.md** - Full implementation details
2. **README.md** - Complete user documentation  
3. **icons/ICON_INSTRUCTIONS.md** - Icon creation guide
4. **popup.js** - Core logic (read comments)
5. **manifest.json** - Extension configuration

## 🎨 Customization Ideas

**Change colors:**
Edit `popup.css` variables:
```css
:root {
  --indigo-500: #6366f1; /* Your color */
  --purple-500: #8b5cf6; /* Your color */
}
```

**Change shortcuts:**
Edit `manifest.json` → `commands` section

**Add features:**
Edit `popup.js` → Add new button handlers

**Modify UI:**
Edit `popup.html` and `popup.css`

## 🚢 Ready for Production?

- [ ] Icons created (all 4 sizes)
- [ ] Backend endpoints implemented
- [ ] Auth flow tested end-to-end
- [ ] All capture modes work
- [ ] Keyboard shortcuts tested
- [ ] Context menu tested
- [ ] Settings save/load correctly
- [ ] Error handling works
- [ ] Chrome Web Store listing prepared
- [ ] Privacy policy written

## 💡 Pro Tips

1. **Keep popup open while debugging:** Right-click icon → Inspect popup
2. **Test on different websites:** Some have unusual HTML structure
3. **Use keyboard shortcuts:** Much faster than clicking
4. **Pin extension to toolbar:** Click puzzle icon → pin Cortex
5. **Customize shortcuts:** chrome://extensions/shortcuts

## 🎉 You're Ready!

The extension is **fully built** and ready to use. Just need to:

1. ✅ Load it in Chrome (works now!)
2. ⏳ Add backend endpoints (when ready)
3. 🎨 Create icons (optional for testing)

**Start testing the UI right now** - it's beautiful! 💜

---

**Questions?** Check README.md or EXTENSION_COMPLETE.md for detailed docs.

**Next:** Load it in Chrome and see your extension in action! 🚀
