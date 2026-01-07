# Planning Poker - Turborepo

This is a Turborepo monorepo for the Planning Poker application.

## 📦 What's Inside?

This turborepo uses [pnpm](https://pnpm.io) as a package manager and includes the following packages/apps:

### Apps

- `web`: The main Next.js application for Planning Poker

### Packages

- `@planning-poker/devtools`: A development tools panel component that can be embedded in the Next.js app

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18
- pnpm >= 9.1.0

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd planning-poker-turbo
```

2. Install dependencies:

```bash
pnpm install
```

3. Start the development servers:

```bash
pnpm dev
```

This will start:

- Next.js app on `http://localhost:3000`
- Build devtools package in watch mode

## 🛠️ Available Scripts

From the root directory:

- `pnpm dev` - Start all apps and packages in development mode
- `pnpm build` - Build all apps and packages
- `pnpm start` - Start production servers
- `pnpm clean` - Clean all build artifacts and node_modules

### App-Specific Scripts

```bash
# Run commands in specific workspace
pnpm --filter @planning-poker/web dev
pnpm --filter @planning-poker/devtools build
```

## 📁 Project Structure

```
planning-poker-turbo/
├── apps/
│   └── web/                    # Next.js application
│       ├── src/
│       ├── public/
│       ├── next.config.js
│       └── package.json
├── packages/
│   └── devtools/              # DevTools component library
│       ├── src/
│       │   ├── DevTools.tsx
│       │   └── index.tsx
│       ├── package.json
│       └── tsconfig.json
├── package.json               # Root package.json
├── pnpm-workspace.yaml        # pnpm workspace configuration
├── turbo.json                 # Turborepo configuration
└── tsconfig.json              # Base TypeScript configuration
```

## 🔧 DevTools Package

The `@planning-poker/devtools` package exports a `<DevTools />` component that:

- Only renders in development mode
- Shows environment information
- Displays public environment variables
- Provides quick debugging info
- Has a customizable position

### Usage in Next.js App

The DevTools component is imported and used in `apps/web/src/pages/_app.tsx`:

```tsx
import { DevTools } from '@planning-poker/devtools';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <DevTools position="bottom-right" defaultOpen={false} />
    </>
  );
}
```

## 🏗️ Building for Production

```bash
# Build all packages and apps
pnpm build

# Start production server
pnpm --filter @planning-poker/web start
```

## 📝 Adding New Packages

1. Create a new directory in `packages/`:

```bash
mkdir -p packages/your-package/src
```

2. Add a `package.json`:

```json
{
  "name": "@planning-poker/your-package",
  "version": "0.0.1",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  }
}
```

3. Install from the root:

```bash
pnpm install
```

4. Use in other packages:

```json
{
  "dependencies": {
    "@planning-poker/your-package": "workspace:*"
  }
}
```

## 🔍 Understanding Turborepo

Turborepo caches build outputs and parallelizes tasks for faster builds:

- **Task Pipeline**: Defined in `turbo.json`, controls task dependencies
- **Remote Caching**: Can be configured for team-wide build cache sharing
- **Incremental Builds**: Only rebuilds what changed

### Task Dependencies

In `turbo.json`, `^build` means "run build in dependencies first":

```json
{
  "tasks": {
    "build": {
      "dependsOn": ["^build"]
    }
  }
}
```

## 🎯 Migration Details

This project was migrated from a single Next.js app to a Turborepo monorepo:

### Before

```
planning-poker/
├── src/
├── public/
├── next.config.js
└── package.json
```

### After

```
planning-poker-turbo/
├── apps/
│   └── web/           # Original Next.js app
│       ├── src/
│       ├── public/
│       └── next.config.js
├── packages/
│   └── devtools/      # New shared package
└── turbo.json
```

## 🤝 Contributing

1. Create a new branch
2. Make your changes
3. Ensure tests pass: `pnpm test` (if tests are configured)
4. Build successfully: `pnpm build`
5. Submit a pull request

## 📚 Learn More

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Next.js Documentation](https://nextjs.org/docs)

## 🐛 Troubleshooting

### Module resolution issues

If you encounter module resolution errors:

```bash
# Clean everything and reinstall
pnpm clean
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Build cache issues

```bash
# Clear Turborepo cache
rm -rf .turbo
pnpm build --force
```

### TypeScript errors

```bash
# Rebuild packages
pnpm --filter @planning-poker/devtools build
pnpm --filter @planning-poker/web dev
```
