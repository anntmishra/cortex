# Cortex Chrome Extension

Smart knowledge capture extension for Cortex - capture content from any website directly to your knowledge base.

## Features

### 📝 Multiple Capture Modes
- **Selection Capture**: Capture selected text with Cmd+Shift+C
- **Full Page Capture**: Extract main article content automatically
- **Screenshot Capture**: Save visual content
- **Link Capture**: Save webpage references

### 🤖 AI-Powered Features
- **Smart Summarization**: Auto-generate summaries of articles
- **Key Point Extraction**: Extract main takeaways
- **Auto-Tagging**: Generate relevant tags automatically
- **Smart Connections**: Automatically link related notes

### ⚡ Quick Actions
- **Context Menu**: Right-click to capture selections, links, and images
- **Keyboard Shortcuts**:
  - `Cmd+Shift+K` (Mac) / `Ctrl+Shift+K` (Windows): Open extension
  - `Cmd+Shift+C` (Mac) / `Ctrl+Shift+C` (Windows): Quick capture selection
- **Selection Tooltip**: Hover capture button appears when you select text

### 🎨 Beautiful UI
- Dark theme matching Cortex website
- Purple/indigo gradients and smooth animations
- Recent captures list
- Sync status and settings

## Installation

### Method 1: Install from Cortex Dashboard (Recommended)

1. Log in to your Cortex account at [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
2. Look for the **"Get the Chrome Extension"** banner at the top
3. Click **"Install Now"** or navigate to the **"Get Extension"** menu item in the sidebar
4. Follow the installation guide on the extension page
5. Sign in with your Cortex account when prompted

### Method 2: Manual Installation (Development)

1. **Download Extension Files**
   ```bash
   # Clone the repository
   git clone https://github.com/your-repo/cortex.git
   cd cortex/chrome-extension
   ```

2. **Load Extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `chrome-extension` folder
   - Extension icon should appear in your toolbar!

3. **Pin Extension** (Optional but recommended)
   - Click the puzzle icon in Chrome toolbar
   - Find "Cortex - Smart Knowledge Capture"
   - Click the pin icon to keep it visible

## Setup

### First Time Setup

1. **Sign In**
   - Click the Cortex extension icon
   - Click "Sign in to Cortex"
   - Authenticate with your Cortex account
   - Extension will automatically connect

2. **Configure Settings**
   - Click the settings icon (⚙️) in the extension
   - Set your Cortex server URL (default: `http://localhost:3000`)
   - Choose default folder for captures
   - Enable/disable features:
     - ✅ Auto-generate tags
     - ✅ Auto-connect similar notes
     - ✅ Always save source URL

## Usage

### Quick Capture

**Selection Capture:**
1. Select text on any webpage
2. Press `Cmd+Shift+C` or click the floating capture button
3. Text is saved to your Cortex!

**Full Page Capture:**
1. Open the extension popup
2. Click "Full Page" or the scan button
3. Main article content is extracted and saved

**Screenshot Capture:**
1. Open the extension popup
2. Click "Screenshot"
3. Visual capture is saved with page info

**Link Reference:**
1. Open the extension popup
2. Click "Link"
3. Current page is bookmarked in Cortex

### AI Features

**Summarize:**
- Click "Summarize" in the extension
- AI generates a concise summary of the page
- Summary is saved as a new note

**Extract Key Points:**
- Click "Key Points"
- AI extracts main takeaways
- Saved as bullet points

**Generate Tags:**
- Click "Auto Tags"
- AI suggests relevant tags
- Tags are applied to next capture

### Context Menu

Right-click on:
- **Selected text** → "Capture to Cortex"
- **Links** → "Save Link to Cortex"
- **Images** → "Save Image to Cortex"

### Recent Captures

- View your 5 most recent captures in the extension
- Click any item to open in Cortex dashboard
- Click "Sync" to refresh the list

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Cmd+Shift+K` (Mac)<br>`Ctrl+Shift+K` (Windows) | Open extension popup |
| `Cmd+Shift+C` (Mac)<br>`Ctrl+Shift+C` (Windows) | Quick capture selection |

**Customize Shortcuts:**
1. Go to `chrome://extensions/shortcuts`
2. Find "Cortex - Smart Knowledge Capture"
3. Click the edit icon
4. Set your preferred shortcuts

## Troubleshooting

### Extension Won't Load
- **Check Chrome version**: Requires Chrome 88 or later
- **Developer mode**: Make sure it's enabled
- **Manifest errors**: Check console for errors at `chrome://extensions`

### Can't Sign In
- **Server URL**: Verify correct URL in settings
- **Network**: Check internet connection
- **Cookies**: Enable third-party cookies for Cortex domain

### Captures Not Saving
- **Authentication**: Sign out and sign in again
- **Permissions**: Check if extension has necessary permissions
- **API errors**: Open extension console (right-click icon → Inspect popup)

### Content Not Extracting Properly
- **Page structure**: Some sites have unusual HTML structure
- **Selection**: Try capturing selected text instead of full page
- **JavaScript-heavy sites**: Extension may need page to fully load

### Keyboard Shortcuts Not Working
- **Check shortcuts**: Go to `chrome://extensions/shortcuts`
- **Conflicts**: Make sure no other extension uses same shortcuts
- **Page focus**: Make sure webpage has focus (not address bar)

## Development

### Project Structure

```
chrome-extension/
├── manifest.json          # Extension configuration
├── popup.html             # Extension popup UI
├── popup.css              # Popup styles
├── popup.js               # Popup logic
├── background.js          # Background service worker
├── content.js             # Content script (runs on pages)
├── content.css            # Injected styles
├── icons/                 # Extension icons
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md             # This file
```

### Testing

**Manual Testing:**
1. Load extension in Chrome
2. Test each capture mode
3. Verify API integration
4. Check UI responsiveness
5. Test keyboard shortcuts

**Console Logs:**
- Popup: Right-click extension icon → Inspect popup
- Background: Go to chrome://extensions → Service worker
- Content: Open DevTools on any page

### Building for Production

1. **Update manifest.json**
   - Set production API URL
   - Update version number
   - Add actual icon files

2. **Create icons**
   - 16x16px for toolbar
   - 32x32px for Windows
   - 48x48px for extension management
   - 128x128px for Chrome Web Store

3. **Test thoroughly**
   - All capture modes
   - Authentication flow
   - Keyboard shortcuts
   - Context menus
   - Error handling

4. **Package extension**
   ```bash
   zip -r cortex-extension.zip chrome-extension/
   ```

5. **Submit to Chrome Web Store** (Optional)
   - Create developer account
   - Upload .zip file
   - Fill out store listing
   - Submit for review

### API Integration

Extension connects to Cortex API at `http://localhost:3000` (development) or your production URL.

**Required Endpoints:**
- `POST /api/auth/verify` - Verify authentication token
- `POST /api/notes` - Create new note
- `GET /api/notes/recent` - Get recent notes
- `POST /api/ai/summarize` - Summarize content
- `POST /api/ai/key-points` - Extract key points
- `POST /api/ai/generate-tags` - Generate tags
- `POST /api/notes/:id/auto-connect` - Auto-connect notes

**Authentication:**
Uses Bearer token in Authorization header:
```javascript
headers: {
  'Authorization': `Bearer ${token}`
}
```

## Privacy & Permissions

### Required Permissions

- **activeTab**: Access current tab information
- **storage**: Store auth tokens and settings
- **tabs**: Query tabs for capture
- **scripting**: Extract content from pages
- **notifications**: Show capture notifications
- **contextMenus**: Add right-click menu items

### Data Handling

- ✅ All data stays on your Cortex server
- ✅ No third-party analytics or tracking
- ✅ Auth tokens stored locally in Chrome
- ✅ Content extracted only when you trigger capture
- ✅ No background data collection

## Support

### Getting Help

- 📖 **Documentation**: [cortex.app/docs/extension](http://localhost:3000/docs/extension)
- 💬 **Discord**: Join our community
- 🐛 **Bug Reports**: [GitHub Issues](https://github.com/your-repo/cortex/issues)
- ✉️ **Email**: support@cortex.app

### Common Questions

**Q: Does this work on all websites?**  
A: Works on most websites. Some sites with unusual structure may need manual selection capture.

**Q: Is my data private?**  
A: Yes! All data stays on your Cortex server. We don't send data to third parties.

**Q: Can I use this offline?**  
A: You need internet connection to save to Cortex, but you can capture locally and sync later.

**Q: Does this slow down my browser?**  
A: No. Extension only runs when you trigger it. Very lightweight background script.

## Changelog

### Version 1.0.0 (2024-01-XX)
- 🎉 Initial release
- ✅ Selection, page, screenshot, and link capture
- ✅ AI summarization and key point extraction
- ✅ Auto-tagging and auto-connection
- ✅ Keyboard shortcuts and context menu
- ✅ Beautiful dark theme UI
- ✅ Recent captures list
- ✅ Settings panel

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

## License

MIT License - see [LICENSE](../LICENSE) for details.

---

Made with 💜 by the Cortex team
