# 📍 Source Provenance System - The Root of Truth

## Overview

Cortex's Source Provenance system makes your knowledge **trustworthy and traceable** by capturing the complete context of every snippet you save. Unlike other apps that just save text, Cortex saves the entire trail of where information came from and why it matters.

---

## 🎯 Key Features

### 1. **Auto-Capture Metadata**
Every source automatically records:
- ✅ **URL** - Direct link to the original content
- ✅ **Title** - Auto-extracted from URL or custom
- ✅ **Type** - Website, Article, Research, Video, Book, Other
- ✅ **Access Date** - When you captured this information
- ✅ **Author** - Content creator/author name
- ✅ **Published Date** - Original publication date

### 2. **Snippet Context Tracking**
Capture the exact snippet with surrounding context:
- 📝 **Selected Text** - The exact quote or snippet you want to reference
- ⬆️ **Context Before** - Text that appears before your snippet
- ⬇️ **Context After** - Text that appears after your snippet
- ¶ **Paragraph Number** - Position in the original document

### 3. **Visual Provenance Indicators**
Sources with full provenance tracking show:
- 📍 **"Traceable" Badge** - Indicates complete provenance data
- 💡 **Highlighted Snippets** - Your selected text in a special callout
- 🏷️ **Metadata Tags** - Quick view of paragraph, author, dates
- 🔍 **Context Preview** - See before/after text for full understanding

---

## 🚀 How to Use

### Adding a Source with Full Provenance

1. **Open Note Editor**
   - Create or edit a note
   - Scroll to "Sources" section
   - Click "Add Source"

2. **Enter Basic Information**
   ```
   URL: https://example.com/article
   Title: (auto-filled or enter manually)
   Type: Select from 6 options
   ```

3. **Expand "Source Provenance" Section**
   - Click to show provenance fields
   - This is where the magic happens!

4. **Capture Your Snippet**
   
   **Method 1: Copy-Paste with Context**
   - Go to the source webpage
   - Select the text you want to reference
   - Copy it (Cmd+C / Ctrl+C)
   - Paste into "Selected Snippet" field
   - Add context before/after the snippet

   **Method 2: Manual Entry**
   - Paste the exact quote into "Selected Snippet"
   - Add surrounding sentences in context fields
   - Enter paragraph number where it appears
   - Add author and date information

5. **Review and Save**
   - Your source now has complete traceability
   - The "Traceable" badge will appear
   - All metadata is preserved forever

---

## 📊 What Makes This Powerful?

### Traditional Note Apps:
```
❌ Just saves: "Interesting quote here"
❌ No context of where it came from
❌ No way to verify later
❌ Lost credibility over time
```

### Cortex with Source Provenance:
```
✅ Saves: Full quote with context
✅ Records: Exact paragraph and position
✅ Tracks: Author, date, access time
✅ Shows: Before/after context
✅ Maintains: Complete audit trail
```

---

## 🎓 Use Cases

### Academic Research
```
Source: Research paper on climate change
Selected Text: "Global temperatures have risen 1.5°C since 1850"
Context Before: "According to the latest IPCC report,"
Context After: "with most warming occurring after 1980."
Paragraph: 3
Author: Dr. Jane Smith
Published: 2024-05-15
```

### Professional Notes
```
Source: Client meeting notes
Selected Text: "Budget approved for Q3 expansion"
Context: Full meeting context captured
Paragraph: 12 (from meeting transcript)
Date: Meeting date recorded
```

### Learning & Research
```
Source: Online course material
Selected Text: Key concept definition
Context: Lecture context preserved
Paragraph: Position in course materials
Instructor: Course instructor name
```

---

## 💡 Best Practices

### 1. **Always Capture Context**
- Don't just save the quote
- Include 1-2 sentences before and after
- This helps you understand it later

### 2. **Record Paragraph Position**
- Count from the beginning of the article
- Helps you find it again in the source
- Useful for citing and verification

### 3. **Fill Author & Date**
- Even if not required for personal notes
- Critical for academic citations
- Builds credibility over time

### 4. **Use Descriptive Titles**
- Better than just URLs
- Helps you recognize sources later
- Enables quick scanning

### 5. **Capture Immediately**
- Don't wait - context fades
- Capture while reading
- Your future self will thank you

---

## 🔍 Viewing Provenance Data

When you view a source with provenance, you'll see:

### Header Section
- 📍 "Traceable" badge (only if provenance data exists)
- Source title and type
- Clickable URL

### Provenance Details
- **Selected Snippet** in highlighted box
- **Context** (before/after) in gray text
- **Metadata Tags**: ¶ paragraph, 👤 author, 📅 dates

### Example Display:
```
┌─────────────────────────────────────────────┐
│ 🔗 Climate Change Research Paper [Article]  │
│ 📍 Traceable                                │
│ https://example.com/climate-paper           │
├─────────────────────────────────────────────┤
│ Selected Snippet:                           │
│ "Global temperatures have risen 1.5°C"      │
│                                             │
│ Context:                                    │
│ Before: "According to IPCC,"                │
│ After: "with most warming after 1980."      │
│                                             │
│ ¶ 3 | 👤 Dr. Smith | 📅 2024-05-15         │
└─────────────────────────────────────────────┘
```

---

## 🛠️ Technical Details

### Database Storage
Provenance data is stored in the `sources` table under the `metadata` JSONB field:

```json
{
  "selected_text": "The actual quote",
  "context_before": "Text before",
  "context_after": "Text after",
  "paragraph_number": 3,
  "author": "Author Name",
  "published_date": "2024-05-15",
  "accessed_date": "2024-10-21T12:00:00Z"
}
```

### Auto-Generated Fields
- **Accessed Date**: Automatically set when source is created
- **Title**: Auto-extracted from URL if not provided

---

## 🎯 Why This Matters

### For Students
- **Academic Integrity**: Proper citation tracking
- **Easy References**: Find original source anytime
- **Credible Notes**: Back up claims with sources

### For Researchers
- **Audit Trail**: Complete research provenance
- **Collaboration**: Share traceable knowledge
- **Verification**: Others can check your work

### For Professionals
- **Trustworthy Insights**: Back decisions with data
- **Team Confidence**: Share credible information
- **Future Proofing**: Never lose context

---

## 🚦 Quick Start Checklist

Starting with source provenance? Follow these steps:

- [ ] Open or create a note
- [ ] Click "Add Source" in Sources section
- [ ] Paste the URL
- [ ] Expand "Source Provenance" section
- [ ] Copy snippet from original source
- [ ] Paste into "Selected Snippet"
- [ ] Add context before/after
- [ ] Enter paragraph number
- [ ] Add author and date if known
- [ ] Click "Add Source"
- [ ] Verify the "Traceable" badge appears

---

## 🎉 You're Now Saving Knowledge the Right Way!

Every snippet you capture with full provenance becomes:
- **Verifiable** - Anyone can check the source
- **Contextual** - Never lose the meaning
- **Credible** - Backed by complete metadata
- **Permanent** - All information preserved

**Remember**: Most apps just save text. Cortex saves the truth.

---

## 🔮 Coming Soon

Future enhancements planned:
- 🌐 Browser extension for one-click capture
- 🤖 AI-powered context extraction
- 📚 Automatic bibliography generation
- 🔗 Deep linking to exact positions
- 📸 Screenshot integration
- 🎯 Highlight synchronization

---

## 💬 Feedback & Support

Have ideas for improving source provenance?
- Open an issue on GitHub
- Share your use cases
- Suggest new metadata fields

**Happy researching! 📚✨**
