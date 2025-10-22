# Chrome Extension Authentication Debug Guide

## What Was Fixed

### 1. Created `/api/auth/verify` Endpoint
**Location:** `cortex/app/api/auth/verify/route.ts`

The extension was trying to verify tokens but the API endpoint didn't exist. Now it:
- Accepts POST requests with token in request body
- Verifies token using Supabase's `getUser()` method
- Returns user info if valid
- Returns 401 if invalid

### 2. Updated popup.js Authentication Check
**Changes:**
- Added extensive console logging to debug auth flow
- Changed from GET to POST request
- Sends token in request body instead of headers
- Properly handles response validation
- Logs each step of the process

## How to Debug

### Step 1: Open Extension Console
1. Right-click the Cortex extension icon
2. Click "Inspect popup"
3. Open the Console tab

### Step 2: Try Signing In
1. Make sure you're signed in to Cortex at `http://localhost:3000`
2. Click the extension icon
3. Click "Sign in to Cortex" button

### Step 3: Watch the Console Logs

You should see these logs in order:

```
[Cortex] Starting auth check...
[Cortex] Storage result: {authToken: "...", userId: "...", userEmail: "...", userName: "..."}
[Cortex] Credentials found, verifying token...
[Cortex] Verify response status: 200
[Cortex] Verify response data: {valid: true, userId: "...", email: "...", name: "..."}
```

### Common Issues and Solutions

#### Issue 1: "No credentials found in storage"
**What it means:** Extension hasn't saved your login yet

**Solution:**
1. Close the popup
2. Sign out of Cortex dashboard
3. Click extension icon → "Sign in to Cortex"
4. Complete the auth flow
5. Wait for "Authentication Successful" message
6. Close the auth tab
7. Click extension icon again

#### Issue 2: Verify response status 401
**What it means:** Token is invalid or expired

**Solution:**
1. Clear extension storage:
   ```javascript
   chrome.storage.local.clear()
   ```
2. Sign in again through the extension

#### Issue 3: Verify response status 500
**What it means:** Server error in verification endpoint

**Check:**
1. Is the Next.js dev server running?
2. Check the terminal for API errors
3. Verify Supabase connection is working

#### Issue 4: Network error / CORS error
**What it means:** Can't reach the server

**Solution:**
1. Make sure Next.js is running at `http://localhost:3000`
2. Check `settings.serverUrl` in popup:
   ```javascript
   console.log(settings.serverUrl)
   ```
3. Should be `http://localhost:3000`

## Manual Storage Inspection

To see what's stored in chrome.storage.local:

```javascript
// In popup console
chrome.storage.local.get(null, (items) => {
  console.log('All storage:', items);
});
```

To clear storage and start fresh:

```javascript
// In popup console
chrome.storage.local.clear(() => {
  console.log('Storage cleared');
});
```

## Testing the Auth Flow End-to-End

### Complete Test Checklist:

1. **Clear State**
   - Clear extension storage (see above)
   - Sign out of Cortex dashboard

2. **Sign In Through Dashboard**
   - Go to `http://localhost:3000`
   - Sign in normally
   - Verify you can access dashboard

3. **Open Extension**
   - Click extension icon
   - Should show "Sign in to Cortex" button
   - Console should show "No credentials found"

4. **Authenticate Extension**
   - Click "Sign in to Cortex"
   - Should open new tab to `/auth/extension`
   - Should see "Authentication Successful!"
   - Tab should close automatically
   - Should see browser notification "Successfully signed in!"

5. **Verify Main Screen Shows**
   - Click extension icon again
   - Console should show:
     - Storage result with all credentials
     - Verify response status: 200
     - Verify response data: {valid: true}
   - Should see main capture interface (not login screen)

6. **Test Persistence**
   - Close and reopen popup several times
   - Should always show main screen
   - Should not need to sign in again

## Auth Flow Diagram

```
┌─────────────────┐
│  User clicks    │
│  extension icon │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────┐
│  popup.js: checkAuth()      │
│  1. Read chrome.storage     │
│  2. Check for authToken     │
└────────┬────────────────────┘
         │
         ├── No token? ─────────────────┐
         │                              ▼
         │                    ┌──────────────────┐
         │                    │  Show login      │
         │                    │  screen          │
         │                    └──────────────────┘
         │
         ├── Has token? ────────────────┐
         │                              ▼
         │                    ┌──────────────────────┐
         │                    │  POST /api/auth/     │
         │                    │  verify with token   │
         │                    └──────┬───────────────┘
         │                           │
         │                           ├── Invalid? ────┐
         │                           │                 ▼
         │                           │       ┌──────────────┐
         │                           │       │ Show login   │
         │                           │       └──────────────┘
         │                           │
         │                           ├── Valid? ──────┐
         │                           │                 ▼
         │                           │       ┌──────────────┐
         │                           │       │ Show main    │
         │                           │       │ screen       │
         │                           │       └──────────────┘
```

## API Endpoint Details

### POST /api/auth/verify

**Request:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Success Response (200):**
```json
{
  "valid": true,
  "userId": "uuid-here",
  "email": "user@example.com",
  "name": "John Doe"
}
```

**Error Response (401):**
```json
{
  "error": "Invalid token",
  "valid": false
}
```

## Next Steps After Fix

Once authentication is working:

1. **Test All Capture Modes:**
   - Quick capture (Alt+C)
   - Selection capture (Alt+S)
   - Full page capture (Alt+P)
   - Screenshot capture (Alt+Shift+S)

2. **Test AI Features:**
   - Try capturing with context
   - Verify notes appear in dashboard
   - Test semantic connections

3. **Test Settings:**
   - Change server URL
   - Test different capture modes
   - Verify keyboard shortcuts

## Troubleshooting Specific Errors

### "Failed to fetch"
- Server not running
- Wrong serverUrl in settings
- CORS issue (shouldn't happen with localhost)

### "Unexpected token < in JSON"
- Server returned HTML instead of JSON
- Usually means 404 or 500 error
- Check terminal for actual error

### "Token is required"
- Extension not sending token properly
- Check storage has authToken
- Verify request body format

### Extension icon shows but popup is blank
- JavaScript error in popup
- Check popup console for errors
- Verify all files loaded correctly

## Success Indicators

✅ Extension icon shows in toolbar
✅ Clicking icon opens popup
✅ Console shows auth check logs
✅ Main capture screen appears (not login)
✅ Can see current page title
✅ All capture mode buttons visible
✅ Settings icon works
✅ No console errors

## Still Having Issues?

1. Check popup console logs (most important!)
2. Check background service worker logs
3. Check Next.js terminal output
4. Verify Supabase connection
5. Try signing out and back in
6. Reload the extension

## Contact/Support

If you're still stuck:
1. Share the console logs from popup
2. Share any errors from Next.js terminal
3. Confirm Next.js is running on port 3000
4. Confirm you can access dashboard normally
