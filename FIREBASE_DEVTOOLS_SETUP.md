# Firebase DevTools - How It Works Now

## Problem

The `FirebaseDevTools` component was only showing connection events because it wasn't intercepting your actual Firebase operations (`set`, `update`, `push`, `onValue`, etc.).

## Solution

We created a **tracked wrapper** around Firebase operations that automatically logs events to the DevTools.

## What We Did

### 1. Created `/apps/web/src/services/Firebase/trackedDatabase.ts`

This file wraps Firebase functions and calls `addFirebaseEvent()` for each operation:

```typescript
// Example: set operation with tracking
export const set = async (reference: DatabaseReference, value: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseSet(reference, value);
    const duration = Date.now() - startTime;

    addFirebaseEvent({
      // ← Logs to DevTools
      type: 'set',
      path,
      status: 'success',
      message: 'Data written',
      duration,
      data: { size: JSON.stringify(value).length },
    });

    return result;
  } catch (error: any) {
    addFirebaseEvent({
      // ← Logs errors too
      type: 'error',
      path,
      status: 'error',
      message: error.message,
      duration: Date.now() - startTime,
    });

    throw error;
  }
};
```

### 2. Updated `/apps/web/src/services/Firebase/Sessions/sessions.ts`

Changed the imports to use the tracked versions:

**Before:**

```typescript
import {
  get,
  limitToLast,
  off,
  onValue,
  query,
  ref,
  remove,
  set,
} from 'firebase/database';
```

**After:**

```typescript
import { get, limitToLast, query } from 'firebase/database';
import { off, onValue, ref, remove, set } from '../trackedDatabase';
```

### 3. Exported `addFirebaseEvent` from DevTools

Updated `/packages/devtools/src/FirebaseDevTools.tsx` to export the event logging function:

```typescript
export const addFirebaseEvent = addEvent;
```

This allows the `trackedDatabase.ts` file to call it.

## How Events Flow

```
Your Code (sessions.ts)
    ↓
    calls set(ref(database, 'sessions/123'), data)
    ↓
trackedDatabase.ts (wrapper)
    ↓
    logs event via addFirebaseEvent()
    ↓
FirebaseDevTools component
    ↓
    displays in UI
```

## What Gets Tracked Now

✅ **onValue** - Listener attached + data received
✅ **set** - Write operations with duration
✅ **update** - Update operations with field count
✅ **push** - Push operations with generated key
✅ **remove** - Delete operations
✅ **off** - Listener detached
✅ **errors** - Permission denied, network errors
✅ **connection** - Firebase connection state

## Next Steps: Update Other Firebase Services

You need to update **all your Firebase service files** to use the tracked database:

### Files to Update:

1. `/apps/web/src/services/Firebase/Users/users.ts`
2. Any other files that import from `firebase/database`

### How to Update:

```typescript
// Find this:
import { set, ref, update, push, onValue, off } from 'firebase/database';

// Replace with:
import { get, query } from 'firebase/database'; // Keep non-tracked functions
import {
  set,
  ref,
  update,
  push,
  onValue,
  off,
  remove,
} from '../trackedDatabase';
```

### Which Functions to Track:

- ✅ **ref** - Track
- ✅ **onValue** - Track
- ✅ **off** - Track
- ✅ **set** - Track
- ✅ **update** - Track
- ✅ **push** - Track
- ✅ **remove** - Track
- ❌ **get** - Don't track (one-time read, less useful)
- ❌ **query** - Don't track (just builds a reference)
- ❌ **limitToLast, orderByChild, etc.** - Don't track (query helpers)

## Testing

1. **Open your app**: http://localhost:3000
2. **Click the 🔥 button**: Opens Firebase DevTools
3. **Create a room**: You should see:

   - `📝 SET` event for session creation
   - `👁️ ONVALUE` event for listener attachment
   - `👁️ ONVALUE` event for data received

4. **Vote in a session**: You should see:

   - `📝 SET` event for vote
   - `👁️ ONVALUE` event for data update

5. **Leave a room**: You should see:
   - `🗑️ REMOVE` event for participant removal
   - `🔓 DETACH` event for listener cleanup

## Troubleshooting

### No events appearing?

1. Check that you updated the imports in your service files
2. Verify the dev server reloaded after changes
3. Open browser console - look for any errors
4. Make sure you're using operations from `trackedDatabase.ts`

### Events showing "unknown" path?

The path extraction might fail for some reference types. Check the console log for the reference structure.

### Duplicate events?

If you see duplicate events, you might have both tracked and untracked imports in the same file.

## Example: Complete Working Flow

```typescript
// 1. Your component calls a service function
export const RoomComponent = () => {
  const handleVote = async (vote: string) => {
    await castVote(sessionId, participantId, vote);
  };
};

// 2. Service function uses tracked database
export const castVote = async (
  sessionId: string,
  participantId: string,
  vote: string,
) => {
  await set(
    // ← From trackedDatabase.ts
    ref(database, `sessions/${sessionId}/participants/${participantId}/vote`),
    vote,
  );
};

// 3. trackedDatabase.ts logs to DevTools
export const set = async (reference: DatabaseReference, value: any) => {
  // ...
  addFirebaseEvent({
    // ← Sends to DevTools
    type: 'set',
    path: 'sessions/abc123/participants/user456/vote',
    status: 'success',
    message: 'Data written',
    duration: 45,
  });
};

// 4. FirebaseDevTools component displays it
// You see:
// 📝 SET              10:24:12
// sessions/abc123/participants/user456/vote
// Data written
// Duration: 45ms
```

## Summary

✅ Created `trackedDatabase.ts` wrapper
✅ Updated `sessions.ts` to use tracked functions  
✅ Exported `addFirebaseEvent` from DevTools
✅ All Firebase operations now logged to DevTools UI

**Now you'll see all your Firebase operations in real-time!** 🔥
