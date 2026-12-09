# Meetora — HD Video Calls for Everyone

Meetora (Meet + Aura) is a free HD video calling web app built for Bangladesh: sign up, add friends, ring them directly, or share an invite link and start talking. The interface works in Bangla and English, with dark/light themes.

> Screenshots: add real screenshots of the dashboard and call room here before sharing publicly. (No placeholder images are used.)

## Live demo

Live at **https://callkori.vercel.app** (the repo and live URL keep the original `callkori` slug; the app display name is Meetora). Repository: https://github.com/atik783505/callkori

## Features (available today)

- Email/password accounts (better-auth) with dashboard
- Friend search, friend requests, accept/decline
- Direct friend calling with ringing invite (polling) and accept/decline
- Invite-link rooms (link valid 24 hours, up to 16 participants)
- Lobby with mic/camera preview before joining
- HD video call (Agora RTC): mic/camera toggle, noise cancellation toggle, screen share, participant panel, pin participant
- In-call text chat (messages auto-delete after 24 hours)
- Bangla/English i18n, dark/light theme, mobile responsive
- Contact form that stores messages in MongoDB

## Roadmap (not available yet)

- Pro/Business plans: larger rooms, call recording, team workspaces, custom branding, analytics
- Push notifications / WebSocket ringing (today: 5-second polling, dashboard must be open)
- Email verification, password reset, Google login
- Automated tests

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS 4
- Agora RTC (`agora-rtc-sdk-ng`, `agora-token`) for video
- better-auth (email/password) with MongoDB adapter
- MongoDB (raw driver) — collections: `user`, `session`, `account`, `friendRequests`, `callInvites`, `rooms`, `roomMessages`, `contactMessages`

## Setup

```bash
npm install
cp .env.example .env.local   # fill in your own values, never commit .env
npm run dev                  # http://localhost:3000
```

You need a MongoDB database (Atlas free tier works) and an Agora project (App ID + App Certificate) from the Agora console.

## Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | server | MongoDB connection string, including database name |
| `BETTER_AUTH_URL` | server | Public base URL, e.g. `http://localhost:3000` |
| `BETTER_AUTH_SECRET` | server | Long random secret for auth sessions |
| `NEXT_PUBLIC_AGORA_APP_ID` | client | Agora App ID |
| `AGORA_APP_CERTIFICATE` | server | Agora App Certificate for token signing — never expose |

## Architecture notes

- Rooms are registered in the `rooms` collection when created via invite or friend call. Agora tokens are issued only to recorded participants (invite-link holders are added on first join, capped at 16; friend-call rooms allow only the two parties) and are bound to the user's account id.
- Call invites expire after about a minute (TTL index); invite links after 24 hours; chat messages after 24 hours.
- API routes validate the session, check ownership/friendship, escape search input, never return other users' emails, and apply simple in-memory rate limits (per server instance — move to Redis/Upstash at scale).

## Deployment

Production deploys automatically on Vercel when `main` is pushed. To avoid a build for every file when pushing many files one by one, `vercel.json` defines an `ignoreCommand`: a commit message containing `[skip deploy]` skips the Vercel build. Put `[skip deploy]` on every intermediate commit and leave it off the final commit, so only the last push builds and deploys. (`[skip ci]` in a commit message also skips the Vercel deployment.) A single VS Code commit + push naturally produces one deploy.

## Scripts

```bash
npm run dev        # development server
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Changelog

### v1.3 — 2026-12-09
- Deployment: `vercel.json` ignoreCommand — commits with `[skip deploy]` skip the Vercel build, so per-file pushes only deploy on the final commit

### v1.2 — 2026-12-09
- Renamed display brand to **Meetora** with new speech-bubble logo, teal/emerald/amber palette and Hind Siliguri Bangla font; repo/live URL keep the `callkori` slug
- Landing redesign: live-call mock hero, trust & safety section (fake testimonials removed), polished cards/buttons, consistent header/footer
- Honest About stats (real limits, no invented users/uptime), fake team removed, contact email claim removed
- Metadata/OpenGraph and SVG favicon updated to Meetora

### v1.1 — 2026-12-09
- Security: participant-checked, account-bound Agora tokens; recipient-only call accept/decline; friend-only calling; escaped friend search without emails; rate limits; DB indexes/TTL; registered expiring rooms
- Real in-call chat (polling, 24h expiry) replacing "coming soon"
- Contact form now saves to MongoDB with honest success/error states
- Pricing page made honest: Pro/Business marked Coming soon, roadmap labelled
- Terms and Privacy pages added; login dead links fixed
- Professional README, `.env.example`, loading/error pages, CI workflow, aria-labels

### v1.0
- Initial release: auth, friends, invite links, Agora video room, screen share, Bangla/English i18n
