# Weave Template

A starter template for building APIs with [weave-protocol](https://github.com/tulburg/weavejs).

## Prerequisites

- [Bun](https://bun.sh) >= 1.1.0
- [MongoDB](https://www.mongodb.com/) (local or remote)
- Weave packages (see setup below)

## Setup

### 1. Clone and install

```bash
git clone <repo-url> my-project
cd my-project
pnpm install
```

### 2. Weave dependency setup

This template links to Weave packages from `../Weave`. Two options:

**Option A: Local development (Weave in sibling folder)**

```bash
# Clone Weave next to your project
git clone <weave-repo> ../Weave
cd ../Weave/express && pnpm build
cd ../Weave/jsonwebtoken && pnpm build
cd ../Weave/mongoose && pnpm build
cd ../../my-project
```

**Option B: Use published packages**

Edit `package.json` and replace the `link:` entries:

```json
"@weave-protocol/express": "^0.0.7",
"@weave-protocol/jsonwebtoken": "^0.0.1",
"@weave-protocol/mongoose": "^0.0.2"
```

Then run `pnpm install`.

### 3. Environment

```bash
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, etc.
```

### 4. Run

```bash
bun run dev    # Watch mode
bun start      # Production
```

## Project structure

```
src/
  index.ts       # Entry point
  config/        # App configuration
  lib/           # DB, app bootstrap
  routes/        # API route definitions
  middleware/    # CORS, error handling
libs/            # Shared utilities
```

## API

| Method | Path    | Description        |
|--------|---------|--------------------|
| GET    | /       | Connection check   |
| GET    | /health | Health/readiness   |
| POST   | /send   | Example payload    |
| POST   | /login  | JWT auth example  |

## Scripts

- `bun run dev` — Start with watch mode
- `bun start` — Start production server
- `bun run build:weave` — Build linked Weave packages (when using local Weave)
