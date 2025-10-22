// Cortex Chrome Extension - Background Service Worker
// Handles extension lifecycle, commands, and background tasks

console.log('Cortex background service worker loaded');

// Listen for extension installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Cortex extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // First time install - open welcome page
    chrome.tabs.create({
      url: 'http://localhost:3000/welcome-extension'
    });
  } else if (details.reason === 'update') {
    console.log('Extension updated to version:', chrome.runtime.getManifest().version);
  }
});

// Listen for keyboard commands
chrome.commands.onCommand.addListener(async (command) => {
  console.log('Command received:', command);
  
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  if (command === '_execute_action') {
    // Open extension popup (handled by manifest)
    return;
  }
  
  if (command === 'quick_capture') {
    // Quick capture selected text
    try {
      const [result] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => window.getSelection().toString()
      });
      
      const selectedText = result.result;
      
      if (selectedText && selectedText.trim().length > 0) {
        // Send to popup or handle directly
        chrome.runtime.sendMessage({
          type: 'QUICK_CAPTURE',
          text: selectedText,
          source: tab.url,
          title: tab.title
        });
        
        // Show notification
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon128.png',
          title: 'Cortex',
          message: 'Selection captured!'
        });
      } else {
        chrome.notifications.create({
          type: 'basic',
          iconUrl: 'icons/icon128.png',
          title: 'Cortex',
          message: 'No text selected'
        });
      }
    } catch (error) {
      console.error('Quick capture failed:', error);
    }
  }
});

// Listen for messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Message received:', message.type);
  
  if (message.type === 'CORTEX_AUTH_SUCCESS') {
    // User authenticated - store credentials
    chrome.storage.local.set({
      authToken: message.token,
      userId: message.userId,
      userEmail: message.userEmail,
      userName: message.userName
    }, () => {
      console.log('Auth credentials stored in background');
      
      // Update badge to show authenticated
      chrome.action.setBadgeText({ text: '' });
      chrome.action.setBadgeBackgroundColor({ color: '#6366f1' });
      
      // Show success notification
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.svg',
        title: 'Cortex Extension',
        message: 'Successfully signed in!',
        priority: 2
      });
      
      sendResponse({ success: true });
    });
    return true; // Keep message channel open
  }
  
  if (message.type === 'AUTH_SUCCESS') {
    // Legacy support - convert to new format
    chrome.storage.local.set({
      authToken: message.token,
      userId: message.userId
    }, () => {
      console.log('Auth credentials stored');
      sendResponse({ success: true });
    });
    return true; // Keep message channel open
  }
  
  if (message.type === 'CAPTURE_CONTENT') {
    // Capture page content
    handleCapture(message.data, sender.tab)
      .then(result => sendResponse({ success: true, data: result }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }
  
  if (message.type === 'GET_TAB_INFO') {
    // Return current tab info
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      sendResponse({ tab: tabs[0] });
    });
    return true;
  }
});

// Handle content capture
async function handleCapture(data, tab) {
  const authResult = await chrome.storage.local.get(['authToken', 'userId']);
  
  if (!authResult.authToken) {
    throw new Error('Not authenticated');
  }
  
  const settings = await chrome.storage.local.get(['settings']);
  const serverUrl = settings.settings?.serverUrl || 'http://localhost:3000';
  
  // Create note via API
  const response = await fetch(`${serverUrl}/api/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authResult.authToken}`
    },
    body: JSON.stringify({
      title: data.title || tab.title,
      content: data.content,
      source: tab.url,
      type: data.type || 'capture',
      userId: authResult.userId,
      metadata: {
        capturedFrom: tab.url,
        capturedAt: new Date().toISOString(),
        favicon: tab.favIconUrl
      }
    })
  });
  
  if (!response.ok) {
    throw new Error('Failed to save capture');
  }
  
  return await response.json();
}

// Context menu for quick actions
chrome.runtime.onInstalled.addListener(() => {
  // Add context menu items
  chrome.contextMenus.create({
    id: 'cortex-capture-selection',
    title: 'Capture to Cortex',
    contexts: ['selection']
  });
  
  chrome.contextMenus.create({
    id: 'cortex-capture-link',
    title: 'Save Link to Cortex',
    contexts: ['link']
  });
  
  chrome.contextMenus.create({
    id: 'cortex-capture-image',
    title: 'Save Image to Cortex',
    contexts: ['image']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  console.log('Context menu clicked:', info.menuItemId);
  
  try {
    if (info.menuItemId === 'cortex-capture-selection') {
      await handleCapture({
        title: `Selection from ${tab.title}`,
        content: info.selectionText,
        type: 'selection'
      }, tab);
      
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Cortex',
        message: 'Selection captured!'
      });
    }
    
    if (info.menuItemId === 'cortex-capture-link') {
      await handleCapture({
        title: info.linkUrl,
        content: `Link: ${info.linkUrl}`,
        type: 'link'
      }, tab);
      
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Cortex',
        message: 'Link saved!'
      });
    }
    
    if (info.menuItemId === 'cortex-capture-image') {
      await handleCapture({
        title: `Image from ${tab.title}`,
        content: `Image URL: ${info.srcUrl}`,
        type: 'image',
        attachments: [{ type: 'image', url: info.srcUrl }]
      }, tab);
      
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon128.png',
        title: 'Cortex',
        message: 'Image saved!'
      });
    }
  } catch (error) {
    console.error('Context menu action failed:', error);
    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: 'Cortex Error',
      message: error.message
    });
  }
});

// Periodic sync (every 5 minutes)
chrome.alarms.create('sync-cortex', { periodInMinutes: 5 });

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'sync-cortex') {
    console.log('Background sync triggered');
    
    try {
      const authResult = await chrome.storage.local.get(['authToken']);
      if (!authResult.authToken) return;
      
      const settings = await chrome.storage.local.get(['settings']);
      const serverUrl = settings.settings?.serverUrl || 'http://localhost:3000';
      
      // Ping server to keep session alive
      await fetch(`${serverUrl}/api/ping`, {
        headers: {
          'Authorization': `Bearer ${authResult.authToken}`
        }
      });
      
      console.log('Sync successful');
    } catch (error) {
      console.error('Sync failed:', error);
    }
  }
});

// Badge management
async function updateBadge() {
  const authResult = await chrome.storage.local.get(['authToken']);
  
  if (authResult.authToken) {
    chrome.action.setBadgeText({ text: '' });
    chrome.action.setBadgeBackgroundColor({ color: '#6366f1' });
  } else {
    chrome.action.setBadgeText({ text: '!' });
    chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
  }
}

// Update badge on startup and auth changes
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && changes.authToken) {
    updateBadge();
  }
});

updateBadge();

// Listen for tab updates to inject content script if needed
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // Only inject on http/https pages
    if (tab.url.startsWith('http://') || tab.url.startsWith('https://')) {
      console.log('Page loaded:', tab.url);
    }
  }
});
