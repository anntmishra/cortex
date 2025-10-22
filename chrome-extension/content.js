// Cortex Chrome Extension - Content Script
// Runs in the context of web pages to enable content capture

console.log('Cortex content script loaded on:', window.location.href);

// Listen for auth messages from Cortex website
window.addEventListener('message', (event) => {
  // Only accept messages from same origin or localhost
  if (event.origin !== window.location.origin && 
      !event.origin.includes('localhost') && 
      !event.origin.includes('127.0.0.1')) {
    return;
  }
  
  if (event.data && event.data.type === 'CORTEX_AUTH_SUCCESS') {
    console.log('Auth message received from page:', event.data);
    
    // Forward to background script
    chrome.runtime.sendMessage({
      type: 'CORTEX_AUTH_SUCCESS',
      token: event.data.token,
      userId: event.data.userId,
      userEmail: event.data.userEmail,
      userName: event.data.userName
    }).then(response => {
      console.log('Auth forwarded to extension:', response);
    }).catch(err => {
      console.error('Error forwarding auth:', err);
    });
  }
});

// Inject quick capture UI overlay
let captureOverlay = null;
let selectionTooltip = null;

// Initialize content script
function init() {
  // Listen for selection changes
  document.addEventListener('mouseup', handleSelection);
  document.addEventListener('keyup', handleSelection);
  
  // Listen for messages from popup/background
  chrome.runtime.onMessage.addListener(handleMessage);
  
  // Add keyboard shortcut listener
  document.addEventListener('keydown', handleKeyboard);
}

// Handle text selection
function handleSelection(e) {
  const selection = window.getSelection();
  const selectedText = selection.toString().trim();
  
  if (selectedText.length > 0) {
    // Show quick capture tooltip
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    showSelectionTooltip(rect, selectedText);
  } else {
    hideSelectionTooltip();
  }
}

// Show tooltip near selection
function showSelectionTooltip(rect, text) {
  hideSelectionTooltip();
  
  selectionTooltip = document.createElement('div');
  selectionTooltip.id = 'cortex-selection-tooltip';
  selectionTooltip.innerHTML = `
    <button id="cortex-capture-btn" title="Capture to Cortex (⌘⇧C)">
      <svg width="16" height="16" viewBox="0 0 40 40" fill="none">
        <path d="M20 2L2 12V28L20 38L38 28V12L20 2Z" fill="url(#gradient)" stroke="white" stroke-width="2"/>
        <circle cx="20" cy="20" r="6" fill="white"/>
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#6366f1"/>
            <stop offset="100%" style="stop-color:#8b5cf6"/>
          </linearGradient>
        </defs>
      </svg>
      <span>Capture</span>
    </button>
  `;
  
  // Position tooltip
  selectionTooltip.style.position = 'absolute';
  selectionTooltip.style.top = `${window.scrollY + rect.top - 45}px`;
  selectionTooltip.style.left = `${window.scrollX + rect.left + (rect.width / 2)}px`;
  selectionTooltip.style.transform = 'translateX(-50%)';
  
  document.body.appendChild(selectionTooltip);
  
  // Add click handler
  const captureBtn = document.getElementById('cortex-capture-btn');
  captureBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    captureSelection(text);
  });
  
  // Hide on click outside
  setTimeout(() => {
    document.addEventListener('click', hideSelectionTooltip, { once: true });
  }, 100);
}

function hideSelectionTooltip() {
  if (selectionTooltip) {
    selectionTooltip.remove();
    selectionTooltip = null;
  }
}

// Capture selected text
async function captureSelection(text) {
  hideSelectionTooltip();
  
  try {
    // Send to background script
    const response = await chrome.runtime.sendMessage({
      type: 'CAPTURE_CONTENT',
      data: {
        title: `Selection from ${document.title}`,
        content: text,
        type: 'selection'
      }
    });
    
    if (response.success) {
      showNotification('Selection captured to Cortex!', 'success');
    } else {
      showNotification('Failed to capture', 'error');
    }
  } catch (error) {
    console.error('Capture failed:', error);
    showNotification('Failed to capture', 'error');
  }
}

// Extract main content from page
function extractPageContent() {
  const result = {
    title: document.title,
    text: '',
    html: '',
    author: '',
    date: '',
    siteName: '',
    description: ''
  };
  
  // Try to find main content container
  const contentSelectors = [
    'article',
    '[role="main"]',
    'main',
    '.article-content',
    '.post-content',
    '.entry-content',
    '#content',
    '.content'
  ];
  
  let contentElement = null;
  for (const selector of contentSelectors) {
    contentElement = document.querySelector(selector);
    if (contentElement) break;
  }
  
  if (!contentElement) {
    contentElement = document.body;
  }
  
  // Extract text
  result.text = extractTextFromElement(contentElement);
  result.html = contentElement.innerHTML;
  
  // Extract metadata from meta tags
  const metaTags = document.querySelectorAll('meta');
  metaTags.forEach(tag => {
    const property = tag.getAttribute('property') || tag.getAttribute('name');
    const content = tag.getAttribute('content');
    
    if (!content) return;
    
    switch(property) {
      case 'og:title':
      case 'twitter:title':
        result.title = content;
        break;
      case 'author':
      case 'article:author':
      case 'og:article:author':
        result.author = content;
        break;
      case 'article:published_time':
      case 'date':
        result.date = content;
        break;
      case 'og:site_name':
        result.siteName = content;
        break;
      case 'description':
      case 'og:description':
      case 'twitter:description':
        result.description = content;
        break;
    }
  });
  
  return result;
}

function extractTextFromElement(element) {
  const walker = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        
        // Skip script, style, and hidden elements
        const tagName = parent.tagName.toLowerCase();
        if (['script', 'style', 'noscript', 'iframe', 'svg'].includes(tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        
        const style = window.getComputedStyle(parent);
        if (style.display === 'none' || style.visibility === 'hidden') {
          return NodeFilter.FILTER_REJECT;
        }
        
        const text = node.textContent.trim();
        if (text.length === 0) {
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
  
  return textNodes.join('\n\n');
}

// Handle keyboard shortcuts
function handleKeyboard(e) {
  // Cmd+Shift+C or Ctrl+Shift+C for quick capture
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key === 'C') {
    e.preventDefault();
    const selection = window.getSelection().toString().trim();
    if (selection) {
      captureSelection(selection);
    }
  }
}

// Handle messages from extension
function handleMessage(message, sender, sendResponse) {
  if (message.type === 'EXTRACT_CONTENT') {
    const content = extractPageContent();
    sendResponse({ success: true, content });
    return true;
  }
  
  if (message.type === 'GET_SELECTION') {
    const selection = window.getSelection().toString().trim();
    sendResponse({ success: true, selection });
    return true;
  }
  
  if (message.type === 'HIGHLIGHT_ELEMENT') {
    // Highlight specific element (for debugging)
    const element = document.querySelector(message.selector);
    if (element) {
      element.style.outline = '2px solid #6366f1';
      setTimeout(() => {
        element.style.outline = '';
      }, 2000);
    }
    sendResponse({ success: true });
    return true;
  }
}

// Show in-page notification
function showNotification(message, type = 'success') {
  // Remove existing notification
  const existing = document.getElementById('cortex-notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.id = 'cortex-notification';
  notification.className = `cortex-notification cortex-notification-${type}`;
  notification.innerHTML = `
    <div class="cortex-notification-icon">
      ${type === 'success' 
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
      }
    </div>
    <span>${message}</span>
  `;
  
  document.body.appendChild(notification);
  
  // Fade in
  setTimeout(() => {
    notification.classList.add('cortex-notification-show');
  }, 10);
  
  // Auto remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove('cortex-notification-show');
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
