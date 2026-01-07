# @planning-poker/devtools

Development tools for the Planning Poker application including general DevTools and Firebase DevTools.

## Components

### 1. DevTools 🛠️

General development information panel showing environment variables and quick info.

### 2. FirebaseDevTools 🔥

Real-time Firebase Realtime Database operation monitoring and debugging tool.

## Features

### DevTools

- 🛠️ Development-only component (automatically hidden in production)
- 📊 Display environment information
- 🔍 View public environment variables
- 📐 Window size and user agent info
- 🎨 Customizable position

### FirebaseDevTools

- 🔥 Real-time event monitoring
- 👁️ Track listener attachments/detachments (onValue)
- 📝 Monitor write operations (set, update, push, remove)
- ❌ Catch permission errors and network issues
- 🔌 Connection status monitoring
- ⏱️ Performance metrics (operation duration)
- 🔍 Filter events by type
- 🔎 Search events by database path
- 📊 Event history (configurable max events)
- 📈 Statistics (total events, error count)

## Installation

This package is part of the Planning Poker monorepo and uses peer dependencies:

```json
{
  "peerDependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "firebase": "^10.0.0 || ^11.0.0"
  }
}
```

## Usage

### DevTools

```tsx
import { DevTools } from '@planning-poker/devtools';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <DevTools position="bottom-right" defaultOpen={false} />
      </body>
    </html>
  );
}
```

### FirebaseDevTools

```tsx
import { FirebaseDevTools } from '@planning-poker/devtools';
import { database } from '@/services/Firebase/database';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <FirebaseDevTools
        database={database}
        position="top-left"
        defaultOpen={false}
        maxEvents={100}
      />
    </>
  );
}
```

### Both Together

```tsx
import { DevTools, FirebaseDevTools } from '@planning-poker/devtools';
import { database } from '@/services/Firebase/database';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      {/* General DevTools at bottom-left */}
      <DevTools position="bottom-left" defaultOpen={false} />
      {/* Firebase DevTools at top-left */}
      <FirebaseDevTools
        database={database}
        position="top-left"
        defaultOpen={false}
      />
    </>
  );
}
```

## Props

### DevTools Props

| Prop        | Type                                                         | Default        | Description     |
| ----------- | ------------------------------------------------------------ | -------------- | --------------- |
| position    | 'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left' | 'bottom-right' | Panel position  |
| defaultOpen | boolean                                                      | false          | Open by default |

### FirebaseDevTools Props

| Prop        | Type                                                         | Default        | Description                |
| ----------- | ------------------------------------------------------------ | -------------- | -------------------------- |
| database    | Database                                                     | **required**   | Firebase Database instance |
| position    | 'bottom-right' \| 'bottom-left' \| 'top-right' \| 'top-left' | 'bottom-right' | Panel position             |
| defaultOpen | boolean                                                      | false          | Open by default            |
| maxEvents   | number                                                       | 100            | Max events in history      |

## Firebase Event Types

| Icon | Type       | Description         |
| ---- | ---------- | ------------------- |
| 👁️   | onValue    | Listener operations |
| 📝   | set        | Write operations    |
| ✏️   | update     | Update operations   |
| ➕   | push       | Push operations     |
| 🗑️   | remove     | Delete operations   |
| 🔓   | detach     | Listener detachment |
| ❌   | error      | Errors              |
| 🔌   | disconnect | Connection issues   |

## Documentation

- **[Firebase DevTools Documentation](./FIREBASE_DEVTOOLS.md)** - Complete feature reference
- **[Firebase DevTools Usage Guide](./FIREBASE_USAGE_GUIDE.md)** - Practical examples and debugging
- **[Firebase DevTools Implementation](./FIREBASE_IMPLEMENTATION.md)** - Architecture details
- **[Firebase DevTools Advanced](./FIREBASE_ADVANCED.md)** - Optional enhanced tracking

## Quick Start

1. **Start dev server**: `pnpm dev`
2. **Open your app**: http://localhost:3000
3. **Click the buttons**: 🛠️ for DevTools, 🔥 for Firebase DevTools

## Development Scripts

```bash
# Development mode with watch
pnpm dev

# Build for production
pnpm build

# Clean build artifacts
pnpm clean
```

## Note

Both components only render in development mode (`NODE_ENV !== 'production'`) and are automatically excluded from production builds.
