# Firebase DevTools - Visual Guide

## What You'll See

### 1. The Firebase Button (Collapsed State)

When you open your app, you'll see a floating 🔥 button in the top-left corner:

```
┌─────────────────────────────────────────┐
│  🔥                                      │  ← Floating button
│                                          │
│                                          │
│       Your App Content Here              │
│                                          │
│                                          │
│                                          │
│                                    🛠️   │  ← Regular DevTools (bottom-left)
└─────────────────────────────────────────┘
```

### 2. The Firebase DevTools Panel (Expanded State)

Click the 🔥 button to open the panel:

```
┌─────────────────────────────────────────┐
│  ┌────────────────────────────────┐     │
│  │ 🔥 Firebase DevTools        ✕ │     │
│  ├────────────────────────────────┤     │
│  │ [All Events (12) ▼] [Clear]   │     │  ← Controls
│  │ [Filter by path...          ] │     │
│  ├────────────────────────────────┤     │
│  │                                │     │
│  │ 👁️ ONVALUE         10:23:45   │     │  ← Event card
│  │ sessions/abc123               │     │
│  │ Listener attached             │     │
│  │                                │     │
│  │ 📝 SET              10:24:12   │     │  ← Another event
│  │ sessions/abc123/revealed      │     │
│  │ Data written                  │     │
│  │ Duration: 45ms                │     │
│  │                                │     │
│  │ ❌ ERROR            10:25:30   │     │  ← Error event
│  │ sessions/abc123/admin         │     │
│  │ Permission denied             │     │
│  │                                │     │
│  ├────────────────────────────────┤     │
│  │ Total: 12 | Errors: 1         │     │  ← Stats footer
│  └────────────────────────────────┘     │
│                                          │
│       Your App Content Here              │
│                                          │
└─────────────────────────────────────────┘
```

## Panel Sections Explained

### Header (Orange)

```
┌────────────────────────────────┐
│ 🔥 Firebase DevTools        ✕ │
└────────────────────────────────┘
```

- **🔥 Firebase DevTools**: Title
- **✕**: Close button (collapses to floating button)

### Controls Section

```
┌────────────────────────────────┐
│ [All Events (12) ▼] [Clear]   │
│ [Filter by path...          ] │
└────────────────────────────────┘
```

- **Dropdown**: Filter by event type (All Events, onValue, set, update, push, remove, errors, disconnect, detach)
- **Clear Button**: Remove all events from history
- **Search Box**: Filter events by database path

### Events List (Scrollable)

Each event card shows:

#### onValue Event (Blue)

```
┌────────────────────────────────┐
│ 👁️ ONVALUE         10:23:45   │
│ sessions/abc123               │
│ Listener attached             │
└────────────────────────────────┘
```

- **Icon**: 👁️ (eye for watching)
- **Type**: ONVALUE (blue text)
- **Time**: 10:23:45 (when it happened)
- **Path**: Database path being watched
- **Message**: What happened

#### Set Event (Green)

```
┌────────────────────────────────┐
│ 📝 SET              10:24:12   │
│ sessions/abc123/revealed      │
│ Data written                  │
│ Duration: 45ms                │
└────────────────────────────────┘
```

- **Icon**: 📝 (writing)
- **Type**: SET (green text)
- **Duration**: How long the operation took

#### Error Event (Red background)

```
┌────────────────────────────────┐
│ ❌ ERROR            10:25:30   │
│ sessions/abc123/admin         │
│ Permission denied             │
└────────────────────────────────┘
```

- **Red background**: Indicates error
- **Icon**: ❌ (error)
- **Error message**: Why it failed

#### Update Event (Orange)

```
┌────────────────────────────────┐
│ ✏️ UPDATE           10:26:15   │
│ sessions/abc123/participants  │
│ Data updated                  │
│ Duration: 32ms                │
│ { "fields": 3 }               │  ← Additional data
└────────────────────────────────┘
```

#### Push Event (Purple)

```
┌────────────────────────────────┐
│ ➕ PUSH             10:27:01   │
│ sessions/abc123/emojis/-N...  │
│ Data pushed                   │
│ Duration: 28ms                │
│ { "key": "-N1x2y3z" }         │
└────────────────────────────────┘
```

#### Remove Event (Red)

```
┌────────────────────────────────┐
│ 🗑️ REMOVE           10:28:42   │
│ sessions/abc123/participant   │
│ Data removed                  │
│ Duration: 19ms                │
└────────────────────────────────┘
```

#### Detach Event (Gray)

```
┌────────────────────────────────┐
│ 🔓 DETACH           10:29:15   │
│ sessions/abc123               │
│ Listener detached             │
└────────────────────────────────┘
```

#### Disconnect Event (Gray)

```
┌────────────────────────────────┐
│ 🔌 DISCONNECT       10:30:00   │
│ .info/connected               │
│ Disconnected from Firebase    │
└────────────────────────────────┘
```

### Footer (Stats)

```
┌────────────────────────────────┐
│ Total: 12 | Errors: 1         │
└────────────────────────────────┘
```

- **Total Events**: Count of all captured events
- **Errors**: Count of error events

## Color Coding

- **Blue** (👁️ onValue): #0070f3
- **Green** (📝 set): #10b981
- **Orange** (✏️ update): #f59e0b
- **Purple** (➕ push): #8b5cf6
- **Red** (🗑️ remove, ❌ error): #ef4444
- **Gray** (🔓 detach, 🔌 disconnect): #6b7280

## Interactive Elements

### Dropdown Filter

```
┌──────────────────────────┐
│ All Events (12)        ▼ │
├──────────────────────────┤
│ All Events (12)          │
│ onValue                  │
│ set                      │
│ update                   │
│ push                     │
│ remove                   │
│ errors                   │
│ disconnect               │
│ detach                   │
└──────────────────────────┘
```

### Search Box

```
┌──────────────────────────┐
│ 🔍 Filter by path...     │  ← Type here
└──────────────────────────┘

Examples:
- Type "sessions" → Shows all session operations
- Type "abc123" → Shows specific session
- Type "participants" → Shows participant ops
```

## Real Usage Flow

### Example: Joining a Room

You'll see this sequence of events:

1. **First Event**: Listener attached

```
👁️ ONVALUE         10:23:45
sessions/abc123
Listener attached
```

2. **Second Event**: Your participant added

```
📝 SET              10:23:46
sessions/abc123/participants/user789
Data written
Duration: 45ms
```

3. **Third Event**: Session data received

```
👁️ ONVALUE         10:23:47
sessions/abc123
Data received
{ "exists": true, "keys": 5 }
```

### Example: Permission Error

If you try to do something you're not allowed:

```
❌ ERROR            10:25:30
sessions/abc123/admin
PERMISSION_DENIED: Permission denied
```

This tells you:

- **What**: Error occurred
- **Where**: `sessions/abc123/admin` path
- **Why**: Permission denied
- **When**: 10:25:30

## Tips for Reading Events

1. **Read from top to bottom**: Newest events are at the top
2. **Look at colors**: Quick way to identify operation types
3. **Check duration**: Operations over 100ms might be slow
4. **Red backgrounds**: Always indicate errors
5. **Path patterns**: Similar paths often indicate related operations
6. **Timestamp sequence**: Shows the order of operations

## Common Patterns

### Creating a Room

```
📝 SET sessions/xyz123
👁️ ONVALUE sessions/xyz123 (attach)
📝 SET sessions/xyz123/participants/user1
👁️ ONVALUE sessions/xyz123 (data received)
```

### Voting

```
📝 SET sessions/xyz123/participants/user1/vote
👁️ ONVALUE sessions/xyz123 (data received)
```

### Leaving a Room

```
🗑️ REMOVE sessions/xyz123/participants/user1
🔓 DETACH sessions/xyz123
```

### Connection Lost

```
🔌 DISCONNECT .info/connected
```

### Connection Restored

```
👁️ ONVALUE .info/connected
Connected to Firebase
```

## Summary

The Firebase DevTools provides a visual, real-time log of all Firebase operations. Use it to:

- ✅ Debug permission issues
- ✅ Monitor data flow
- ✅ Track listener lifecycle
- ✅ Identify performance bottlenecks
- ✅ Understand your app's Firebase usage

Click the 🔥 button to get started!
