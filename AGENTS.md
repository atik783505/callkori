<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Meetora — project guide

HD video calling app (display name Meetora; repo/live URL keep the `callkori` slug): Next.js 16 + React 19 + TypeScript + Tailwind 4, Agora RTC, better-auth (email/password), MongoDB raw driver. Bangla/English i18n (`src/lib/i18n.tsx`), dark/light theme.

## Rules
- Never commit `.env` or secrets; only `.env.example` with empty values. Env: `MONGODB_URI`, `BETTER_AUTH_URL`, `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_AGORA_APP_ID`, `AGORA_APP_CERTIFICATE`.
- Rooms must be registered in `rooms` collection (invite = 24h link, call = two parties only). Agora tokens only via `/api/agora-token` participant check, bound to account id. Do not reintroduce uid-0 tokens.
- Only accepted friends can be called; only the recipient can accept/decline. Search input must be regex-escaped; never return other users' emails.
- Keep pricing/marketing honest: recording, analytics, SSO, paid plans are roadmap, not current features.
- Core pages dashboard/room/lobby/login are `.jsx` (large); convert to `.tsx` only with full testing. New code in TypeScript.
- Update README Changelog with every user-facing change. Version in package.json.
- Verify honestly: `npm run lint`, `npm run typecheck`, `npm run build` (needs env values; dummy values may fail DB connect at build).

## Deployment — only the last push builds
Vercel auto-deploys every push to `main`. When pushing many files one by one (per-file GitHub API pushes), avoid a build per file:
- `vercel.json` has an `ignoreCommand`: if the commit message contains `[skip deploy]`, the Vercel build is skipped (exit 0); otherwise it proceeds (exit 1).
- So: every intermediate file commit message MUST end with `[skip deploy]`; the FINAL file commit has no marker, so only that last push builds/deploys production.
- Native alternative: `[skip ci]` in a commit message also skips the Vercel deployment.
- A single VS Code commit + push naturally produces one deploy — no marker needed.
- Note: this only skips the Vercel build. GitHub per-file pushes still need their own approvals.
