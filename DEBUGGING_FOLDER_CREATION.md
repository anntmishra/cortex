# Debugging Guide: New Folder Not Working

## Quick Diagnosis Steps

Follow these steps to identify why the "New Folder" button isn't working:

### Step 1: Open Browser Console
1. **Open the app** in your browser: `http://localhost:3001`
2. **Open DevTools**: Press `F12` or `Cmd+Option+I` (Mac) / `Ctrl+Shift+I` (Windows)
3. **Go to Console tab**

### Step 2: Click "New Folder" Button
1. In the dashboard sidebar, scroll to "Folders" section
2. Click the **"New Folder"** button at the bottom
3. Watch the console for these messages:

```
Expected console output:
✓ "New Folder button clicked"
✓ "showCreateModal set to: true"
✓ "Modal state changed - showCreateModal: true editingFolder: null"
```

### Step 3: Check What's Happening

#### ✅ **SCENARIO A: Button Click Works**
If you see the console logs:
- ✅ Button is responding
- ✅ State is updating
- ❌ Modal not appearing

**Likely Issue**: CSS or z-index problem

**Solution**:
1. Press `F12` → Elements tab
2. Look for `div` with class `fixed inset-0 z-[150]`
3. If found but not visible:
   - Check `display` property
   - Check `opacity` property
   - Check if hidden behind another element
4. If not found at all:
   - React rendering issue
   - Check React DevTools

#### ❌ **SCENARIO B: No Console Logs**
If you don't see "New Folder button clicked":
- ❌ Button click not registering

**Likely Issue**: Button blocked or event prevented

**Solution**:
1. Right-click "New Folder" button
2. Select "Inspect Element"
3. Check if button is actually clickable:
   - Look for `pointer-events: none`
   - Check if another element is on top
   - Verify button is not disabled

#### 📝 **SCENARIO C: Modal Opens But Create Fails**
If modal appears but folder doesn't create:
- ✅ UI works
- ❌ Database operation failing

Watch for these console logs when clicking "Create":
```
Expected:
✓ "Creating folder: [name] with color: [color]"
✓ "User authenticated: [user-id]"
✓ "Folder created successfully: [data]"

Errors:
✗ "Folder name is empty"
✗ "Auth error: ..."
✗ "No user found"
✗ "Database error: ..."
```

### Step 4: Common Issues & Fixes

#### Issue 1: "User not authenticated"
**Console shows**: `"No user found"` or `"Auth error"`

**Fix**:
```bash
1. Check if you're logged in
2. Refresh the page
3. Log out and log back in
4. Clear browser cache and cookies
```

#### Issue 2: "Database error: permission denied"
**Console shows**: Database error with permission/RLS message

**Fix**:
Check Supabase policies are correct:
```sql
-- Run in Supabase SQL Editor
SELECT * FROM policies WHERE tablename = 'folders';
```

Should see policy: `"Users can create own folders"`

#### Issue 3: Modal not visible
**Console shows**: Modal state = true, but nothing on screen

**Fix**:
```javascript
// In DevTools Console, run:
document.querySelector('.z-\\[150\\]')?.style.zIndex = '99999'
```

If modal suddenly appears, it's a z-index issue.

#### Issue 4: Button doesn't respond
**Console shows**: Nothing when clicking button

**Fix**:
```javascript
// In DevTools Console, run:
document.querySelector('button')?.style.pointerEvents = 'auto'
```

Check if this makes it clickable.

## Advanced Debugging

### Check React State
1. Install **React DevTools** extension
2. Open DevTools → Components tab
3. Find `FolderManager` component
4. Check hooks:
   - `showCreateModal` should be `false` initially
   - `showCreateModal` should be `true` after clicking
   - `newFolderName` should update as you type
   - `selectedColor` should update when selecting color

### Check Network Requests
1. DevTools → Network tab
2. Click "New Folder" button
3. Type name → Click "Create"
4. Look for POST request to `/rest/v1/folders`
5. Check request payload:
```json
{
  "name": "Your Folder Name",
  "color": "#6366f1",
  "user_id": "uuid-here"
}
```
6. Check response:
   - **201 Created** = Success ✓
   - **400/401/403** = Auth/Permission error ✗
   - **500** = Server error ✗

### Check Database
1. Open Supabase Dashboard
2. Go to Table Editor → `folders`
3. Try manual insert:
```sql
INSERT INTO folders (name, color, user_id)
VALUES ('Test Folder', '#6366f1', 'your-user-id-here');
```
4. If this fails, RLS policies are wrong
5. If this works, issue is in the frontend code

## Manual Testing Checklist

Run through this complete test:

### Test 1: Button Click
- [ ] Click "New Folder" button
- [ ] Console shows "New Folder button clicked"
- [ ] Modal appears on screen
- [ ] Backdrop is blurred
- [ ] Form is centered

### Test 2: Modal Interaction
- [ ] Can type in folder name field
- [ ] Can select different colors
- [ ] Selected color has white ring
- [ ] "Create" button enabled when name entered
- [ ] "Create" button disabled when name empty

### Test 3: Folder Creation
- [ ] Type "Test Folder"
- [ ] Select a color
- [ ] Click "Create" button
- [ ] Console shows creation logs
- [ ] Modal closes
- [ ] Folder appears in sidebar
- [ ] Folder has correct color
- [ ] Folder shows "(0)" note count

### Test 4: Error Handling
- [ ] Try creating with empty name
- [ ] Should show validation
- [ ] Try creating while logged out
- [ ] Should show auth error
- [ ] Network disconnected → Should show error alert

## Code Changes Made

To help debug, I added extensive logging:

### Button Click Logging
```typescript
onClick={(e) => {
  e.stopPropagation();
  console.log('New Folder button clicked'); // ← NEW
  setShowCreateModal(true);
  console.log('showCreateModal set to:', true); // ← NEW
}}
```

### Modal State Logging
```typescript
useEffect(() => {
  console.log('Modal state changed - showCreateModal:', showCreateModal, 'editingFolder:', editingFolder);
}, [showCreateModal, editingFolder]);
```

### Creation Process Logging
```typescript
const handleCreate = async () => {
  console.log('Creating folder:', newFolderName, 'with color:', selectedColor);
  // ... user auth
  console.log('User authenticated:', user.id);
  // ... database insert
  console.log('Folder created successfully:', data);
}
```

## What To Send Me

If it's still not working, send me:

1. **Console Output** (copy/paste everything from console)
2. **Network Tab** (screenshot of POST request and response)
3. **Supabase Logs** (from Supabase Dashboard → Logs)
4. **What you see** (screenshot or description)
5. **Browser & OS** (e.g., Chrome on Mac)

## Quick Fixes to Try

### Fix 1: Clear Everything
```bash
# Clear browser cache
# Then:
npm run dev
```

### Fix 2: Reset Database Policies
```sql
-- In Supabase SQL Editor
DROP POLICY IF EXISTS "Users can create own folders" ON folders;

CREATE POLICY "Users can create own folders" ON folders
  FOR INSERT WITH CHECK (auth.uid() = user_id);
```

### Fix 3: Reinstall Dependencies
```bash
cd cortex
rm -rf node_modules
rm package-lock.json
npm install
npm run dev
```

### Fix 4: Check Supabase Connection
```typescript
// In browser console:
const { data, error } = await supabase.auth.getUser();
console.log('User:', data);
console.log('Error:', error);
```

## Success Indicators

When working, you should see:

```
Console:
✓ New Folder button clicked
✓ showCreateModal set to: true
✓ Modal state changed - showCreateModal: true editingFolder: null
[User types name and clicks Create]
✓ Creating folder: Test Folder with color: #6366f1
✓ User authenticated: abc123-uuid
✓ Folder created successfully: { id: '...', name: 'Test Folder', ... }

UI:
✓ Modal appears smoothly
✓ Can type and select color
✓ Click Create → Modal closes
✓ Folder appears in sidebar immediately
✓ No error alerts
```

## Still Not Working?

If you've tried everything above and it's still not working:

1. **Check server is running**: Should see "Ready in Xms" in terminal
2. **Check port**: App running on 3001 (shown in terminal)
3. **Check browser**: Try in incognito mode
4. **Check authentication**: Log out and log back in
5. **Check Supabase**: Project status in Supabase dashboard

Let me know what you see in the console and I'll help you debug further!
