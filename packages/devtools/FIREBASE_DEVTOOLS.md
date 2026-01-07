# Firebase DevTools

A development tool for monitoring Firebase Realtime Database operations in real-time.

## Features

- 🔥 **Real-time Event Monitoring**: Track all Firebase operations as they happen
- 👁️ **Listener Tracking**: Monitor `onValue` attachments and detachments
- 📝 **Write Operations**: Log `set`, `update`, `push`, and `remove` operations
- ❌ **Error Tracking**: Catch and display permission errors and network issues
- 🔌 **Connection Status**: Monitor Firebase connection state
- ⏱️ **Performance Metrics**: Track operation duration
- 🔍 **Filtering & Search**: Filter events by type and search by path
- 💾 **Event History**: Keep track of up to 1000 events

## Installation

The package is already part of the monorepo. Firebase should be installed as a peer dependency:

```bash
# If not already installed
pnpm add firebase
```

## Usage

### Basic Setup

1. **Add FirebaseDevTools to your app** (\_app.tsx or layout.tsx):

```tsx
import { FirebaseDevTools } from '@planning-poker/devtools';
import { database } from '@/services/Firebase/database';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <FirebaseDevTools
        database={database}
        position="top-left"
        defaultOpen={false}
      />
    </>
  );
}
```

### Props

| Prop          | Type                                                           | Default          | Description                                 |
| ------------- | -------------------------------------------------------------- | ---------------- | ------------------------------------------- |
| `database`    | `Database`                                                     | **required**     | Firebase Database instance                  |
| `position`    | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'bottom-right'` | Position of the DevTools panel              |
| `defaultOpen` | `boolean`                                                      | `false`          | Whether the panel should be open by default |
| `maxEvents`   | `number`                                                       | `100`            | Maximum number of events to keep in history |

## What Gets Logged

### 1. Listener Events (onValue)

- **Attach**: When a listener is attached to a path
- **Data Received**: When data is received through the listener
- **Detach**: When a listener is removed

```typescript
// Example log:
👁️ ONVALUE
sessions/abc123
Listener attached
10:23:45 AM
```

### 2. Write Operations (set/update/push/remove)

- Operation type
- Target path
- Duration
- Success/Error status

```typescript
// Example log:
📝 SET
sessions/abc123/revealed
Data written
Duration: 45ms
10:24:12 AM
```

### 3. Permission Errors

- Error message
- Affected path
- Timestamp

```typescript
// Example log:
❌ ERROR
sessions/abc123/admin
Permission denied
10:25:30 AM
```

### 4. Connection Status

- Connected/Disconnected events
- Firebase connection state changes

```typescript
// Example log:
🔌 DISCONNECT
.info/connected
Disconnected from Firebase
10:26:45 AM
```

## Event Types

| Icon | Type         | Description                           |
| ---- | ------------ | ------------------------------------- |
| 👁️   | `onValue`    | Listener attached or data received    |
| 📝   | `set`        | Data written to a path                |
| ✏️   | `update`     | Data updated at a path                |
| ➕   | `push`       | New child pushed to a path            |
| 🗑️   | `remove`     | Data removed from a path              |
| 🔓   | `detach`     | Listener detached from a path         |
| ❌   | `error`      | Operation failed (permission/network) |
| 🔌   | `disconnect` | Firebase connection lost              |

## Features in Detail

### Filtering

Use the dropdown to filter events by type:

- All Events
- onValue (listeners)
- set (writes)
- update (updates)
- push (pushes)
- remove (deletes)
- errors (permission/network errors)
- disconnect (connection issues)
- detach (listener removal)

### Search

Type in the search box to filter events by database path. The search is case-insensitive.

### Clear History

Click the "Clear" button to remove all events from the history.

### Stats

The footer shows:

- Total number of events captured
- Number of errors encountered

## Development Mode Only

The FirebaseDevTools component only renders in development mode (`NODE_ENV !== 'production'`). It will automatically be excluded from production builds.

## Example: Full Integration

```tsx
// apps/web/src/pages/_app.tsx
import { AppChakraProvider } from '@/components';
import { FirebaseDevTools } from '@planning-poker/devtools';
import { database } from '@/services/Firebase/database';
import type { AppProps } from 'next/app';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AppChakraProvider>
      <Component {...pageProps} />
      <FirebaseDevTools
        database={database}
        position="top-left"
        defaultOpen={false}
        maxEvents={200}
      />
    </AppChakraProvider>
  );
}
```

## Tips

1. **Position**: Place it where it won't interfere with your app's UI
2. **Default Open**: Set to `true` during active debugging
3. **Max Events**: Increase if you need longer history, decrease for better performance
4. **Search**: Use path segments to find specific operations (e.g., "sessions/")
5. **Errors**: Keep an eye on error count - high numbers indicate permission or connectivity issues

## Troubleshooting

### Not seeing events?

- Ensure `database` prop is correctly passed
- Check that Firebase operations are actually happening
- Verify you're in development mode (`NODE_ENV === 'development'`)

### Firebase not defined error?

- Make sure `firebase` is installed as a peer dependency
- Check that your Firebase instance is properly initialized

### Events not clearing?

- The event store is global - it persists across hot reloads
- Use the "Clear" button to reset manually

## Performance Considerations

- Events are stored in memory (max 1000 by default)
- The component uses React hooks for efficient re-renders
- Only active in development mode
- Minimal overhead on Firebase operations

## Future Enhancements

Potential features for future versions:

- Export event logs to JSON
- Real-time connection quality indicator
- Data size tracking and warnings
- Custom event filters with regex
- Timeline visualization
- Performance analytics dashboard
