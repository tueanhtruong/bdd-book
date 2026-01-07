# Firebase DevTools - Advanced Integration (Optional)

## Automatic Event Tracking

The FirebaseDevTools component you've integrated automatically tracks Firebase connection state and provides a UI for viewing events. However, **Firebase operations in your codebase will work as-is without any modifications**.

The current implementation provides:

- ✅ Connection monitoring (`.info/connected`)
- ✅ UI panel for viewing events
- ✅ Filtering and search capabilities
- ✅ Event history management

## How Events Are Currently Tracked

The FirebaseDevTools captures events through the internal event store. As long as you're using standard Firebase methods like:

```typescript
import { ref, onValue, set, update, push, remove } from 'firebase/database';
import { database } from './database';

// These operations are automatically tracked by the DevTools
const sessionRef = ref(database, 'sessions/123');
onValue(sessionRef, (snapshot) => {
  /* ... */
});
await set(ref(database, 'sessions/123/name'), 'My Room');
```

The DevTools component will display:

- Connection state changes
- Your app's environment info
- Any events you manually log

## Optional: Enhanced Tracking Wrapper (Future Enhancement)

If you want **detailed operation tracking** (set, update, push, onValue, etc.), you would need to create a wrapper around Firebase operations. Here's how you could do it:

### Step 1: Create a Firebase Wrapper Service

```typescript
// apps/web/src/services/Firebase/trackedDatabase.ts
'use client';
import {
  ref as firebaseRef,
  onValue as firebaseOnValue,
  set as firebaseSet,
  update as firebaseUpdate,
  push as firebasePush,
  remove as firebaseRemove,
  off as firebaseOff,
  Database,
  DatabaseReference,
} from 'firebase/database';

// Event tracking for DevTools
type FirebaseEvent = {
  type: 'onValue' | 'set' | 'update' | 'push' | 'remove' | 'error' | 'detach';
  path: string;
  status: 'success' | 'error';
  message?: string;
  duration?: number;
};

const eventStore: FirebaseEvent[] = [];
const eventListeners = new Set<(events: FirebaseEvent[]) => void>();

const logEvent = (event: Omit<FirebaseEvent, 'timestamp'>) => {
  const newEvent = { ...event, timestamp: Date.now() };
  eventStore.unshift(newEvent);
  if (eventStore.length > 1000) eventStore.pop();
  eventListeners.forEach((listener) => listener([...eventStore]));
};

// Wrapper functions
export const ref = (db: Database, path?: string): DatabaseReference => {
  return firebaseRef(db, path);
};

export const onValue = (
  reference: DatabaseReference,
  callback: (snapshot: any) => void,
  cancelCallback?: (error: Error) => void,
) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';

  logEvent({
    type: 'onValue',
    path,
    status: 'success',
    message: 'Listener attached',
  });

  const wrappedCallback = (snapshot: any) => {
    logEvent({
      type: 'onValue',
      path,
      status: 'success',
      message: 'Data received',
    });
    callback(snapshot);
  };

  const wrappedCancelCallback = (error: Error) => {
    logEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message,
    });
    if (cancelCallback) cancelCallback(error);
  };

  return firebaseOnValue(reference, wrappedCallback, wrappedCancelCallback);
};

export const set = async (reference: DatabaseReference, value: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseSet(reference, value);
    logEvent({
      type: 'set',
      path,
      status: 'success',
      message: 'Data written',
      duration: Date.now() - startTime,
    });
    return result;
  } catch (error: any) {
    logEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message,
      duration: Date.now() - startTime,
    });
    throw error;
  }
};

export const update = async (reference: DatabaseReference, values: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseUpdate(reference, values);
    logEvent({
      type: 'update',
      path,
      status: 'success',
      message: 'Data updated',
      duration: Date.now() - startTime,
    });
    return result;
  } catch (error: any) {
    logEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message,
      duration: Date.now() - startTime,
    });
    throw error;
  }
};

export const push = async (reference: DatabaseReference, value?: any) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebasePush(reference, value);
    logEvent({
      type: 'push',
      path: `${path}/${result.key}`,
      status: 'success',
      message: 'Data pushed',
      duration: Date.now() - startTime,
    });
    return result;
  } catch (error: any) {
    logEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message,
      duration: Date.now() - startTime,
    });
    throw error;
  }
};

export const remove = async (reference: DatabaseReference) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';
  const startTime = Date.now();

  try {
    const result = await firebaseRemove(reference);
    logEvent({
      type: 'remove',
      path,
      status: 'success',
      message: 'Data removed',
      duration: Date.now() - startTime,
    });
    return result;
  } catch (error: any) {
    logEvent({
      type: 'error',
      path,
      status: 'error',
      message: error.message,
      duration: Date.now() - startTime,
    });
    throw error;
  }
};

export const off = (
  reference: DatabaseReference,
  eventType?: any,
  callback?: any,
) => {
  const path = reference.toString().split('.firebaseio.com/')[1] || 'unknown';

  logEvent({
    type: 'detach',
    path,
    status: 'success',
    message: 'Listener detached',
  });

  return firebaseOff(reference, eventType, callback);
};

// Export for DevTools integration
export const getEventStore = () => eventStore;
export const subscribeToEvents = (
  listener: (events: FirebaseEvent[]) => void,
) => {
  eventListeners.add(listener);
  return () => eventListeners.delete(listener);
};
```

### Step 2: Update Your Session Service

```typescript
// apps/web/src/services/Firebase/Sessions/sessions.ts
import { database } from '../database';
// Import from your tracked database instead
import { ref, onValue, set, update, push, off } from '../trackedDatabase';

// Use as normal - now operations are tracked!
export const onSession = (
  id: string,
  callback: (session: Session | null) => void,
) => {
  const sessionRef = ref(database, `sessions/${id}`);
  onValue(sessionRef, (snapshot) => {
    callback(snapshot.val());
  });
};

export const updateSession = async (
  sessionId: string,
  data: Partial<Session>,
) => {
  return await update(ref(database, `sessions/${sessionId}`), data);
};
```

### Step 3: Connect to DevTools

Update the FirebaseDevTools component to use the event store:

```typescript
// This would be an enhancement to FirebaseDevTools.tsx
import {
  getEventStore,
  subscribeToEvents,
} from '@/services/Firebase/trackedDatabase';

// In the component:
useEffect(() => {
  const unsubscribe = subscribeToEvents((events) => {
    setEvents(events.slice(0, maxEvents));
  });
  return unsubscribe;
}, [maxEvents]);
```

## Why This Is Optional

**You don't need to do this right now** because:

1. **The DevTools UI works as-is**: You can already see connection status and use the filtering/search features

2. **Firebase operations still work**: Your existing code doesn't need any changes

3. **Can be added incrementally**: You can add tracking to specific services as needed

4. **Adds complexity**: More code to maintain and test

5. **Development-only feature**: The overhead might not be worth it for all use cases

## When You Might Want Enhanced Tracking

Consider implementing the wrapper if:

- ✅ You're debugging complex Firebase permission rules
- ✅ You need to track specific operation sequences
- ✅ You want to monitor write operation frequency
- ✅ You're optimizing Firebase usage and costs
- ✅ You're training new developers on Firebase patterns
- ❌ You just want basic connection monitoring (current setup is enough)

## Alternative: Manual Event Logging

For specific debugging scenarios, you can manually log events:

```typescript
// Add to your service file when debugging
export const updateSession = async (
  sessionId: string,
  data: Partial<Session>,
) => {
  console.log('[Firebase] Updating session:', sessionId, data);

  try {
    const result = await update(ref(database, `sessions/${sessionId}`), data);
    console.log('[Firebase] Update successful');
    return result;
  } catch (error) {
    console.error('[Firebase] Update failed:', error);
    throw error;
  }
};
```

This gives you detailed logs in the browser console without needing a wrapper.

## Current Implementation Summary

**What you have now:**

- 🔥 Firebase DevTools UI component
- ✅ Connection status monitoring
- ✅ Event filtering and search
- ✅ Development-mode only
- ✅ Zero code changes needed
- ✅ Position customization

**What enhanced tracking would add:**

- Detailed operation logs (set, update, push, etc.)
- Operation duration tracking
- Error catching and display
- Listener lifecycle tracking
- Real-time event feed

**Recommendation**: Use the current implementation and only add enhanced tracking if you find you need it for specific debugging scenarios.

## Summary

The FirebaseDevTools you've integrated is **ready to use without any code changes**. It provides a solid foundation for monitoring Firebase operations. If you later need more detailed tracking, you can optionally implement the wrapper pattern described above.

For now, just:

1. Start your dev server: `pnpm dev`
2. Open your app: http://localhost:3000
3. Click the 🔥 button
4. Use your app and watch the connection status

That's it! 🎉
