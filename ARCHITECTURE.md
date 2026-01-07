# Turborepo Architecture Overview

## Project Structure Visualization

```
planning-poker-turbo/
│
├── 📦 Root (Turborepo Orchestrator)
│   ├── turbo.json              ← Task pipeline configuration
│   ├── pnpm-workspace.yaml     ← Workspace package definitions
│   ├── package.json            ← Root scripts (dev, build, clean)
│   └── tsconfig.json           ← Base TypeScript config
│
├── 🚀 apps/
│   └── web/                    ← Next.js Application
│       ├── src/
│       │   ├── components/
│       │   ├── hooks/
│       │   ├── modules/
│       │   ├── pages/
│       │   │   └── _app.tsx    ← Imports DevTools component
│       │   └── services/
│       ├── public/
│       ├── next.config.js
│       └── package.json        ← Depends on @planning-poker/devtools
│
└── 📚 packages/
    └── devtools/               ← Shared Component Library
        ├── src/
        │   ├── DevTools.tsx    ← Main DevTools component
        │   └── index.tsx       ← Package exports
        ├── dist/               ← Built output (CJS, ESM, Types)
        ├── package.json        ← Package configuration
        └── tsconfig.json       ← TypeScript config
```

## Dependency Graph

```
┌─────────────────────────────────────────────────────────────┐
│                        Root Workspace                       │
│                   (planning-poker-turbo)                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              │
              ┌───────────────┴───────────────┐
              │                               │
              ▼                               ▼
┌──────────────────────────┐    ┌──────────────────────────┐
│   @planning-poker/web    │───▶│ @planning-poker/devtools │
│   (Next.js Application)  │    │  (Component Library)     │
│                          │    │                          │
│  • Firebase integration  │    │  • DevTools component    │
│  • Chakra UI            │    │  • Development only      │
│  • React Query          │    │  • Built with tsup       │
│  • Planning Poker UI    │    │  • CJS + ESM + Types     │
└──────────────────────────┘    └──────────────────────────┘
```

## Build Pipeline (Turborepo)

```
pnpm build
    │
    ├─► turbo run build
            │
            ├─► Task: @planning-poker/devtools#build
            │       │
            │       ├─► tsup src/index.tsx
            │       │       │
            │       │       ├─► dist/index.js      (CommonJS)
            │       │       ├─► dist/index.mjs     (ES Module)
            │       │       └─► dist/index.d.ts    (TypeScript definitions)
            │       │
            │       └─► ✅ Complete (cached on subsequent builds)
            │
            └─► Task: @planning-poker/web#build
                    │
                    ├─► Depends on: ^build (upstream packages)
                    │       │
                    │       └─► ✅ devtools already built
                    │
                    └─► next build
                            │
                            ├─► Compile TypeScript
                            ├─► Bundle pages & components
                            ├─► Optimize images & assets
                            └─► Generate .next/ folder
```

## Development Workflow

```
pnpm dev
    │
    ├─► turbo run dev --parallel
            │
            ├─► @planning-poker/devtools#dev (runs in parallel)
            │       │
            │       └─► tsup --watch
            │               │
            │               └─► Rebuilds on file change
            │
            └─► @planning-poker/web#dev (runs in parallel)
                    │
                    └─► next dev (port 3000)
                            │
                            ├─► Hot Module Replacement (HMR)
                            └─► Auto-reloads when devtools changes
```

## Module Resolution Flow

### How Web App Imports DevTools

```
apps/web/src/pages/_app.tsx
    │
    │  import { DevTools } from '@planning-poker/devtools';
    │
    ├─► TypeScript resolves via:
    │       1. apps/web/node_modules/@planning-poker/devtools
    │       2. Symlinked to: packages/devtools
    │       3. Reads: packages/devtools/package.json
    │       4. Finds: "types": "./dist/index.d.ts"
    │
    └─► Runtime resolves via:
            1. Next.js bundler finds the package
            2. Reads: "main": "./dist/index.js" (Node.js)
            3. Or: "module": "./dist/index.mjs" (ESM)
            4. Bundles into final app
```

## Turborepo Task Configuration

From `turbo.json`:

```json
{
  "tasks": {
    "build": {
      "dependsOn": ["^build"], // ← Build dependencies first
      "outputs": [".next/**", "dist/**"] // ← Cache these folders
    },
    "dev": {
      "cache": false, // ← Don't cache dev mode
      "persistent": true // ← Keep running
    }
  }
}
```

### What this means:

1. **`"dependsOn": ["^build"]`**

   - Before building `@planning-poker/web`, build all its dependencies
   - Ensures `@planning-poker/devtools` is built first

2. **`"outputs": [".next/**", "dist/**"]`**

   - Turborepo caches these folders
   - Subsequent builds reuse cache if inputs haven't changed
   - Massive speed improvement for CI/CD

3. **`"cache": false` for dev**
   - Dev servers shouldn't be cached
   - Always start fresh

## Package Manager: pnpm Workspaces

```
pnpm-workspace.yaml defines:
    │
    ├─► apps/*      ← Any folder in apps/ is a package
    └─► packages/*  ← Any folder in packages/ is a package

Result: Shared node_modules at root + package-specific deps
```

### Benefits:

- **Disk space**: Shared dependencies installed once
- **Fast installs**: Hard-linked from global store
- **Strict**: No phantom dependencies (hoisting issues)

## DevTools Component Details

### Input (Source)

```typescript
// packages/devtools/src/DevTools.tsx
export const DevTools: React.FC<DevToolsProps> = ({
  position,
  defaultOpen,
}) => {
  // Component logic
};
```

### Output (Built)

```
packages/devtools/dist/
├── index.js        ← CommonJS (Node.js)
├── index.mjs       ← ES Module (modern bundlers)
├── index.d.ts      ← TypeScript definitions
└── index.d.mts     ← TypeScript definitions (ESM)
```

### Consumption

```typescript
// apps/web/src/pages/_app.tsx
import { DevTools } from '@planning-poker/devtools';

<DevTools position="bottom-right" defaultOpen={false} />;
```

## Key Files Explained

| File                              | Purpose                                            |
| --------------------------------- | -------------------------------------------------- |
| `turbo.json`                      | Defines tasks, dependencies, and caching rules     |
| `pnpm-workspace.yaml`             | Lists workspace package locations                  |
| `packages/devtools/package.json`  | Defines package name, exports, build script        |
| `apps/web/package.json`           | Lists dependencies including devtools              |
| `tsconfig.json` (root)            | Base TypeScript config for all packages            |
| `packages/devtools/tsconfig.json` | Extends root config, adds package-specific options |

## Benefits Summary

### ✅ Code Organization

- Clear separation: apps vs packages
- Shared code in packages
- Apps can depend on packages

### ✅ Build Performance

- Turborepo caches build outputs
- Only rebuilds what changed
- Parallel task execution

### ✅ Developer Experience

- Single `pnpm dev` starts everything
- Hot reload across packages
- Type safety across workspace boundaries

### ✅ Scalability

- Easy to add new apps
- Easy to add new shared packages
- Each package can have its own tooling

## Future Expansion Ideas

```
planning-poker-turbo/
├── apps/
│   ├── web/           ← Existing Next.js app
│   ├── admin/         ← New: Admin dashboard
│   └── mobile/        ← New: React Native app
│
└── packages/
    ├── devtools/      ← Existing devtools
    ├── ui/            ← New: Shared UI components
    ├── utils/         ← New: Shared utilities
    └── config/        ← New: Shared configs
```

Each new package can be added without disrupting existing ones!
