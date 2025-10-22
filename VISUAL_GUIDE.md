# 📸 Visual Guide - New Features

## 🔗 Knowledge Graph Visualization

### Opening the Knowledge Graph

```
┌─────────────────────────────────────────────┐
│  Dashboard                                  │
│                                             │
│  Press ⌘K                                   │
│                                             │
│  ┌───────────────────────────────────────┐ │
│  │  🔍 Search commands...               │ │
│  │                                       │ │
│  │  📄 Create New Note                  │ │
│  │  📁 Create New Folder                │ │
│  │  🏷️  Create New Tag                  │ │
│  │  🔍 Search Notes                     │ │
│  │  ⭐ View Favorites                   │ │
│  │  📊 Open Knowledge Graph      ← Type│ │
│  │  🤖 AI Assistant                     │ │
│  │  ⚙️  Settings                        │ │
│  └───────────────────────────────────────┘ │
└─────────────────────────────────────────────┘
```

### Knowledge Graph Interface

```
┌──────────────────────────────────────────────────────────────┐
│  📍 Knowledge Graph              🔄 ⭕ 🔲  🔍 100% 🔍  🎛️ ✕  │
│  42 notes · 138 connections                                  │
├──────────────────────────────────────────────────────────────┤
│  ┌─────────────┐                                             │
│  │ 🌟 Legend  │                                             │
│  │ ━ Strong   │                                             │
│  │ ━ Medium   │          ●─────────●                        │
│  │ ━ Weak     │         /│\       /│\                       │
│  └─────────────┘        ● │ ●───● │ ●                       │
│                          \│/     \│/                         │
│                           ●───●───●                          │
│                          /│\   │ /│\                         │
│                         ● │ ●─●─● │ ●                        │
│                          \│       │/                         │
│                           ●───────●                          │
│                                                              │
│  ┌─────────────────────────┐                                │
│  │ 📝 Machine Learning     │                                │
│  │ 🔗 12 connections       │                                │
│  │ 🏷️  AI, ML, Tech        │                                │
│  │                         │                                │
│  │ [Open Note]            │                                │
│  └─────────────────────────┘                                │
│                                                              │
│  💡 Click to select · Drag to pan · Scroll to zoom         │
│     Double-click to open note                               │
└──────────────────────────────────────────────────────────────┘
```

### Node Interactions

```
Normal Node:                Hovered Node:              Selected Node:
┌─────────────┐            ┌─────────────┐           ┌─────────────┐
│      5      │            │    ⭕ 5     │           │    ⚪ 5     │
│             │            │             │           │             │
│   Project   │ ─→ Hover ─→│   Project   │ ─→ Click→│   Project   │
│    Ideas    │            │    Ideas    │           │    Ideas    │
│             │            │             │           │             │
└─────────────┘            └─────────────┘           └─────────────┘
                                                     + Detail Panel
```

### Connection Types

```
Semantic Connections (Purple, Solid):
━━━━━━━━━━━━━━━━━  Strong (>60%)
━━━━━━━━━━━━━━━━━  Medium (40-60%)
━━━━━━━━━━━━━━━━━  Weak (<40%)

Tag Connections (Blue, Dashed):
╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌  Shared tags

Folder Connections (Green, Dotted):
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄  Same folder
```

---

## 🏷️ Tag Deletion Feature

### Tags View (Before Hover)

```
┌──────────────────────────────────────────────────────────┐
│  📊 Dashboard                                            │
│                                                          │
│  [All] [Favorites] [Recent] [Folders] [Tags] ← Selected │
│                                                          │
│  ┌──────────────┬──────────────┬──────────────┐        │
│  │ #         5  │ #         3  │ #         8  │        │
│  │ Project      │ AI           │ Research     │        │
│  │ Ideas        │              │              │        │
│  │ 12 notes     │ 7 notes      │ 15 notes     │        │
│  └──────────────┴──────────────┴──────────────┘        │
│                                                          │
│  ┌──────────────┬──────────────┬──────────────┐        │
│  │ #         2  │ #         1  │ #         0  │        │
│  │ Tutorial     │ Old-Project  │ Unused-Tag   │        │
│  │              │              │              │        │
│  │ 5 notes      │ 2 notes      │ 0 notes      │        │
│  └──────────────┴──────────────┴──────────────┘        │
└──────────────────────────────────────────────────────────┘
```

### Tags View (On Hover - Delete Button Appears)

```
┌──────────────────────────────────────────────────────────┐
│  📊 Dashboard                                            │
│                                                          │
│  [All] [Favorites] [Recent] [Folders] [Tags]            │
│                                                          │
│  ┌──────────────┬──────────────┬──────────────┐        │
│  │ #         5  │ #      🗑️  3  │ #         8  │        │
│  │ Project      │ AI       ↑   │ Research     │        │
│  │ Ideas        │         Delete │              │        │
│  │ 12 notes     │ 7 notes      │ 15 notes     │        │
│  └──────────────┴──────────────┴──────────────┘        │
│                     ↑                                    │
│                  Hovering                                │
└──────────────────────────────────────────────────────────┘
```

### Delete Confirmation Modal (Tag In Use)

```
┌────────────────────────────────────────────────────────────┐
│                       Background                           │
│                     (Blurred 80%)                          │
│                                                            │
│     ┌──────────────────────────────────────────┐          │
│     │                                           │          │
│     │              ┌─────────┐                 │          │
│     │              │   ⚠️    │                 │          │
│     │              └─────────┘                 │          │
│     │                                           │          │
│     │           Delete Tag?                    │          │
│     │                                           │          │
│     │  Are you sure you want to delete         │          │
│     │  the tag #ProjectIdeas?                  │          │
│     │                                           │          │
│     │  ┌─────────────────────────────────────┐ │          │
│     │  │ ⚠️ This tag is used in 12 notes.   │ │          │
│     │  │ It will be removed from all notes. │ │          │
│     │  └─────────────────────────────────────┘ │          │
│     │                                           │          │
│     │  This action cannot be undone.           │          │
│     │                                           │          │
│     │  ┌──────────┐  ┌────────────────────┐   │          │
│     │  │ Cancel   │  │ 🗑️  Delete Tag     │   │          │
│     │  └──────────┘  └────────────────────┘   │          │
│     │                                           │          │
│     └──────────────────────────────────────────┘          │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### Delete Confirmation Modal (Unused Tag)

```
┌────────────────────────────────────────────────────────────┐
│                       Background                           │
│                     (Blurred 80%)                          │
│                                                            │
│     ┌──────────────────────────────────────────┐          │
│     │                                           │          │
│     │              ┌─────────┐                 │          │
│     │              │   ⚠️    │                 │          │
│     │              └─────────┘                 │          │
│     │                                           │          │
│     │           Delete Tag?                    │          │
│     │                                           │          │
│     │  Are you sure you want to delete         │          │
│     │  the tag #UnusedTag?                     │          │
│     │                                           │          │
│     │  ┌─────────────────────────────────────┐ │          │
│     │  │ ℹ️  This tag is not used in any    │ │          │
│     │  │     notes.                          │ │          │
│     │  └─────────────────────────────────────┘ │          │
│     │                                           │          │
│     │  This action cannot be undone.           │          │
│     │                                           │          │
│     │  ┌──────────┐  ┌────────────────────┐   │          │
│     │  │ Cancel   │  │ 🗑️  Delete Tag     │   │          │
│     │  └──────────┘  └────────────────────┘   │          │
│     │                                           │          │
│     └──────────────────────────────────────────┘          │
│                                                            │
└────────────────────────────────────────────────────────────┘
```

### After Successful Deletion

```
┌──────────────────────────────────────────────────────────┐
│  📊 Dashboard                                            │
│                                                          │
│  ┌─────────────────────────────────────────────┐        │
│  │ ✅ 🗑️ Tag deleted successfully             │        │
│  └─────────────────────────────────────────────┘        │
│                                                          │
│  [All] [Favorites] [Recent] [Folders] [Tags]            │
│                                                          │
│  ┌──────────────┬──────────────┬──────────────┐        │
│  │ #         5  │ #         8  │ #         2  │        │
│  │ Project      │ Research     │ Tutorial     │        │
│  │ Ideas        │              │              │        │
│  │ 12 notes     │ 15 notes     │ 5 notes      │        │
│  └──────────────┴──────────────┴──────────────┘        │
│                                                          │
│  ┌──────────────┐         ← Tag removed!                │
│  │ #         1  │                                        │
│  │ Old-Project  │                                        │
│  │              │                                        │
│  │ 2 notes      │                                        │
│  └──────────────┘                                        │
└──────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Coding Guide

### Knowledge Graph

```
Node Colors:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Purple → Indigo Gradient      │  All nodes
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Connection Strength:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟢 Green     >60% similarity  │  Strong
🟡 Yellow    40-60%           │  Medium  
🟠 Orange    <40%             │  Weak
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Connection Type:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🟣 Purple    Solid            │  Semantic
🔵 Blue      Dashed           │  Tags
🟢 Green     Dotted           │  Folders
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

### Tag Deletion

```
UI Element Colors:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Delete Button:
  🔴 Red 400 on Red 500/10     │  Danger
  Hover: Red 500/20            │  Active

Warning Icon:
  🔴 Red 400 in Red 500/10     │  Alert

Warning Box:
  🟡 Yellow 200 text           │  Caution
  Yellow 500/10 background     │

Info Box:
  Gray 400 text                │  Neutral
  Gray 800/50 background       │
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 📱 Responsive Behavior

### Desktop (>1024px)

```
┌─────────────────────────────────────────────────────────┐
│  Sidebar (240px)  │  Main Content (Flexible)            │
│                   │                                      │
│  ┌─────────────┐  │  ┌────────────────────────────────┐│
│  │ Folders     │  │  │  Knowledge Graph (Full)        ││
│  │ Tags        │  │  │                                ││
│  └─────────────┘  │  │  Interactive canvas with all   ││
│                   │  │  controls visible               ││
│                   │  │                                ││
│                   │  └────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
```

### Tablet (768-1024px)

```
┌─────────────────────────────────────────────────────────┐
│  Sidebar      │  Main Content                           │
│  (Collapsible)│                                          │
│               │  ┌────────────────────────────────────┐ │
│               │  │  Knowledge Graph                   │ │
│               │  │  (Touch optimized)                 │ │
│               │  └────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Mobile (<768px)

```
┌──────────────────────────┐
│  Header                  │
├──────────────────────────┤
│  ⚠️ Desktop Recommended  │
│                          │
│  Knowledge Graph         │
│  requires larger screen  │
│                          │
│  Use ⌘K for quick access│
│  on desktop              │
└──────────────────────────┘
```

---

## ⌨️ Keyboard Shortcuts

### Knowledge Graph

```
┌────────────────────────────────────────┐
│  Shortcut      │  Action              │
├────────────────┼──────────────────────┤
│  ⌘K → "graph" │  Open Knowledge Graph│
│  Esc           │  Close Graph         │
│  Scroll        │  Zoom In/Out         │
│  Click + Drag  │  Pan Canvas          │
│  Click         │  Select Node         │
│  Double-Click  │  Open Note           │
│  Space         │  Reset View (future) │
└────────────────────────────────────────┘
```

### Tag Management

```
┌────────────────────────────────────────┐
│  Shortcut      │  Action              │
├────────────────┼──────────────────────┤
│  Hover + Click │  Delete Tag          │
│  Enter         │  Confirm Delete      │
│  Esc           │  Cancel Delete       │
│  ⌘K → "tag"   │  Create New Tag      │
└────────────────────────────────────────┘
```

---

## 🔄 State Flow Diagrams

### Knowledge Graph Opening Flow

```
User Action          System State              UI State
───────────────────────────────────────────────────────
Press ⌘K        →   showCommandPalette=true  →  Palette Opens
Type "graph"    →   Filter commands          →  Show Graph Cmd
Press Enter     →   onOpenKnowledgeGraph()   →  Command Closes
                    showKnowledgeGraph=true  →  Modal Opens
                    Load first note ID       →  Show Loading
API Call        →   Fetch connections        →  Show Graph
Success         →   Render nodes/edges       →  Interactive
Click Node      →   setSelectedNode()        →  Show Details
Double-Click    →   router.push()            →  Navigate
                    showKnowledgeGraph=false →  Modal Closes
```

### Tag Deletion Flow

```
User Action          System State              UI State
───────────────────────────────────────────────────────
Hover Tag       →   CSS :hover               →  Show Delete Btn
Click Delete    →   setTagToDelete(tag)      →  Store Tag
                    showDeleteTagModal=true  →  Modal Opens
View Modal      →   Calculate usage count    →  Show Count
                    Show warning/info        →  Display Info
Click Delete    →   handleDeleteTag(id)      →  Show Loading
Delete Relations →  DELETE note_tags         →  Processing
Delete Tag      →   DELETE tags              →  Processing
Update State    →   setTags(filtered)        →  Update UI
Reload Data     →   loadNotes(), loadStats() →  Refresh
Close Modal     →   showDeleteTagModal=false →  Modal Closes
Show Toast      →   addToast('success')      →  Show Feedback
```

---

## 🎯 User Journey Maps

### Discovering Connected Notes

```
1. User has many notes
   ↓
2. Opens Command Palette (⌘K)
   ↓
3. Types "knowledge graph"
   ↓
4. Sees semantic connections
   ↓
5. Hovers over interesting node
   ↓
6. Clicks to see details
   ↓
7. Discovers related note
   ↓
8. Double-clicks to open
   ↓
9. Reads related content
   ↓
10. Creates new connection!
```

### Cleaning Up Tags

```
1. User has many tags
   ↓
2. Some tags are unused
   ↓
3. Navigates to Tags view
   ↓
4. Sees tag with 0 notes
   ↓
5. Hovers over tag card
   ↓
6. Sees delete button
   ↓
7. Clicks delete
   ↓
8. Reviews confirmation
   ↓
9. Sees "not used in any notes"
   ↓
10. Confidently deletes
    ↓
11. Tag removed!
```

---

## 💡 Pro Tips Visualized

### Knowledge Graph

```
Tip #1: Use filters to focus
┌────────────────────────────┐
│ [✓] Semantic               │  Show only AI connections
│ [✗] Tags                   │  Hide tag connections
│ [✗] Folders                │  Hide folder connections
└────────────────────────────┘
Result: Clean view of AI-detected relationships

Tip #2: Switch layouts
Force → Circle → Grid
  ●──●     ●●●     ●●●
 ●  ●     ●   ●    ●●●
  ●──●     ●●●     ●●●
Dynamic  Overview  Clean
```

### Tag Deletion

```
Tip #1: Check usage first
┌────────────────────┐
│ #ProjectIdeas   12 │ ← Many notes = Important
│ 24 notes           │   Review before deleting
└────────────────────┘

┌────────────────────┐
│ #temp           0  │ ← No notes = Safe to delete
│ 0 notes            │   Clean up freely!
└────────────────────┘

Tip #2: Bulk cleanup
1. Sort by usage count
2. Delete all 0-note tags
3. Review 1-note tags
4. Keep active tags
```

---

## 🚀 Quick Start Cheat Sheet

### Knowledge Graph - 3 Steps

```
┌─────────────────────────────────────┐
│  Step 1: ⌘K                        │
│  Step 2: Type "graph"               │
│  Step 3: Press Enter                │
│                                     │
│  Now: Explore connections!          │
└─────────────────────────────────────┘
```

### Tag Deletion - 3 Steps

```
┌─────────────────────────────────────┐
│  Step 1: Go to Tags tab            │
│  Step 2: Hover & click 🗑️          │
│  Step 3: Confirm deletion           │
│                                     │
│  Done: Tag removed!                 │
└─────────────────────────────────────┘
```

---

**Visual Guide Complete! 🎨**

These diagrams should help you understand exactly how the new features look and work!
