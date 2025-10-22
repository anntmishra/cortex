// Cortex Chrome Extension - Popup Script
// Handles all user interactions, API calls, and state management

const CORTEX_API = 'http://localhost:3000'; // Change to production URL
let currentTab = null;
let isAuthenticated = false;
let settings = {
  serverUrl: CORTEX_API,
  defaultFolder: '',
  autoTag: true,
  autoConnect: true,
  saveSource: true
};

// Initialize popup
document.addEventListener('DOMContentLoaded', async () => {
  console.log('Cortex extension loaded');
  
  // Load saved settings
  await loadSettings();
  
  // Get current tab info
  currentTab = await getCurrentTab();
  
  // Check authentication
  await checkAuth();
  
  // Setup event listeners
  setupEventListeners();
  
  // Load recent captures
  if (isAuthenticated) {
    await loadRecentCaptures();
  }
});

// === AUTHENTICATION ===

  async function checkAuth() {
    console.log('[Cortex] Starting auth check...');
    showScreen('loading');
    
    try {
      const result = await chrome.storage.local.get(['authToken', 'userId', 'userEmail', 'userName']);
      console.log('[Cortex] Storage result:', result);
      
      if (result.authToken && result.userId) {
        console.log('[Cortex] Credentials found, verifying token...');
        
        const response = await fetch(`${settings.serverUrl}/api/auth/verify`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ token: result.authToken })
        });
        
        console.log('[Cortex] Verify response status:', response.status);
        
        if (response.ok) {
          const data = await response.json();
          console.log('[Cortex] Verify response data:', data);
          
          if (data.valid) {
            isAuthenticated = true;
            // Store updated user info if provided
            if (data.userName) {
              await chrome.storage.local.set({ userName: data.userName });
            }
            updatePageInfo();
            showScreen('main');
            return;
          }
        }
      } else {
        console.log('[Cortex] No credentials found in storage');
      }
      
      isAuthenticated = false;
      showScreen('login');
    } catch (error) {
      console.error('[Cortex] Auth check failed:', error);
      isAuthenticated = false;
      showScreen('login');
    }
  }

async function handleLogin() {
  // Open Cortex website for authentication
  const authUrl = `${settings.serverUrl}/auth/extension`;
  
  // Open in new tab
  const authTab = await chrome.tabs.create({ url: authUrl });
  
  // Listen for auth success message from the auth page
  const messageListener = (message, sender, sendResponse) => {
    if (message.type === 'CORTEX_AUTH_SUCCESS') {
      console.log('Auth success received:', message);
      
      // Store credentials
      chrome.storage.local.set({
        authToken: message.token,
        userId: message.userId,
        userEmail: message.userEmail,
        userName: message.userName
      }, () => {
        console.log('Auth credentials stored');
        
        // Close auth tab
        if (authTab && authTab.id) {
          chrome.tabs.remove(authTab.id);
        }
        
        // Check auth again to update UI
        checkAuth();
        
        // Remove listener
        chrome.runtime.onMessage.removeListener(messageListener);
      });
      
      sendResponse({ success: true });
      return true;
    }
  };
  
  // Add listener
  chrome.runtime.onMessage.addListener(messageListener);
  
  // Close popup (it will reopen when extension icon is clicked again)
  window.close();
}

async function handleLogout() {
  await chrome.storage.local.remove(['authToken', 'userId']);
  isAuthenticated = false;
  showScreen('login');
  showToast('Signed out successfully');
}

// === TAB & PAGE INFO ===

async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

function updatePageInfo() {
  if (!currentTab) return;
  
  // Update page title
  document.getElementById('pageTitle').textContent = 
    currentTab.title.length > 30 
      ? currentTab.title.substring(0, 30) + '...' 
      : currentTab.title;
  
  // Update site info card
  const url = new URL(currentTab.url);
  document.getElementById('siteTitle').textContent = currentTab.title;
  document.getElementById('siteUrl').textContent = url.hostname;
  document.getElementById('siteUrl').href = currentTab.url;
  
  // Update favicon
  const favicon = currentTab.favIconUrl || 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>';
  document.getElementById('favicon').src = favicon;
}

// === CAPTURE FUNCTIONS ===

async function captureSelection() {
  showLoading(true);
  
  try {
    // Execute content script to get selection
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: currentTab.id },
      func: () => window.getSelection().toString()
    });
    
    const selectedText = result.result;
    
    if (!selectedText || selectedText.trim().length === 0) {
      showToast('No text selected', 'error');
      showLoading(false);
      return;
    }
    
    // Create note with selected text
    await createNote({
      title: `Selection from ${currentTab.title}`,
      content: selectedText,
      source: currentTab.url,
      type: 'selection'
    });
    
    showToast('Selection captured!');
  } catch (error) {
    console.error('Capture selection failed:', error);
    showToast('Failed to capture selection', 'error');
  }
  
  showLoading(false);
}

async function capturePage() {
  showLoading(true);
  
  try {
    // Execute content script to extract main content
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: currentTab.id },
      func: extractMainContent
    });
    
    const content = result.result;
    
    if (!content || content.text.length === 0) {
      showToast('No content found', 'error');
      showLoading(false);
      return;
    }
    
    // Create note with page content
    await createNote({
      title: content.title || currentTab.title,
      content: content.text,
      source: currentTab.url,
      type: 'article',
      metadata: {
        author: content.author,
        publishedDate: content.date,
        siteName: content.siteName
      }
    });
    
    showToast('Page captured!');
  } catch (error) {
    console.error('Capture page failed:', error);
    showToast('Failed to capture page', 'error');
  }
  
  showLoading(false);
}

async function captureScreenshot() {
  showLoading(true);
  
  try {
    // Capture visible tab
    const dataUrl = await chrome.tabs.captureVisibleTab(null, {
      format: 'png',
      quality: 95
    });
    
    // Create note with screenshot
    await createNote({
      title: `Screenshot: ${currentTab.title}`,
      content: `Screenshot captured from ${currentTab.url}`,
      source: currentTab.url,
      type: 'screenshot',
      attachments: [{ type: 'image', data: dataUrl }]
    });
    
    showToast('Screenshot captured!');
  } catch (error) {
    console.error('Capture screenshot failed:', error);
    showToast('Failed to capture screenshot', 'error');
  }
  
  showLoading(false);
}

async function captureLink() {
  showLoading(true);
  
  try {
    // Create note with link reference
    await createNote({
      title: currentTab.title,
      content: `Reference link: ${currentTab.url}`,
      source: currentTab.url,
      type: 'link'
    });
    
    showToast('Link saved!');
  } catch (error) {
    console.error('Capture link failed:', error);
    showToast('Failed to save link', 'error');
  }
  
  showLoading(false);
}

// === AI FEATURES ===

async function summarizeContent() {
  showLoading(true);
  
  try {
    // Get page content
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: currentTab.id },
      func: extractMainContent
    });
    
    const content = result.result;
    
    // Send to API for summarization
    const response = await apiCall('/api/ai/summarize', {
      method: 'POST',
      body: JSON.stringify({ text: content.text })
    });
    
    const summary = await response.json();
    
    // Create note with summary
    await createNote({
      title: `Summary: ${currentTab.title}`,
      content: summary.summary,
      source: currentTab.url,
      type: 'summary',
      metadata: { originalLength: content.text.length }
    });
    
    showToast('Summary created!');
  } catch (error) {
    console.error('Summarize failed:', error);
    showToast('Failed to summarize', 'error');
  }
  
  showLoading(false);
}

async function extractKeyPoints() {
  showLoading(true);
  
  try {
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: currentTab.id },
      func: extractMainContent
    });
    
    const content = result.result;
    
    // Send to API for key point extraction
    const response = await apiCall('/api/ai/key-points', {
      method: 'POST',
      body: JSON.stringify({ text: content.text })
    });
    
    const data = await response.json();
    
    // Format key points as markdown list
    const keyPointsText = data.keyPoints.map(point => `- ${point}`).join('\n');
    
    await createNote({
      title: `Key Points: ${currentTab.title}`,
      content: keyPointsText,
      source: currentTab.url,
      type: 'key-points'
    });
    
    showToast('Key points extracted!');
  } catch (error) {
    console.error('Extract key points failed:', error);
    showToast('Failed to extract key points', 'error');
  }
  
  showLoading(false);
}

async function generateTags() {
  showLoading(true);
  
  try {
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: currentTab.id },
      func: extractMainContent
    });
    
    const content = result.result;
    
    // Send to API for tag generation
    const response = await apiCall('/api/ai/generate-tags', {
      method: 'POST',
      body: JSON.stringify({ 
        title: currentTab.title,
        text: content.text 
      })
    });
    
    const data = await response.json();
    
    showToast(`Generated tags: ${data.tags.join(', ')}`);
    
    // Store tags for next capture
    chrome.storage.local.set({ pendingTags: data.tags });
  } catch (error) {
    console.error('Generate tags failed:', error);
    showToast('Failed to generate tags', 'error');
  }
  
  showLoading(false);
}

// === CONTENT EXTRACTION ===

function extractMainContent() {
  // This function runs in the page context
  const result = {
    title: document.title,
    text: '',
    author: '',
    date: '',
    siteName: ''
  };
  
  // Try to find article content
  const article = document.querySelector('article') || 
                  document.querySelector('[role="main"]') ||
                  document.querySelector('main') ||
                  document.body;
  
  // Extract text content
  const walker = document.createTreeWalker(
    article,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: (node) => {
        // Skip script, style, and hidden elements
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        
        const tagName = parent.tagName.toLowerCase();
        if (['script', 'style', 'noscript', 'iframe'].includes(tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        
        const style = window.getComputedStyle(parent);
        if (style.display === 'none' || style.visibility === 'hidden') {
          return NodeFilter.FILTER_REJECT;
        }
        
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );
  
  const textNodes = [];
  let node;
  while (node = walker.nextNode()) {
    const text = node.textContent.trim();
    if (text.length > 0) {
      textNodes.push(text);
    }
  }
  
  result.text = textNodes.join('\n\n');
  
  // Try to extract metadata
  const metaTags = document.querySelectorAll('meta');
  metaTags.forEach(tag => {
    const property = tag.getAttribute('property') || tag.getAttribute('name');
    const content = tag.getAttribute('content');
    
    if (property === 'og:title' || property === 'twitter:title') {
      result.title = content;
    } else if (property === 'author' || property === 'article:author') {
      result.author = content;
    } else if (property === 'article:published_time') {
      result.date = content;
    } else if (property === 'og:site_name') {
      result.siteName = content;
    }
  });
  
  return result;
}

// === API HELPERS ===

async function createNote(noteData) {
  const authResult = await chrome.storage.local.get(['authToken', 'userId']);
  
  // Add settings-based enhancements
  if (settings.autoTag && settings.pendingTags) {
    noteData.tags = settings.pendingTags;
  }
  
  if (settings.defaultFolder) {
    noteData.folderId = settings.defaultFolder;
  }
  
  const response = await apiCall('/api/notes', {
    method: 'POST',
    body: JSON.stringify({
      ...noteData,
      userId: authResult.userId,
      createdAt: new Date().toISOString()
    })
  });
  
  if (!response.ok) {
    throw new Error('Failed to create note');
  }
  
  const note = await response.json();
  
  // Auto-connect similar notes if enabled
  if (settings.autoConnect) {
    await autoConnectNote(note.id);
  }
  
  // Refresh recent captures
  await loadRecentCaptures();
  
  return note;
}

async function autoConnectNote(noteId) {
  try {
    await apiCall(`/api/notes/${noteId}/auto-connect`, {
      method: 'POST'
    });
  } catch (error) {
    console.error('Auto-connect failed:', error);
  }
}

async function apiCall(endpoint, options = {}) {
  const authResult = await chrome.storage.local.get(['authToken']);
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };
  
  if (authResult.authToken) {
    headers['Authorization'] = `Bearer ${authResult.authToken}`;
  }
  
  return fetch(`${settings.serverUrl}${endpoint}`, {
    ...options,
    headers
  });
}

// === RECENT CAPTURES ===

async function loadRecentCaptures() {
  try {
    const response = await apiCall('/api/notes/recent?limit=5');
    const notes = await response.json();
    
    const recentList = document.getElementById('recentList');
    
    if (notes.length === 0) {
      recentList.innerHTML = '<div class="recent-empty">No recent captures yet</div>';
      return;
    }
    
    recentList.innerHTML = notes.map(note => `
      <div class="recent-item" data-note-id="${note.id}">
        <div class="recent-item-icon">${getIconForType(note.type)}</div>
        <div class="recent-item-content">
          <div class="recent-item-title">${escapeHtml(note.title)}</div>
          <div class="recent-item-time">${formatTimeAgo(note.createdAt)}</div>
        </div>
      </div>
    `).join('');
    
    // Add click handlers
    document.querySelectorAll('.recent-item').forEach(item => {
      item.addEventListener('click', () => {
        const noteId = item.dataset.noteId;
        openNote(noteId);
      });
    });
  } catch (error) {
    console.error('Load recent captures failed:', error);
  }
}

function getIconForType(type) {
  const icons = {
    'selection': '📝',
    'article': '📄',
    'screenshot': '📸',
    'link': '🔗',
    'summary': '📋',
    'key-points': '✅'
  };
  return icons[type] || '📄';
}

function formatTimeAgo(timestamp) {
  const seconds = Math.floor((Date.now() - new Date(timestamp)) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

// === SETTINGS ===

async function loadSettings() {
  const result = await chrome.storage.local.get(['settings']);
  if (result.settings) {
    settings = { ...settings, ...result.settings };
  }
  
  // Update settings UI
  if (document.getElementById('serverUrl')) {
    document.getElementById('serverUrl').value = settings.serverUrl;
    document.getElementById('autoTag').checked = settings.autoTag;
    document.getElementById('autoConnect').checked = settings.autoConnect;
    document.getElementById('saveSource').checked = settings.saveSource;
  }
}

async function saveSettings() {
  settings = {
    serverUrl: document.getElementById('serverUrl').value,
    defaultFolder: document.getElementById('defaultFolder').value,
    autoTag: document.getElementById('autoTag').checked,
    autoConnect: document.getElementById('autoConnect').checked,
    saveSource: document.getElementById('saveSource').checked
  };
  
  await chrome.storage.local.set({ settings });
  showToast('Settings saved!');
}

// === UI HELPERS ===

function showScreen(screen) {
  document.getElementById('loadingScreen').classList.add('hidden');
  document.getElementById('loginScreen').classList.add('hidden');
  document.getElementById('mainScreen').classList.add('hidden');
  document.getElementById('settingsPanel').classList.add('hidden');
  
  switch(screen) {
    case 'loading':
      document.getElementById('loadingScreen').classList.remove('hidden');
      break;
    case 'login':
      document.getElementById('loginScreen').classList.remove('hidden');
      break;
    case 'main':
      document.getElementById('mainScreen').classList.remove('hidden');
      break;
    case 'settings':
      document.getElementById('settingsPanel').classList.remove('hidden');
      break;
  }
}

function showLoading(show) {
  document.body.classList.toggle('loading', show);
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');
  const toastIcon = toast.querySelector('.toast-icon');
  
  toastMessage.textContent = message;
  
  if (type === 'error') {
    toast.style.borderColor = 'var(--error)';
    toastIcon.style.color = 'var(--error)';
  } else {
    toast.style.borderColor = 'var(--success)';
    toastIcon.style.color = 'var(--success)';
  }
  
  toast.classList.remove('hidden');
  
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

function openNote(noteId) {
  chrome.tabs.create({
    url: `${settings.serverUrl}/dashboard?note=${noteId}`
  });
}

function openDashboard() {
  chrome.tabs.create({
    url: `${settings.serverUrl}/dashboard`
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// === EVENT LISTENERS ===

function setupEventListeners() {
  // Login
  document.getElementById('loginButton')?.addEventListener('click', handleLogin);
  
  // Capture options
  document.getElementById('captureSelection')?.addEventListener('click', captureSelection);
  document.getElementById('capturePage')?.addEventListener('click', capturePage);
  document.getElementById('captureScreenshot')?.addEventListener('click', captureScreenshot);
  document.getElementById('captureLink')?.addEventListener('click', captureLink);
  
  // AI features
  document.getElementById('summarize')?.addEventListener('click', summarizeContent);
  document.getElementById('extractKeyPoints')?.addEventListener('click', extractKeyPoints);
  document.getElementById('generateTags')?.addEventListener('click', generateTags);
  
  // Scan button
  document.getElementById('scanButton')?.addEventListener('click', capturePage);
  
  // Footer actions
  document.getElementById('openDashboard')?.addEventListener('click', openDashboard);
  document.getElementById('syncButton')?.addEventListener('click', loadRecentCaptures);
  
  // Settings
  document.getElementById('settingsButton')?.addEventListener('click', () => showScreen('settings'));
  document.getElementById('backButton')?.addEventListener('click', () => showScreen('main'));
  document.getElementById('logoutButton')?.addEventListener('click', handleLogout);
  
  // Save settings on change
  ['serverUrl', 'defaultFolder', 'autoTag', 'autoConnect', 'saveSource'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', saveSettings);
  });
}

// === KEYBOARD SHORTCUTS ===

// Listen for keyboard commands
chrome.commands.onCommand.addListener((command) => {
  if (command === 'quick_capture') {
    captureSelection();
  }
});
