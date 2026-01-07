# Firebase DevTools - Usage Guide

This guide shows you how to use the Firebase DevTools to monitor your Firebase Realtime Database operations.

## Quick Start

The FirebaseDevTools component has been integrated into your app at `apps/web/src/pages/_app.tsx`:

```tsx
<FirebaseDevTools database={database} position="top-left" defaultOpen={false} />
```

## Starting the Dev Server

```bash
pnpm dev
```

Navigate to your app (typically `http://localhost:3000`) and look for the 🔥 Firebase button in the top-left corner.

## Using the DevTools

### Opening the Panel

Click the 🔥 button to open the Firebase DevTools panel.

### Monitoring Events

Once open, the panel will automatically track all Firebase operations:

1. **onValue Listeners**: See when listeners are attached and when they receive data
2. **Write Operations**: Monitor `set`, `update`, `push`, and `remove` calls
3. **Errors**: Catch permission errors and network issues
4. **Connection Status**: Monitor Firebase connection state

### Filtering Events

Use the dropdown menu to filter by event type:

- **All Events**: Shows everything
- **onValue**: Only listener operations
- **set**: Only write operations
- **update**: Only update operations
- **push**: Only push operations
- **remove**: Only delete operations
- **errors**: Only errors
- **disconnect**: Only connection issues
- **detach**: Only listener detachments

### Searching Events

Type a database path (or part of it) in the search box to filter events. For example:

- Search for `sessions` to see all session-related operations
- Search for `participants` to see participant operations
- Search for a specific session ID

### Reading Event Details

Each event card shows:

- **Icon & Type**: Visual indicator of the operation type
- **Path**: The database path that was affected
- **Message**: Description of what happened
- **Timestamp**: When the event occurred
- **Duration**: How long the operation took (for write operations)
- **Data**: Additional details about the operation

### Clearing Events

Click the red "Clear" button to remove all events from the history.

## Example Scenarios

### Scenario 1: Debugging a Permission Error

You try to vote in a session but nothing happens:

1. Open FirebaseDevTools
2. Look for ❌ ERROR events
3. Check the path and error message
4. The error might say "Permission denied" for `sessions/{id}/participants/{id}/vote`
5. This tells you there's a permissions issue in your Firebase rules

### Scenario 2: Checking Listener Leaks

Your app feels sluggish:

1. Open FirebaseDevTools
2. Filter by "onValue"
3. Count how many listeners are attached
4. Navigate away from a page
5. Check if listeners were detached (look for 🔓 DETACH events)
6. If you don't see detach events, you have a listener leak

### Scenario 3: Performance Monitoring

A write operation feels slow:

1. Open FirebaseDevTools
2. Filter by the operation type (set/update/push)
3. Look at the duration in the event details
4. Duration over 1000ms might indicate network issues or large data writes

### Scenario 4: Connection Issues

Your app loses connection:

1. Open FirebaseDevTools
2. Look for 🔌 DISCONNECT events
3. These appear when Firebase loses connection to the server
4. When reconnected, you'll see a connection success event

## Tips & Best Practices

1. **Keep It Open During Development**: Leave the panel open while developing to catch issues early

2. **Monitor Listener Count**: Too many active listeners can slow down your app

3. **Check Error Patterns**: If you see the same error repeatedly, there's likely a bug in your code

4. **Watch Write Frequencies**: If you see many writes to the same path in quick succession, consider batching

5. **Use Search Effectively**: Search by feature (e.g., "sessions", "users", "votes") to isolate issues

6. **Clear Regularly**: Clear events when switching between testing different features

7. **Position Matters**: Place the button where it won't interfere with your UI testing
   - Use `position="top-right"` if your app has bottom navigation
   - Use `position="bottom-left"` if you have top-right buttons

## Event Type Reference

### 👁️ onValue

Triggered when:

- A listener is attached to a path
- Data is received through a listener

**Example Use**: Verify that your component is subscribing to the correct path

### 📝 set

Triggered when:

- Data is written to a path, replacing existing data

**Example Use**: Check that voting updates are being written

### ✏️ update

Triggered when:

- Specific fields are updated at a path

**Example Use**: Verify partial updates to participant data

### ➕ push

Triggered when:

- A new child with an auto-generated key is added

**Example Use**: Monitor emoji animations being added

### 🗑️ remove

Triggered when:

- Data is deleted from a path

**Example Use**: Verify that participants are removed when leaving

### 🔓 detach

Triggered when:

- A listener is removed from a path

**Example Use**: Ensure cleanup when components unmount

### ❌ error

Triggered when:

- Permission denied errors occur
- Network errors happen
- Invalid data is written

**Example Use**: Debug security rules or network issues

### 🔌 disconnect

Triggered when:

- Firebase loses connection to the server

**Example Use**: Test offline behavior

## Troubleshooting

### Q: I don't see the 🔥 button

**A**: Check that:

- You're in development mode (`NODE_ENV === 'development'`)
- The app has been rebuilt after adding FirebaseDevTools
- The database instance is properly passed to the component

### Q: Events aren't appearing

**A**: Verify that:

- Firebase operations are actually happening
- The database prop matches your Firebase instance
- You're looking at the correct filter (check "All Events")

### Q: Too many events cluttering the view

**A**:

- Use filters to show only specific types
- Use search to narrow down by path
- Click "Clear" to start fresh
- Adjust `maxEvents` prop to keep fewer events

### Q: Performance impact?

**A**:

- The DevTools only runs in development mode
- Minimal overhead on Firebase operations
- Event history is capped (default 100 events)
- Zero impact in production builds

## Advanced Configuration

### Custom Max Events

```tsx
<FirebaseDevTools
  database={database}
  position="top-left"
  defaultOpen={false}
  maxEvents={200} // Keep more history
/>
```

### Always Open During Development

```tsx
<FirebaseDevTools
  database={database}
  position="top-left"
  defaultOpen={true} // Open by default
/>
```

### Multiple Positions

If you have multiple dev tools, position them strategically:

```tsx
<DevTools position="bottom-left" defaultOpen={false} />
<FirebaseDevTools database={database} position="top-left" defaultOpen={false} />
<ReactQueryDevtools position="bottom-right" />
```

## Next Steps

- Explore your app with DevTools open to understand data flow
- Use it to debug permission issues
- Monitor listener management
- Track write operation patterns
- Optimize based on performance metrics

Happy debugging! 🔥
