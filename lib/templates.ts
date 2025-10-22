export interface NoteTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'productivity' | 'learning' | 'personal' | 'technical';
  content: string;
  tags?: string[];
  color: string;
}

export const noteTemplates: NoteTemplate[] = [
  {
    id: 'meeting-notes',
    name: 'Meeting Notes',
    description: 'Structure for team meetings and discussions',
    icon: '📋',
    category: 'productivity',
    color: '#6366f1',
    tags: ['meeting', 'work'],
    content: `# Meeting Notes

## 📅 Meeting Details
**Date:** ${new Date().toLocaleDateString()}
**Time:** 
**Attendees:** 
**Location:** 

## 🎯 Agenda
1. 
2. 
3. 

## 📝 Discussion Points
- 

## ✅ Action Items
- [ ] 
- [ ] 
- [ ] 

## 🔄 Next Steps
- 

## 💡 Key Takeaways
- 

---
*Notes captured with Cortex*`
  },
  {
    id: 'daily-journal',
    name: 'Daily Journal',
    description: 'Reflect on your day and track progress',
    icon: '📔',
    category: 'personal',
    color: '#8b5cf6',
    tags: ['journal', 'daily'],
    content: `# Daily Journal - ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}

## 🌅 Morning Reflection
**How I'm feeling:** 
**Today's intention:** 

## 🎯 Goals for Today
- [ ] 
- [ ] 
- [ ] 

## 📖 What Happened Today
### Work/Productivity


### Personal/Life


## 💡 Learnings & Insights


## 🙏 Gratitude
Three things I'm grateful for:
1. 
2. 
3. 

## 🌙 Evening Reflection
**What went well:** 

**What could be better:** 

**Tomorrow I will:** 

---
*Daily reflection with Cortex*`
  },
  {
    id: 'book-summary',
    name: 'Book Summary',
    description: 'Capture key insights from books',
    icon: '📚',
    category: 'learning',
    color: '#ec4899',
    tags: ['book', 'reading', 'summary'],
    content: `# 📚 Book Summary

## Book Information
**Title:** 
**Author:** 
**Year Published:** 
**Genre:** 
**Pages:** 
**Reading Status:** 📖 In Progress / ✅ Completed

## ⭐ Overall Rating
Rating: ⭐⭐⭐⭐⭐ (0/5)

## 📝 Summary
### One-Sentence Summary


### Main Themes
1. 
2. 
3. 

## 💡 Key Insights & Takeaways
1. 

2. 

3. 

## 📌 Favorite Quotes
> "Quote here" - Page #

> "Quote here" - Page #

## 🎯 How I'll Apply This
**Actionable takeaways:**
- [ ] 
- [ ] 
- [ ] 

## 🔗 Related Ideas
- Connection to other books/concepts:


## 🤔 Questions & Thoughts


---
*Book notes with Cortex*`
  },
  {
    id: 'project-plan',
    name: 'Project Planning',
    description: 'Plan and track project progress',
    icon: '🎯',
    category: 'productivity',
    color: '#10b981',
    tags: ['project', 'planning', 'work'],
    content: `# 🚀 Project Plan

## Project Overview
**Project Name:** 
**Start Date:** ${new Date().toLocaleDateString()}
**Target Completion:** 
**Status:** 🟡 Planning / 🟢 In Progress / 🔴 Blocked / ✅ Complete

## 🎯 Objectives
**Goal:** 

**Success Criteria:**
- 
- 
- 

## 📋 Phases & Tasks
### Phase 1: 
- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

### Phase 2: 
- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

### Phase 3: 
- [ ] Task 1
- [ ] Task 2
- [ ] Task 3

## 👥 Team & Responsibilities
| Name | Role | Responsibilities |
|------|------|-----------------|
|      |      |                 |

## 📊 Resources Needed
- 
- 
- 

## ⚠️ Risks & Mitigation
| Risk | Impact | Mitigation Strategy |
|------|--------|-------------------|
|      |        |                   |

## 🎉 Milestones
- [ ] Milestone 1 - Date
- [ ] Milestone 2 - Date
- [ ] Milestone 3 - Date

## 📝 Notes & Updates


---
*Project managed with Cortex*`
  },
  {
    id: 'code-snippet',
    name: 'Code Snippet',
    description: 'Save and document code snippets',
    icon: '💻',
    category: 'technical',
    color: '#06b6d4',
    tags: ['code', 'programming', 'snippet'],
    content: `# 💻 Code Snippet

## Overview
**Language/Framework:** 
**Use Case:** 
**Date Added:** ${new Date().toLocaleDateString()}

## 📝 Description
What this code does:


## 💡 Code
\`\`\`javascript
// Your code here

\`\`\`

## 🔧 Dependencies
- 
- 

## 🚀 Usage Example
\`\`\`javascript
// How to use this snippet

\`\`\`

## ⚙️ Configuration
Any setup or config needed:


## 📚 References
- Documentation: 
- Tutorial: 
- Stack Overflow: 

## 💭 Notes & Gotchas
- 
- 

## 🏷️ Tags
#code #snippet

---
*Code saved with Cortex*`
  },
  {
    id: 'research-notes',
    name: 'Research Notes',
    description: 'Organize research and findings',
    icon: '🔬',
    category: 'learning',
    color: '#f59e0b',
    tags: ['research', 'study', 'academic'],
    content: `# 🔬 Research Notes

## Research Topic
**Subject:** 
**Date:** ${new Date().toLocaleDateString()}
**Research Question:** 

## 🎯 Purpose & Objectives


## 📖 Sources
1. **Source 1**
   - Author/URL: 
   - Key Points: 
   
2. **Source 2**
   - Author/URL: 
   - Key Points: 

3. **Source 3**
   - Author/URL: 
   - Key Points: 

## 💡 Key Findings
### Finding 1


### Finding 2


### Finding 3


## 📊 Data & Evidence
- 
- 
- 

## 🤔 Analysis & Interpretation


## ✅ Conclusions


## ❓ Questions for Further Research
1. 
2. 
3. 

## 🔗 Related Topics & Connections


## 📚 Bibliography
- 
- 
- 

---
*Research organized with Cortex*`
  },
  {
    id: 'weekly-review',
    name: 'Weekly Review',
    description: 'Reflect on your week and plan ahead',
    icon: '📅',
    category: 'personal',
    color: '#a855f7',
    tags: ['review', 'weekly', 'reflection'],
    content: `# 📅 Weekly Review

## Week of ${new Date().toLocaleDateString()}

## 🎯 Last Week's Goals
- [ ] Goal 1
- [ ] Goal 2
- [ ] Goal 3

**Completion Rate:** 0/3

## 🏆 Wins & Achievements
1. 
2. 
3. 

## 📚 What I Learned This Week


## 😓 Challenges & Obstacles
**Challenge:** 
**How I handled it:** 

**Challenge:** 
**How I handled it:** 

## 📊 Time Spent On
| Activity | Hours | Notes |
|----------|-------|-------|
| Work     |       |       |
| Learning |       |       |
| Personal |       |       |
| Health   |       |       |

## 💡 Insights & Reflections


## 🎯 Goals for Next Week
1. [ ] 
2. [ ] 
3. [ ] 
4. [ ] 
5. [ ] 

## 🔄 Habits to Focus On
- [ ] 
- [ ] 
- [ ] 

## 🙏 Gratitude
This week I'm grateful for:
1. 
2. 
3. 

---
*Weekly review with Cortex*`
  },
  {
    id: 'idea-capture',
    name: 'Idea Capture',
    description: 'Quick capture for random ideas',
    icon: '💡',
    category: 'personal',
    color: '#eab308',
    tags: ['idea', 'brainstorm', 'creative'],
    content: `# 💡 Idea

## The Idea
**In one sentence:** 


## 📝 Detailed Description


## 💭 Why This Matters


## 🎯 Potential Applications
1. 
2. 
3. 

## 🔧 How to Execute
**Step 1:** 

**Step 2:** 

**Step 3:** 

## 🤔 Challenges & Solutions
**Challenge:** 
**Solution:** 

## 🔗 Related Ideas
- 
- 

## ⏰ Next Actions
- [ ] 
- [ ] 
- [ ] 

## 📊 Priority
Priority: 🔴 High / 🟡 Medium / 🟢 Low

---
*Idea captured with Cortex*`
  },
  {
    id: 'blank',
    name: 'Blank Note',
    description: 'Start from scratch',
    icon: '📄',
    category: 'productivity',
    color: '#6b7280',
    tags: [],
    content: ''
  }
];

export function getTemplateById(id: string): NoteTemplate | undefined {
  return noteTemplates.find(template => template.id === id);
}

export function getTemplatesByCategory(category: NoteTemplate['category']): NoteTemplate[] {
  return noteTemplates.filter(template => template.category === category);
}

export const templateCategories = [
  { id: 'all', name: 'All Templates', icon: '📚' },
  { id: 'productivity', name: 'Productivity', icon: '⚡' },
  { id: 'learning', name: 'Learning', icon: '🎓' },
  { id: 'personal', name: 'Personal', icon: '✨' },
  { id: 'technical', name: 'Technical', icon: '🔧' },
] as const;
