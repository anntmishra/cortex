# 🤖 AI-Powered Smart Source Capture

## Overview

Cortex now features **Smart Source Capture** - an AI-powered system that automatically extracts and organizes metadata from your sources. No more manual data entry! Just paste the URL and content, and let AI do the heavy lifting.

## ✨ Key Features

### 1. **Automatic Metadata Extraction**
AI automatically extracts:
- 📝 **Title** - The article or page title
- 👤 **Author** - Author name (if available)
- 📅 **Published Date** - When the content was published
- 📊 **Summary** - 2-3 sentence AI-generated summary
- 🏷️ **Key Topics** - 3-5 main topics/keywords

### 2. **Smart Snippet Context**
When you paste a specific snippet:
- 📍 **Paragraph Number** - AI estimates where the snippet appears
- ⬆️ **Context Before** - Sentences that come before your snippet
- ⬇️ **Context After** - Sentences that come after your snippet
- ✨ **Relevance** - Why this snippet matters

### 3. **Provenance Tracking**
Every source capture includes:
- 🔗 Original URL
- 📅 Access timestamp
- 📍 Exact location in original document
- 🎯 Context preservation

## 🚀 How to Use

### Basic Usage

1. **Open a Note** in edit mode
2. **Click "Smart Capture"** button in the Sources section
3. **Paste the URL** of your source
4. (Optional) **Paste the full content** for better extraction
5. (Optional) **Paste a specific snippet** you want to reference
6. **Click "Analyze with AI"**
7. **Review and edit** the extracted metadata
8. **Click "Save Source"**

### Advanced Usage

#### Capturing with Full Content
For best results, provide the full article text:

1. Copy the entire article text from the source
2. Paste it in the "Page Content" field
3. AI will extract:
   - Accurate title
   - Author information
   - Publication date
   - Comprehensive summary
   - Key topics and themes

#### Capturing Specific Snippets
To reference a specific quote or passage:

1. Copy the specific text you want to quote
2. Paste it in the "Selected Snippet" field
3. Provide the full content (for context analysis)
4. AI will automatically:
   - Find the paragraph number
   - Extract surrounding context
   - Explain why it matters

## 💡 Use Cases

### Research Papers
```
URL: https://arxiv.org/paper/12345
Content: Full paper abstract and introduction
Snippet: "Our experiments show a 40% improvement..."

Result:
✅ Paper title extracted
✅ Author list captured
✅ Publication date identified
✅ Key findings summarized
✅ Snippet located at paragraph 12
✅ Full context preserved
```

### Blog Articles
```
URL: https://blog.example.com/article
Content: Full blog post
Snippet: "The most important takeaway is..."

Result:
✅ Article title and author
✅ Publishing date
✅ 3-sentence summary
✅ Key topics: [AI, Machine Learning, NLP]
✅ Snippet context captured
```

### Documentation
```
URL: https://docs.example.com/api/reference
Content: Documentation page
Snippet: "To authenticate, use Bearer tokens..."

Result:
✅ API name and section
✅ Documentation version
✅ Usage summary
✅ Relevant topics
✅ Code example location
```

## 🎯 Why This Matters

### Traditional Method (Manual)
❌ Manually copy title  
❌ Find and copy author name  
❌ Look up publication date  
❌ Count paragraphs by hand  
❌ Copy context before/after  
❌ Write your own summary  
⏱️ **Time: 5-10 minutes per source**

### Smart Capture (AI-Powered)
✅ Paste URL + Content  
✅ Click "Analyze with AI"  
✅ Review and save  
⏱️ **Time: 30 seconds per source**

## 🔍 Technical Details

### AI Models Used
- **Gemini 1.5 Flash** - Fast, efficient extraction
- **Automatic fallback** to basic extraction if API unavailable

### Metadata Structure
```typescript
{
  title: string;              // Extracted or from URL
  author?: string;            // If available
  publishedDate?: string;     // ISO format
  summary?: string;           // 2-3 sentences
  keyTopics?: string[];       // 3-5 topics
  selectedText?: string;      // Your snippet
  paragraphNumber?: number;   // Estimated location
  contextBefore?: string;     // 1-2 sentences
  contextAfter?: string;      // 1-2 sentences
  accessed_date: string;      // Auto-captured
}
```

### API Endpoints

#### POST `/api/sources/extract`
Extract metadata from source content

**Request:**
```json
{
  "url": "https://example.com",
  "content": "Full article text...",
  "snippet": "Specific quote..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "title": "Article Title",
    "author": "John Doe",
    "publishedDate": "2024-01-01",
    "summary": "Brief summary...",
    "keyTopics": ["AI", "ML", "NLP"],
    "paragraphNumber": 5,
    "contextBefore": "Previous sentence...",
    "contextAfter": "Next sentence..."
  }
}
```

## 🎨 UI Components

### SmartSourceCapture Component
**Location:** `/components/SmartSourceCapture.tsx`

**Props:**
```typescript
interface SmartSourceCaptureProps {
  isOpen: boolean;           // Modal visibility
  onClose: () => void;       // Close handler
  onSave: (data: any) => Promise<void>; // Save handler
  noteId: string;            // Associated note
}
```

### Features:
- 📱 **Responsive modal** design
- ⚡ **Real-time analysis** feedback
- ✏️ **Editable results** before saving
- 📋 **Clipboard integration** for easy pasting
- 🎯 **Visual feedback** for processing states

## 🔧 Configuration

### Environment Variables
```env
NEXT_PUBLIC_GEMINI_API_KEY=your_key_here
NEXT_PUBLIC_HUGGINGFACE_API_KEY=your_hf_key_here  # Fallback
```

### Quota Management
- **Free Tier:** 1,500 requests/day
- **Automatic fallback** to basic extraction
- **Error handling** for quota limits

## 📊 Visual Indicators

Sources captured with AI show special badges:

- **📍 Traceable** - Has snippet with paragraph number
- **⚡ AI Summary** - Contains AI-generated summary
- **🏷️ Key Topics** - Shows extracted topics as tags
- **📅 Metadata** - Displays author, dates, etc.

## 🚀 Future Enhancements

### Planned Features
- [ ] Browser extension for one-click capture
- [ ] OCR support for images and PDFs
- [ ] Video transcript extraction
- [ ] Multi-language support
- [ ] Citation format generation (APA, MLA, Chicago)
- [ ] Automatic bibliography creation
- [ ] Source verification and fact-checking
- [ ] Related sources suggestions

## 💡 Best Practices

### For Best Results:
1. **Always provide full content** when available
2. **Use specific snippets** for precise references
3. **Review AI extractions** before saving
4. **Edit titles/authors** if AI gets them wrong
5. **Add custom notes** to metadata

### When to Use Manual Entry:
- Sources without digital text (images, handwritten notes)
- Internal documents not suitable for AI
- Privacy-sensitive content
- When you want complete control

## 🐛 Troubleshooting

### AI Extraction Fails
**Problem:** API quota exceeded  
**Solution:** Wait 24 hours or use manual entry

**Problem:** Invalid content format  
**Solution:** Paste clean text without HTML/formatting

**Problem:** No metadata extracted  
**Solution:** Provide more context in content field

### Snippet Not Found
**Problem:** AI can't locate snippet  
**Solution:** Ensure snippet text exactly matches source

**Problem:** Wrong paragraph number  
**Solution:** AI estimates - manually verify in source

## 📚 Related Documentation

- [Source Provenance Guide](./SOURCE_PROVENANCE_GUIDE.md)
- [Semantic Connections](./SEMANTIC_CONNECTIONS_GUIDE.md)
- [Complete Features](./COMPLETE_FEATURES.md)

## 🎉 Summary

Smart Source Capture transforms Cortex from a simple note-taking app into a **knowledge management powerhouse**. By automating tedious metadata extraction, it lets you focus on what matters: **understanding and connecting ideas**.

**Before:** Manual data entry, time-consuming, error-prone  
**After:** Instant extraction, accurate metadata, effortless organization

Welcome to the future of source management! 🚀
