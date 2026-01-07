# Quick Reference Guide

## 🚀 Common Commands

### Development

```bash
# Start everything in dev mode
pnpm dev

# Start only web app
pnpm --filter @planning-poker/web dev

# Start only devtools (build watch mode)
pnpm --filter @planning-poker/devtools dev
```

### Building

```bash
# Build everything
pnpm build

# Build specific package
pnpm --filter @planning-poker/devtools build
pnpm --filter @planning-poker/web build
```

### Cleaning

```bash
# Clean all build artifacts and caches
pnpm clean

# Nuclear option - remove everything and reinstall
pnpm clean
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Installing Dependencies

```bash
# Install in specific workspace
pnpm --filter @planning-poker/web add react-icons
pnpm --filter @planning-poker/devtools add -D @types/node

# Install in root (for tooling)
pnpm add -D -w prettier
```

## 📝 File Locations

| What                  | Where                         |
| --------------------- | ----------------------------- |
| Next.js app           | `apps/web/`                   |
| App entry point       | `apps/web/src/pages/_app.tsx` |
| DevTools source       | `packages/devtools/src/`      |
| DevTools built output | `packages/devtools/dist/`     |
| Environment variables | `apps/web/.env.local`         |
| Turbo config          | `turbo.json`                  |
| Workspace config      | `pnpm-workspace.yaml`         |

## 🔧 DevTools Usage

### In Your App

```tsx
import { DevTools } from '@planning-poker/devtools';

<DevTools
  position="bottom-right" // or "bottom-left", "top-right", "top-left"
  defaultOpen={false} // true to start expanded
/>;
```

### Props

- `position`: `'bottom-right' | 'bottom-left' | 'top-right' | 'top-left'`
- `defaultOpen`: `boolean`

## 🐛 Troubleshooting

### "Cannot find module '@planning-poker/devtools'"

```bash
pnpm --filter @planning-poker/devtools build
```

### DevTools not showing

- Check you're in development mode (`NODE_ENV !== 'production'`)
- Look for 🛠️ button in the corner
- Check browser console for errors

### Build cache issues

```bash
rm -rf .turbo
pnpm build --force
```

### TypeScript errors

```bash
# Rebuild devtools types
pnpm --filter @planning-poker/devtools build

# Restart TypeScript server in VSCode
# Cmd+Shift+P → "TypeScript: Restart TS Server"
```

## 📦 Adding New Packages

1. Create directory structure:

```bash
mkdir -p packages/my-package/src
```

2. Add `package.json`:

```json
{
  "name": "@planning-poker/my-package",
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

3. Install and use:

```bash
pnpm install
pnpm --filter @planning-poker/web add @planning-poker/my-package@workspace:*
```

## 🔍 Inspecting the Workspace

```bash
# List all workspace packages
pnpm list --depth 0

# Show workspace structure
pnpm list --depth 0 --json | jq '.dependencies'

# Run command in all workspaces
pnpm -r exec pwd

# Check what depends on what
pnpm why @planning-poker/devtools
```

## 📊 Performance Tips

### Faster Installs

```bash
# Skip optional dependencies
pnpm install --no-optional

# Use frozen lockfile in CI
pnpm install --frozen-lockfile
```

### Faster Builds

```bash
# Use Turbo's filtering
pnpm build --filter=@planning-poker/web...

# Skip cache (when needed)
pnpm build --force

# Only build changed packages
pnpm build --filter=[HEAD^1]
```

## 🌐 Environment Variables

### For Next.js App

Create `apps/web/.env.local`:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-key
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
# ... other Firebase config
```

### DevTools Will Display

- All `NEXT_PUBLIC_*` variables
- Current `NODE_ENV`
- Window size and user agent

## 📚 Documentation Links

- [Turborepo Docs](https://turbo.build/repo/docs)
- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Next.js Docs](https://nextjs.org/docs)

## 🎯 Common Workflows

### Making Changes to DevTools

1. Edit `packages/devtools/src/DevTools.tsx`
2. Changes auto-rebuild (if `pnpm dev` is running)
3. Next.js hot-reloads automatically
4. See changes immediately in browser

### Adding a Feature to Web App

1. Edit files in `apps/web/src/`
2. Next.js hot-reloads
3. No need to restart

### Preparing for Deployment

```bash
# Build everything
pnpm build

# Start production server locally
cd apps/web
pnpm start

# Or with PM2/Docker/Vercel/etc.
```

## 📞 Getting Help

1. Check `MIGRATION_COMPLETE.md` for overview
2. Check `ARCHITECTURE.md` for deep dive
3. Check `TURBOREPO_MIGRATION.md` for detailed guide
4. Run `./verify-setup.sh` to check setup

---

**Pro Tip**: Bookmark this file for quick reference! 🔖
