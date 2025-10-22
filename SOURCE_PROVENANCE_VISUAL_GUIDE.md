# 📸 Source Provenance - Visual Walkthrough

## 🎬 Complete User Flow

### Step 1: Open Add Source Modal
```
┌─────────────────────────────────────────────────────┐
│  🔗 Add Source                                   ✕  │
├─────────────────────────────────────────────────────┤
│                                                     │
│  URL *                                              │
│  [https://example.com/article              ]       │
│                                                     │
│  Title                                              │
│  [Article Title (auto-filled)              ]       │
│                                                     │
│  Type                                               │
│  [Website] [Article] [Research]                    │
│  [Video]   [Book]    [Other]                       │
│                                                     │
│  ─────────────────────────────────────────────     │
│                                                     │
│  📍 Source Provenance (Recommended)      [Show]    │
│                                                     │
│  [Cancel]                      [Add Source]        │
└─────────────────────────────────────────────────────┘
```

### Step 2: Expand Provenance Section
```
┌─────────────────────────────────────────────────────┐
│  🔗 Add Source                                   ✕  │
├─────────────────────────────────────────────────────┤
│  ... Basic Info Above ...                          │
│  ─────────────────────────────────────────────     │
│                                                     │
│  📍 Source Provenance (Recommended)      [Hide]    │
│                                                     │
│  ┌─────────────────────────────────────────────┐  │
│  │ 💡 Capture the exact snippet and context.   │  │
│  │    This makes your research traceable and    │  │
│  │    trustworthy.                              │  │
│  └─────────────────────────────────────────────┘  │
│                                                     │
│  Selected Snippet                                   │
│  ┌───────────────────────────────────────────┐    │
│  │ Paste the exact text you want to         │    │
│  │ reference...                              │    │
│  │                                           │    │
│  └───────────────────────────────────────────┘    │
│                                                     │
│  Context Before (Optional)                         │
│  [Text that appears before the snippet...]        │
│                                                     │
│  Context After (Optional)                          │
│  [Text that appears after the snippet...]         │
│                                                     │
│  Paragraph/Section Number                          │
│  [3                                        ]       │
│                                                     │
│  Author                  Published Date            │
│  [Dr. Smith         ]   [2024-05-15      ]        │
│                                                     │
│  [Cancel]                      [Add Source]        │
└─────────────────────────────────────────────────────┘
```

### Step 3: Source Display (Without Provenance)
```
┌─────────────────────────────────────────────────────┐
│  Sources                              [+ Add Source] │
├─────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────┐   │
│  │ 🔗 Simple Article                [Article]  │   │
│  │ https://example.com/article                │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

### Step 4: Source Display (With Provenance) ⭐
```
┌─────────────────────────────────────────────────────┐
│  Sources                              [+ Add Source] │
├─────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────┐   │
│  │ 🔗 Climate Research    [Article] 📍Traceable│   │
│  │ https://example.com/climate-research       │   │
│  │                                             │   │
│  │ ───────────────────────────────────────── │   │
│  │                                             │   │
│  │ Selected Snippet:                           │   │
│  │ ┌─────────────────────────────────────────┐│   │
│  │ │ "Global temperatures have risen 1.5°C   ││   │
│  │ │  since 1850, according to the latest    ││   │
│  │ │  climate data."                         ││   │
│  │ └─────────────────────────────────────────┘│   │
│  │                                             │   │
│  │ Context:                                    │   │
│  │ Before: "The IPCC report concludes that"   │   │
│  │ After: "with most warming after 1980."     │   │
│  │                                             │   │
│  │ [¶ 3] [👤 Dr. Smith] [📅 2024-05-15]       │   │
│  │ [🔍 Accessed 2024-10-21]                   │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

---

## 🎨 Visual Elements

### Color Scheme
- **Indigo** - Provenance-related elements
- **Gray** - Standard UI elements
- **White** - Primary text
- **Red** - Required field indicator

### Icons Used
- 🔗 - Link/Source
- 📍 - Traceable indicator
- 💡 - Helpful tips
- ¶ - Paragraph number
- 👤 - Author
- 📅 - Published date
- 🔍 - Accessed date
- ✕ - Close button
- ➕ - Add button

---

## 🎯 Key Visual Features

### 1. Traceable Badge
```
┌────────────────────────┐
│ 📍 Traceable          │  ← Indigo background
└────────────────────────┘
```
- Only appears when provenance data exists
- Indigo color (#6366f1)
- Clear visual indicator

### 2. Snippet Highlight Box
```
┌─────────────────────────────────────┐
│ Selected Snippet:                   │
│ ┌─────────────────────────────────┐ │
│ │ "Your captured text here"       │ │ ← Indigo border
│ └─────────────────────────────────┘ │
└─────────────────────────────────────┘
```
- Indigo left border
- Light indigo background
- Italic quote text

### 3. Context Display
```
Context:
Before: "Text before..." ← Gray, smaller font
After: "Text after..."   ← Gray, smaller font
```

### 4. Metadata Tags
```
[¶ 3]  [👤 Dr. Smith]  [📅 2024-05-15]  [🔍 Accessed...]
 ↓          ↓               ↓                ↓
Dark bg   Dark bg      Dark bg          Dark bg
Gray txt  Gray txt     Gray txt         Gray txt
```

---

## 📱 Responsive Behavior

### Desktop (Wide Screen)
- Full modal width (max-w-lg)
- Side-by-side author/date fields
- All metadata visible

### Mobile (Narrow Screen)
- Full screen modal
- Stacked author/date fields
- Scrollable content area

---

## 🎬 Animations

### Modal Entry
```
Opacity: 0 → 1
Scale: 0.95 → 1
Duration: 200ms
```

### Provenance Section Toggle
```
Height: 0 → auto
Opacity: 0 → 1
Smooth transition
```

### Hover Effects
```
Sources:
- Border: zinc-800 → zinc-700
- Delete button: opacity 0 → 100
```

---

## 🔄 State Transitions

### Empty State
```
┌───────────────────────────────────────────┐
│  No sources added yet. Add references,    │
│  links, or citations to track your        │
│  information sources.                     │
└───────────────────────────────────────────┘
```

### With Basic Sources
```
[Simple source card without provenance badge]
```

### With Provenance Sources
```
[Rich source card with 📍 Traceable badge and full details]
```

---

## 💻 Code-to-Visual Mapping

### Traceable Badge Code
```typescript
{hasProvenance && (
  <span className="text-xs text-indigo-400 px-2 py-0.5 
                   bg-indigo-500/10 border border-indigo-500/20 rounded">
    📍 Traceable
  </span>
)}
```
**Visual Result**: Small indigo pill with "📍 Traceable" text

### Snippet Box Code
```typescript
<div className="bg-indigo-500/5 border-l-2 border-indigo-500/50 pl-3 py-2">
  <div className="text-xs text-gray-500 mb-1">Selected Snippet:</div>
  <div className="text-sm text-gray-300 italic">
    "{metadata.selected_text}"
  </div>
</div>
```
**Visual Result**: Indigo-bordered box with quoted text

### Metadata Tags Code
```typescript
<span className="px-2 py-1 bg-zinc-800 text-gray-400 rounded">
  ¶ {metadata.paragraph_number}
</span>
```
**Visual Result**: Dark pill with paragraph icon and number

---

## 🎯 User Journey Example

### Real-World Scenario
```
User: Reading a climate change article
Action: Finds important quote
→ Copies text
→ Opens Cortex
→ Clicks "Add Source"
→ Pastes URL (title auto-fills)
→ Expands "Source Provenance"
→ Pastes snippet
→ Adds context sentences
→ Enters paragraph number (7)
→ Adds author name
→ Clicks "Add Source"

Result: Complete, traceable source saved!
```

### What User Sees After
```
✅ Source card with traceable badge
✅ Highlighted snippet in special box
✅ Context visible for reference
✅ All metadata preserved
✅ Can click URL to verify
✅ Can share with confidence
```

---

## 🌟 Before vs After Comparison

### Before Provenance System
```
┌─────────────────────────────┐
│ 🔗 Article Title           │
│ https://example.com/article │
└─────────────────────────────┘

User thinks: 
"What was this about again?"
"Where exactly did I find this?"
"Can I trust this later?"
```

### After Provenance System
```
┌──────────────────────────────────────┐
│ 🔗 Article Title  [Article] 📍       │
│ https://example.com/article          │
│                                      │
│ Selected Snippet:                    │
│ "Exact quote I needed"               │
│                                      │
│ Context: Full surrounding text       │
│ [¶ 3] [👤 Author] [📅 Date]          │
└──────────────────────────────────────┘

User thinks:
"Perfect! I have the exact context."
"I can verify this anytime."
"This is citation-ready!"
```

---

## 🎓 Visual Best Practices

### Do's ✅
- Always expand provenance for important sources
- Look for the 📍 Traceable badge
- Review context before/after
- Check metadata completeness

### Don'ts ❌
- Don't skip provenance for research sources
- Don't ignore context fields
- Don't forget paragraph numbers
- Don't leave author blank for academic sources

---

## 🎨 Design Philosophy

1. **Progressive Disclosure**
   - Basic info always visible
   - Provenance optional but prominent
   - Expand only when needed

2. **Visual Hierarchy**
   - Important info stands out
   - Metadata organized logically
   - Clear visual separation

3. **User Guidance**
   - Helpful tips inline
   - Clear labels
   - Intuitive flow

4. **Trustworthy Appearance**
   - Professional design
   - Clear provenance indicators
   - Academic-quality presentation

---

## 📊 Visual Statistics

- **Colors Used**: 5 (Indigo, Gray, White, Red, Green)
- **Icons**: 8 unique icons
- **Badge Types**: 6 (Type, Traceable, Metadata x4)
- **Animation Effects**: 3 (Modal, Toggle, Hover)
- **Responsive Breakpoints**: 2 (Mobile, Desktop)

---

## 🎉 Visual Impact Summary

The Source Provenance system transforms Cortex from a **simple note-taking app** into a **professional research tool** with:

✨ Clear visual indicators of data quality
✨ Professional citation-ready display
✨ Trustworthy appearance
✨ Academic-grade presentation
✨ User-friendly interface

**Remember**: Good design makes trustworthy data visible! 🎯📍
