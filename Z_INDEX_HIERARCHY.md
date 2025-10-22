# Z-Index Hierarchy

This document outlines the z-index layering system used throughout the Cortex application to ensure proper stacking order of UI elements.

## Z-Index Values

### Highest Priority (Top Layer)
- **Loading Screen**: `z-[9999]`
  - Location: `components/LoadingScreen.tsx`
  - Purpose: Full-screen loading animation that should cover everything when active
  - Note: Only visible during initial page load, controlled by `showLoading` state

### High Priority (Notifications & Modals)
- **Toast Notifications**: `z-[200]`
  - Location: `components/Toast.tsx`
  - Purpose: Success/error/warning/info notifications
  - Positioned: Fixed bottom-right corner

- **Folder Creation Modal**: `z-[150]`
  - Location: `components/FolderManager.tsx`
  - Purpose: Create/edit folder modal
  - Positioned: Fixed overlay with backdrop

- **Note Editor Modal**: `z-[150]`
  - Location: `components/NoteEditor.tsx`
  - Purpose: Create folder modal in note editor
  - Positioned: Fixed overlay with backdrop

- **Command Palette**: `z-[100]`
  - Location: `components/CommandPalette.tsx`
  - Purpose: Global command search (⌘K)
  - Positioned: Fixed overlay with backdrop

### Medium Priority (Dropdowns & Overlays)
- **User Menu Dropdown**: `z-50`
  - Location: `app/dashboard/DashboardClient.tsx`
  - Purpose: User profile menu in header
  - Positioned: Absolute, attached to user avatar button

- **FAB (Floating Action Button)**: `z-50`
  - Location: `app/dashboard/DashboardClient.tsx`
  - Purpose: Mobile quick action button
  - Positioned: Fixed bottom-right (mobile only)

### Standard Priority (Navigation)
- **Header**: `z-40`
  - Location: `app/dashboard/DashboardClient.tsx`, `components/Header.tsx`
  - Purpose: Sticky navigation header
  - Positioned: Sticky top

- **Sidebar**: `z-10` (default, no explicit z-index)
  - Location: `app/dashboard/DashboardClient.tsx`
  - Purpose: Folder navigation and quick actions
  - Positioned: Sticky with top offset

### Background Layer
- **Background Decorations**: `-z-10`
  - Location: `app/dashboard/DashboardClient.tsx`
  - Purpose: Animated gradient blobs
  - Positioned: Fixed, behind all content

## Usage Guidelines

1. **Never use arbitrary z-index values** - Always refer to this hierarchy
2. **Loading screen should be conditional** - Wrap in `{showLoading && <LoadingScreen />}`
3. **Modals and overlays** - Use z-[100] or higher
4. **Dropdowns and tooltips** - Use z-50
5. **Navigation elements** - Use z-40 to z-10
6. **Background effects** - Use negative z-index values

## Common Issues & Solutions

### Issue: Element appears behind header
**Solution**: Ensure the element has z-index lower than 40, or if it needs to be on top, use z-50+

### Issue: Dropdown menu hidden
**Solution**: Make sure parent container doesn't have `overflow: hidden` and dropdown has appropriate z-index (z-50)

### Issue: Loading screen won't disappear
**Solution**: Verify the component is wrapped with conditional rendering: `{showLoading && <LoadingScreen />}`

### Issue: Toast notifications not visible
**Solution**: Toast container should have z-[200], ensure no parent has higher z-index

## Component Z-Index Reference

| Component | Z-Index | Location | Type |
|-----------|---------|----------|------|
| LoadingScreen | 9999 | components/LoadingScreen.tsx | Fixed |
| ToastContainer | 200 | components/Toast.tsx | Fixed |
| FolderModal | 150 | components/FolderManager.tsx | Fixed |
| NoteEditorModal | 150 | components/NoteEditor.tsx | Fixed |
| CommandPalette | 100 | components/CommandPalette.tsx | Fixed |
| UserMenuDropdown | 50 | app/dashboard/DashboardClient.tsx | Absolute |
| FAB Button | 50 | app/dashboard/DashboardClient.tsx | Fixed |
| Dashboard Header | 40 | app/dashboard/DashboardClient.tsx | Sticky |
| Landing Header | 50 | components/Header.tsx | Fixed |
| Background | -10 | app/dashboard/DashboardClient.tsx | Fixed |

## Last Updated
October 21, 2025
