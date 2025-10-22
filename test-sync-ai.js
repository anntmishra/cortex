// Test Sync AI Button - Run this in browser console

console.log('=== Testing Sync AI Functionality ===');

// Test 1: Check if API endpoint is accessible
console.log('\n1. Testing API endpoint...');
fetch('/api/embeddings/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
})
.then(async response => {
  console.log('Status:', response.status);
  const data = await response.json();
  console.log('Response:', data);
  
  if (response.ok) {
    console.log('✅ API endpoint working!');
    if (data.processed > 0) {
      console.log(`✅ Generated embeddings for ${data.processed} notes`);
    } else if (data.processed === 0) {
      console.log('✨ All notes already have embeddings');
    }
  } else {
    console.error('❌ API Error:', data.error);
    console.error('Details:', data.details);
    
    // Check specific errors
    if (response.status === 401) {
      console.error('🔐 Authentication issue - are you logged in?');
    } else if (response.status === 429) {
      console.error('⏰ API quota exceeded - wait 24 hours or use different API key');
    } else if (response.status === 500) {
      console.error('💥 Server error - check API keys in .env.local');
    }
  }
})
.catch(error => {
  console.error('❌ Network error:', error);
  console.error('Check if dev server is running');
});

// Test 2: Check environment variables
console.log('\n2. Checking API configuration...');
console.log('Gemini API key exists:', !!process.env.NEXT_PUBLIC_GEMINI_API_KEY);
console.log('HuggingFace API key exists:', !!process.env.NEXT_PUBLIC_HUGGINGFACE_API_KEY);

// Test 3: Get current user
console.log('\n3. Checking authentication...');
fetch('/api/debug/embeddings')
.then(async response => {
  if (response.ok) {
    console.log('✅ Authenticated');
    const data = await response.json();
    console.log('Current embedding status:');
    console.log('  Total notes:', data.stats.totalNotes);
    console.log('  With embeddings:', data.stats.notesWithEmbeddings);
    console.log('  Missing:', data.stats.notesWithoutEmbeddings);
  } else {
    console.error('❌ Not authenticated or other error');
  }
})
.catch(error => console.error('Auth check failed:', error));
