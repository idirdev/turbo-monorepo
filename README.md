# Turbo Monorepo

A Turborepo monorepo template with shared packages, a React web app, and an Express API.

## What's Inside

### Apps

| App              | Description                   | Port |
|------------------|-------------------------------|------|
| `apps/web`       | React web application         | 3000 |
| `apps/api`       | Express REST API              | 4000 |

### Packages

| Package              | Description                              |
|----------------------|------------------------------------------|
| `packages/ui`        | Shared React component library (Button, Card) |
| `packages/config`    | Shared ESLint + TypeScript configs       |

## Getting Started

```bash
# Install all dependencies (hoisted to root)
npm install

# Run all apps in development mode
npm run dev

# Build everything
npm run build

# Lint all workspaces
npm run lint

# Type-check all workspaces
npm run typecheck
```

## Turborepo Pipeline

- **build** -- compiles TypeScript in dependency order (`^build`)
- **lint** -- runs ESLint after dependencies are built
- **test** -- runs tests after build (no cache)
- **dev** -- starts dev servers (persistent, no cache)
- **typecheck** -- verifies types across all packages

## Adding a New Package

1. Create `packages/<name>/` with `package.json` and `tsconfig.json`
2. Add it to the root `workspaces` array
3. Reference it from apps via `"@idirdev/<name>": "*"`
4. Run `npm install` to link

## License

MIT

---

## 🇫🇷 Français

Template de monorepo Turborepo avec packages partagés, une application web React et une API Express.

### Contenu

**Applications**

| App              | Description                   | Port |
|------------------|-------------------------------|------|
| `apps/web`       | Application web React         | 3000 |
| `apps/api`       | API REST Express              | 4000 |

**Packages**

| Package              | Description                              |
|----------------------|------------------------------------------|
| `packages/ui`        | Bibliothèque de composants React partagée (Button, Card) |
| `packages/config`    | Configurations ESLint + TypeScript partagées |

### Démarrage rapide

```bash
npm install
npm run dev
```
