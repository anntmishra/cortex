# 🎨 Cortex Chrome Extension - Visual Guide

## Extension Screens Overview

### 1. Loading Screen
```
┌─────────────────────────────────┐
│                                 │
│         [Spinning Icon]         │
│                                 │
│    Connecting to Cortex...     │
│                                 │
└─────────────────────────────────┘
```
- Shows when extension is initializing
- Animated spinner with Cortex colors
- Brief loading state

---

### 2. Login Screen (First Time)
```
┌─────────────────────────────────┐
│                                 │
│        🔷 Cortex Logo          │
│       (Purple Gradient)         │
│                                 │
│     Welcome to Cortex          │
│  Sign in to start capturing    │
│     knowledge                   │
│                                 │
│   ┌─────────────────────┐     │
│   │ 🔓 Sign in to Cortex │     │
│   └─────────────────────┘     │
│                                 │
└─────────────────────────────────┘
```
- Beautiful purple/indigo gradient logo
- Floating animation on logo
- Prominent sign-in button
- Clean, welcoming design

---

### 3. Main Screen (After Login)

```
┌─────────────────────────────────┐
│ 🔷 Cortex Capture        ⚙️   │
│ Current Page Title...           │
├─────────────────────────────────┤
│ ┌───────────────────────────┐  │
│ │ [favicon] Website Title    🔍│ │
│ │ example.com                 │ │
│ └───────────────────────────┘  │
│                                 │
│ QUICK CAPTURE                   │
│ ┌──────────┬──────────┐        │
│ │ 📝       │ 📄       │        │
│ │Selection │Full Page │        │
│ │Capture   │Capture   │        │
│ │selected  │entire    │        │
│ │text      │article   │        │
│ └──────────┴──────────┘        │
│ ┌──────────┬──────────┐        │
│ │ 📸       │ 🔗       │        │
│ │Screenshot│Link      │        │
│ │Capture   │Save as   │        │
│ │visual    │reference │        │
│ └──────────┴──────────┘        │
│                                 │
│ 🤖 AI-POWERED                   │
│ ┌────────┬────────┬────────┐   │
│ │Summarize│Key Pts │Auto Tag│   │
│ └────────┴────────┴────────┘   │
│                                 │
│ RECENT CAPTURES                 │
│ ┌───────────────────────────┐  │
│ │ 📝 Selection from...      │  │
│ │    2m ago                  │  │
│ ├───────────────────────────┤  │
│ │ 📄 Article about...       │  │
│ │    1h ago                  │  │
│ └───────────────────────────┘  │
│                                 │
│ ┌──────────┬──────────┐        │
│ │📊Dashboard│🔄 Sync   │        │
│ └──────────┴──────────┘        │
└─────────────────────────────────┘
```

**Features visible:**
- Header with logo, page title, settings button
- Page info card with favicon and URL
- 4 capture mode buttons (2x2 grid)
- 3 AI feature buttons
- Recent captures list with icons and timestamps
- Footer with Dashboard and Sync buttons

---

### 4. Settings Panel

```
┌─────────────────────────────────┐
│ ← Settings                      │
├─────────────────────────────────┤
│                                 │
│ CORTEX SERVER                   │
│ ┌─────────────────────────┐    │
│ │ https://cortex.app      │    │
│ └─────────────────────────┘    │
│                                 │
│ DEFAULT FOLDER                  │
│ ┌─────────────────────────┐    │
│ │ Select folder...    ▼   │    │
│ └─────────────────────────┘    │
│                                 │
│ ○═══════════════○               │
│ Auto-generate tags         ✓    │
│                                 │
│ ○═══════════════○               │
│ Auto-connect similar notes ✓    │
│                                 │
│ ○═══════════════○               │
│ Always save source URL     ✓    │
│                                 │
│ ┌─────────────────────────┐    │
│ │ 🚪 Sign Out             │    │
│ └─────────────────────────┘    │
│                                 │
└─────────────────────────────────┘
```

**Features:**
- Back button returns to main screen
- Server URL configuration
- Default folder selection
- Toggle switches with smooth animations
- Sign out button with warning color
- All settings auto-save on change

---

## 🌐 In-Page Elements

### Selection Tooltip (Appears on text selection)

```
Selected text on webpage...
           ↑
    ┌──────────────┐
    │ 🔷 Capture   │ ← Floating button
    └──────────────┘
```

- Appears above selected text
- Purple gradient button
- Click to capture selection
- Auto-hides when clicking elsewhere

---

### Toast Notification (Bottom right)

```
                    ┌────────────────────┐
                    │ ✓ Selection captured! │
                    └────────────────────┘
```

- Slides up from bottom right
- Green border for success
- Red border for errors
- Auto-dismisses after 3 seconds
- Smooth fade in/out animations

---

## 🎨 Color Scheme

### Primary Colors
```
Background Primary:    #0a0a0f (Dark)
Background Secondary:  #12121a (Card backgrounds)
Background Tertiary:   #1a1a28 (Hover states)

Indigo:               #6366f1 (Primary accent)
Purple:               #8b5cf6 (Secondary accent)

Text Primary:         #ffffff (White)
Text Secondary:       #a1a1aa (Gray)
Text Tertiary:        #71717a (Light gray)

Border:               #27272a (Subtle)
Success:              #10b981 (Green)
Error:                #ef4444 (Red)
```

### Gradients
```css
Button Gradient:      linear-gradient(135deg, #4f46e5, #7c3aed)
Logo Gradient:        linear-gradient(135deg, #6366f1, #8b5cf6)
AI Feature Background: rgba(99, 102, 241, 0.1) to rgba(139, 92, 246, 0.1)
```

---

## 📐 Layout Specifications

### Popup Dimensions
- Width: `380px`
- Min Height: `500px`
- Max Height: `600px`
- Border Radius: `12px` (cards), `8px` (buttons)

### Typography
- Font Family: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto'`
- Base Font Size: `14px`
- Headings: `16px` (bold)
- Small Text: `12px` (timestamps, labels)

### Spacing
- Padding: `16px` (sections)
- Gap: `8px` (between elements), `12px` (between sections)
- Border Width: `1px`

### Animations
- Transition Duration: `0.2s` (hover effects)
- Easing: `ease` (default), `ease-in-out` (complex)
- Spinner: `1s linear infinite`

---

## 🖱️ Interactive States

### Buttons

**Normal State:**
```
┌──────────┐
│ Capture  │  Background: #1a1a28
└──────────┘  Border: #27272a
```

**Hover State:**
```
┌──────────┐
│ Capture  │  Background: #1f1f2e
└──────────┘  Border: #6366f1
              Transform: translateY(-2px)
              Glow: 0 0 12px rgba(99, 102, 241, 0.2)
```

**Active State:**
```
┌──────────┐
│ Capture  │  Transform: translateY(0)
└──────────┘
```

### Toggle Switches

**Off:**
```
○═══════════════○  Background: #1a1a28
                  Knob: #71717a (left)
```

**On:**
```
●═══════════════○  Background: Purple gradient
                  Knob: White (right)
```

---

## 🌟 Special Effects

### Floating Animation (Logo)
```
keyframes float {
  0%, 100%: translateY(0px)
  50%:      translateY(-10px)
}
Duration: 3s ease-in-out infinite
```

### Spin Animation (Loading)
```
keyframes spin {
  to: rotate(360deg)
}
Duration: 1s linear infinite
```

### Slide Up (Toast)
```
keyframes slideUp {
  from: translateY(100px), opacity: 0
  to:   translateY(0), opacity: 1
}
Duration: 0.3s ease
```

### Pulse (Highlight)
```
keyframes pulse {
  0%, 100%: outline-color: #6366f1
  50%:      outline-color: #8b5cf6
}
Duration: 1s ease infinite
```

---

## 📱 Responsive Behavior

### Scrollable Content
- Main popup body: Scrollable if content exceeds max height
- Recent captures list: Scrollable with max height 200px
- Custom scrollbar styling (dark theme)

### Overflow Handling
- Text overflow: Ellipsis (...)
- Long URLs: Truncated with ellipsis
- Long titles: Word wrap or ellipsis

---

## 🎭 Context Menu (Right-Click)

```
Right-click selected text:
┌──────────────────────────┐
│ Copy                     │
│ Search Google            │
│ ──────────────────────── │
│ Capture to Cortex    🔷  │ ← Our option
└──────────────────────────┘

Right-click link:
┌──────────────────────────┐
│ Open in new tab          │
│ Copy link address        │
│ ──────────────────────── │
│ Save Link to Cortex  🔷  │ ← Our option
└──────────────────────────┘

Right-click image:
┌──────────────────────────┐
│ Open image in new tab    │
│ Save image as...         │
│ ──────────────────────── │
│ Save Image to Cortex 🔷  │ ← Our option
└──────────────────────────┘
```

---

## 🔔 Notifications

### Chrome Notification (System)
```
┌────────────────────────────┐
│ 🔷 Cortex                  │
│                            │
│ Selection captured!        │
│                            │
│ Just now                   │
└────────────────────────────┘
```

### In-Page Toast
```
Bottom right of webpage:

┌─────────────────────────┐
│ ✓ Selection captured to │
│   Cortex!               │
└─────────────────────────┘
```

---

## 🎯 Icon Variations

### Toolbar Icon (16x16)
- Small, simplified version
- Clear even at tiny size
- Recognizable hexagon shape

### Extension Management (48x48)
- Medium detail
- Visible gradient
- Node connections visible

### Chrome Web Store (128x128)
- Full detail
- Beautiful gradient
- All elements visible
- Drop shadow for depth

---

## 🌈 Accessibility

### Color Contrast
- White text on dark backgrounds: WCAG AAA
- Interactive elements: Clear focus states
- Error states: Red borders + text

### Keyboard Navigation
- Tab through all interactive elements
- Enter/Space activate buttons
- Esc closes popup
- Shortcuts customizable

### Screen Readers
- Proper ARIA labels
- Semantic HTML structure
- Alt text for icons

---

## 🎬 Animation Timeline

**Extension Opens (0-300ms):**
1. Fade in background (0-100ms)
2. Slide in content (100-200ms)
3. Appear buttons with stagger (200-300ms)

**Hover Effects (instant):**
- Transform: translateY(-2px) in 200ms
- Border color change: 200ms
- Shadow glow appears: 200ms

**Capture Action:**
1. Button press animation (100ms)
2. API call (background)
3. Toast appears (300ms slide up)
4. Toast stays (3s)
5. Toast dismisses (300ms fade out)

---

## 💻 Browser Compatibility

### Tested On
- ✅ Chrome 88+
- ✅ Edge 88+
- ✅ Brave
- ✅ Opera
- ⚠️ Firefox (requires Manifest V2 version)
- ❌ Safari (different extension system)

### Display Compatibility
- ✅ Standard (1x) displays
- ✅ Retina (2x) displays
- ✅ 4K displays
- ✅ Dark mode (native)
- ✅ Light mode (works but designed for dark)

---

This visual guide shows exactly how the extension looks and behaves. Every screen is carefully designed to match Cortex's branding with smooth animations and intuitive interactions! 🎨✨
