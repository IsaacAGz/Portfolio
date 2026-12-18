# Portfolio

Isaac Angulo Gomez's portfolio site, live at [isaacangulo.com](https://isaacangulo.com).
Next.js 16 (App Router, Tailwind 4, `motion`) deployed as a Cloudflare Worker with OpenNext.
The chat ("Ask about the work") uses the AI SDK with OpenAI and is rate limited per visitor IP.

## Where things are

- `content/profile.ts`: all page content (about, skills, experience, projects, links). The chat reads it too.
- `app/`: layout, page, chat API route (`app/api/chat/route.ts`).
- `components/`: sections and effects. `lib/`: chat prompt, message checks, rate limit (with unit tests).
- `public/`: images and other static files.
- `wrangler.jsonc`, `open-next.config.ts`: Worker settings, including the chat rate limit (`ratelimits`).

## Run it locally

Node 22 or newer.

```sh
npm ci
npm run dev          # http://localhost:3000
```

The chat needs `OPENAI_API_KEY` (in `.dev.vars` for the Worker preview, or `.env.local` for `next dev`;
both are git-ignored). Without it the chat answers "Chat is not configured."

## Check a change

```sh
npm run lint
npm test             # unit tests (Node's built-in test runner)
npm run build        # Next.js production build
npm run preview      # Worker build + local Worker at http://localhost:8787 (no Cloudflare login needed)
```

Pull requests run lint, tests and build on GitHub Actions (`.github/workflows/ci.yml`).

## Deploy

`npm run deploy` (needs a Cloudflare login): builds the Worker with OpenNext and deploys it.
The `OPENAI_API_KEY` secret is set on the Worker in Cloudflare.
