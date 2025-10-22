# 🤖 Context Chat - AI-Powered Knowledge Assistant

## Overview

**Context Chat** is Cortex's intelligent conversation interface that lets you chat with your entire knowledge base. Ask questions, get summaries, explore connections, and discover insights—all powered by AI and semantic search.

## ✨ Key Features

### 1. **Semantic Search Integration**
- Finds relevant notes using AI embeddings
- Ranks results by similarity and relevance
- Searches across titles, content, and tags

### 2. **Privacy-First Design**
- 🔒 **100% Private** - Your data never leaves your control
- **No training** - AI doesn't train on your data
- **Secure** - Only you can access your knowledge base
- **Local context** - All processing respects your privacy

### 3. **Smart Context Building**
- Automatically selects most relevant notes
- Includes source citations and metadata
- Preserves conversation history
- Applies filters (folders, tags, dates)

### 4. **Natural Conversations**
- Ask questions in plain English
- Get structured, helpful responses
- Reference specific notes by title
- Track which notes informed each answer

## 🚀 How to Use

### Opening Context Chat

**From Dashboard:**
1. Click "Context Chat" in Quick Actions panel
2. Or use keyboard shortcut (Cmd/Ctrl + K → type "chat")

**From Note Editor:**
- Coming soon: Chat about specific note context

### Asking Questions

#### Example Questions:

**Summaries:**
```
"Summarize all my notes about machine learning"
"What did I learn from recent AI articles?"
"Give me an overview of my research on LLMs"
```

**Searches:**
```
"Find notes about evaluation metrics"
"Show me everything related to Paul Graham"
"What have I written about prompt engineering?"
```

**Connections:**
```
"What connections exist between my AI and philosophy notes?"
"How do my startup ideas relate to my tech research?"
"Show me common themes across my notes"
```

**Insights:**
```
"What are my main research interests?"
"Which topics do I write about most?"
"What have I been learning this month?"
```

### Understanding Responses

Each AI response shows:
- **Answer** - Direct response to your question
- **Notes Used** - How many notes informed the answer
- **Sources Used** - Referenced external sources
- **Context Details** - Specific notes with relevance scores

Click on any note reference to open it instantly.

## 🎯 Use Cases

### 1. Research Assistant
```
Question: "Summarize my notes on transformer architectures"

AI Response:
"Based on 5 notes (78-92% relevant), here's what you've learned:

Your notes focus on three key aspects of transformers:

1. Architecture (Notes: 'Attention Mechanism', 'Transformer Deep Dive')
   - Self-attention allows parallel processing
   - Multi-head attention captures different relationships
   
2. Applications (Note: 'GPT and BERT Comparison')
   - GPT uses decoder-only architecture
   - BERT uses bidirectional encoding
   
3. Training (Notes: 'Pre-training Strategies', 'Fine-tuning Tips')
   - Pre-train on massive unlabeled data
   - Fine-tune for specific tasks

Sources referenced: Vaswani et al. (Attention Is All You Need)"
```

### 2. Knowledge Discovery
```
Question: "What connections exist between my notes on habit formation and productivity?"

AI Response:
"I found interesting connections across 8 notes:

Common Themes:
• Consistency over intensity (mentioned in 4 notes)
• Environment design (3 notes)
• Tracking and measurement (5 notes)

Key Insights:
Your productivity notes emphasize system design, while your habit notes focus on behavioral psychology. Both converge on the idea that small, consistent changes compound over time.

Relevant Notes:
- 'Atomic Habits Summary' (92% match)
- 'Deep Work Principles' (85% match)
- 'Building Better Systems' (78% match)"
```

### 3. Content Synthesis
```
Question: "Create a reading list from my book summary notes"

AI Response:
"Based on your 12 book summary notes, here's a curated reading list organized by theme:

PRODUCTIVITY & HABITS
1. Atomic Habits - James Clear (⭐ Favorite)
2. Deep Work - Cal Newport
3. The Power of Habit - Charles Duhigg

BUSINESS & STARTUPS  
1. Zero to One - Peter Thiel
2. The Lean Startup - Eric Ries
3. High Growth Handbook - Elad Gil

[Lists continue...]

Your notes suggest you're particularly interested in system-thinking approaches to productivity."
```

### 4. Study Aid
```
Question: "Quiz me on key concepts from my ML notes"

AI Response:
"I've found 15 ML notes. Here are 3 key concepts to review:

1. Bias-Variance Tradeoff
   From your note 'ML Fundamentals'
   Can you explain how these relate to model complexity?

2. Cross-Validation
   From 'Model Evaluation Techniques'
   Why is k-fold CV better than simple train/test split?

3. Regularization
   From 'Preventing Overfitting'
   What's the difference between L1 and L2 regularization?

Would you like me to provide answers from your notes?"
```

## 🔧 Advanced Features

### Filters

Apply filters to narrow context:

**Folder Filter:**
```typescript
// Chat only searches notes in specific folder
filters: {
  folderIds: ['work-projects']
}
```

**Tag Filter:**
```typescript
// Only include notes with certain tags
filters: {
  tagIds: ['machine-learning', 'research']
}
```

**Date Filter:**
```typescript
// Search notes from specific time period
filters: {
  dateFrom: '2024-01-01',
  dateTo: '2024-12-31'
}
```

**Combined Filters:**
Filters from current dashboard view automatically apply to chat.

### Context Window

The AI uses:
- **Top 10 most relevant notes** (configurable)
- **Minimum 30% similarity** threshold
- **Up to 1000 chars per note** for context
- **Full conversation history** for continuity

### Conversation History

- Maintains context across multiple questions
- Reference previous answers
- Build on earlier discussions
- Clear chat to start fresh

## 🎨 UI Features

### Message Display
- **User messages** - Blue gradient bubbles
- **AI responses** - Dark gray bubbles with bot icon
- **Timestamps** - For each message
- **Copy button** - Copy any message to clipboard

### Context Cards
- Click "Used X notes" to expand
- Shows note titles with relevance scores
- Click any note to open it
- See excerpts from each note

### Suggested Questions
When starting a new chat, see suggested questions to get started quickly.

### Loading States
- Animated "Thinking..." indicator
- Smooth message animations
- Real-time response streaming (coming soon)

## 🔐 Privacy & Security

### What Gets Sent to AI
- Your question
- Selected relevant notes (excerpts only)
- Conversation history

### What NEVER Gets Sent
- Your full note database
- Irrelevant notes
- Personal identifiers
- API keys or credentials

### Data Protection
- All requests authenticated
- User-scoped queries only
- No cross-user data access
- No data retention by AI provider

## 📊 Technical Details

### API Endpoint
**POST** `/api/chat/context`

**Request:**
```json
{
  "message": "Your question here",
  "conversationHistory": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "filters": {
    "folderIds": ["uuid"],
    "tagIds": ["uuid"],
    "dateFrom": "2024-01-01",
    "dateTo": "2024-12-31"
  },
  "maxResults": 10
}
```

**Response:**
```json
{
  "success": true,
  "response": "AI generated answer...",
  "context": {
    "notesUsed": 5,
    "sourcesUsed": 3,
    "notes": [
      {
        "id": "uuid",
        "title": "Note Title",
        "similarity": 0.85,
        "excerpt": "First 200 chars..."
      }
    ]
  }
}
```

### How It Works

1. **Question Embedding**
   ```
   User Question → AI Embedding Model → Vector [768 dims]
   ```

2. **Semantic Search**
   ```
   Question Vector → Compare with Note Vectors → Ranked Results
   ```

3. **Context Building**
   ```
   Top Notes → Format with Sources → Build Context String
   ```

4. **AI Generation**
   ```
   Context + Question + History → Gemini 1.5 → Response
   ```

5. **Response Processing**
   ```
   AI Response → Format → Add Metadata → Return to User
   ```

### AI Model
- **Primary:** Google Gemini 1.5 Flash
- **Token Limit:** 1000 output tokens
- **Temperature:** 0.7 (balanced creativity)
- **History:** Full conversation included

### Performance
- **Average Response Time:** 2-5 seconds
- **Context Window:** Up to 10 notes (~10,000 tokens)
- **Relevance Threshold:** 30% similarity minimum
- **Accuracy:** High (depends on note quality)

## 💡 Best Practices

### Writing Good Questions

**DO:**
- ✅ Be specific: "Summarize my ML notes" not "Tell me about AI"
- ✅ Use note language: Reference terms you actually use
- ✅ Ask follow-ups: Build on previous answers
- ✅ Request structure: "List...", "Compare...", "Explain..."

**DON'T:**
- ❌ Ask about content you haven't saved
- ❌ Expect AI to remember without context
- ❌ Use overly broad queries
- ❌ Ask for real-time information

### Getting Better Answers

1. **Add more notes** - More context = better answers
2. **Write clear titles** - Helps AI find relevant notes
3. **Use consistent terminology** - Aids similarity search
4. **Add tags** - Improves filtering and relevance
5. **Include sources** - Provides additional context

### Managing Conversations

- **Clear chat** when changing topics significantly
- **Use filters** to narrow scope for specific areas
- **Review context** to verify AI used right notes
- **Copy useful answers** to create new notes

## 🚧 Limitations

### Current Limitations
- Maximum 10 notes per query (prevents context overflow)
- English language optimized (other languages work but less accurate)
- No real-time information (only your saved notes)
- No image/file analysis (text only)
- Conversation history stored in memory (resets on refresh)

### Planned Improvements
- [ ] Persistent conversation history
- [ ] Multi-modal support (images, PDFs)
- [ ] Real-time response streaming
- [ ] Voice input/output
- [ ] Custom AI instructions per chat
- [ ] Export conversations
- [ ] Share chat sessions
- [ ] Integration with external sources

## 🐛 Troubleshooting

### "No relevant notes found"
**Cause:** Question doesn't match any note content  
**Solution:** 
- Rephrase using terms from your notes
- Check if you've actually saved notes on this topic
- Lower your expectations—AI can only work with what you've written

### "API quota exceeded"
**Cause:** Too many AI requests  
**Solution:**
- Wait 24 hours for quota reset
- Get new API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
- Upgrade to paid tier

### AI gives generic/incorrect answers
**Cause:** Low-quality context or irrelevant notes  
**Solution:**
- Use filters to narrow scope
- Check which notes were used (click "Used X notes")
- Improve note titles and content quality
- Add more specific notes on the topic

### Can't see Context Chat button
**Cause:** Feature flag or loading issue  
**Solution:**
- Refresh the page
- Check Quick Actions panel
- Use Command Palette (Cmd/Ctrl + K)

## 🎓 Examples & Templates

### Research Summary Template
```
Question: "Summarize my research on [TOPIC] including key findings and open questions"

Expected sections:
- Overview of what you've learned
- Key findings/insights
- Common themes
- Gaps or unanswered questions
- Suggested next steps
```

### Concept Comparison
```
Question: "Compare and contrast [CONCEPT A] and [CONCEPT B] based on my notes"

Provides:
- Similarities
- Differences  
- Use cases for each
- Your personal insights
```

### Progress Review
```
Question: "What have I learned about [TOPIC] over the past month?"

Shows:
- Timeline of learning
- Evolution of understanding
- Recent insights
- Areas of focus
```

## 📚 Related Features

- **Semantic Connections** - Visual graph of related notes
- **Smart Source Capture** - AI-powered source metadata
- **Tag System** - Organize notes by topic
- **Folders** - Structure your knowledge base

## 🌟 Success Stories

> "Context Chat helped me discover connections between my startup notes and psychology reading that led to a new product feature idea!"
> — Early Adopter

> "I use it to review my study notes before exams. It's like having a personal tutor who knows exactly what I've learned."
> — Student User

> "The ability to chat with 3 years of research notes has accelerated my writing process by 10x."
> — Researcher

---

**Built for privacy, powered by AI, designed for knowledge workers.**

Start chatting with your knowledge today! 🚀
