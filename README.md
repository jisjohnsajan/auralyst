# Auralyst

A modern, minimalist Spotify analytics dashboard built with the latest web technologies. Analyze your listening habits, explore your genre diversity, map your moods, and generate a shareable music personality card.

![Next.js](https://img.shields.io/badge/Next.js-16-black) ![React](https://img.shields.io/badge/React-19-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3-teal) ![Supabase](https://img.shields.io/badge/Supabase-green)

---

## Deployed At: https://auralyst-two.vercel.app/

## Features

- **Spotify OAuth (PKCE):** Secure login without exposing client secrets to the browser.
- **Top Tracks & Artists:** View your top items across 4-week, 6-month, and all-time periods.
- **Listening Activity Heatmap:** Visual representation of listening intensity by hour and day.
- **Genre Diversity:** Shannon evenness index to measure how diverse your taste is.
- **Mood Scores:** Calculates Energetic, Calm, Happy, and Melancholic scores from Spotify's Audio Features API.
- **Personality Card:** Generate and download a PNG of your music personality type.
- **Demo Mode:** Automatically falls back to realistic mock data if the user doesn't have Spotify Premium (required by Spotify's API for `/me/top` endpoints).
- **Community Feed:** Supabase-backed community posts and leaderboard.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, Server Actions, Turbopack)
- **UI:** React 19, Tailwind CSS, Space Grotesk & DM Sans fonts
- **Language:** TypeScript
- **Backend:** Next.js API Routes (Proxy for Spotify API to bypass CORS)
- **Database:** Supabase (PostgreSQL, Row Level Security)
- **Auth:** Custom Spotify PKCE + Supabase Auth Bypass (for dev)

---

## Architecture

- `/app/login` — Bypassed Supabase Auth for seamless dev login.
- `/api/auth/callback` — Handles Spotify OAuth redirect.
- `/api/auth/token` — Server-side Spotify token exchange (keeps `client_secret` secure).
- `/api/spotify` — Server-side proxy for Spotify API calls (bypasses browser CORS restrictions).
- **Dashboard Routing:** Checks for Auralyst platform session (`auralyst_auth`) first, then Spotify session (`spotify_access_token`). Falls back to `Demo Mode` if API returns 403.

---

## Getting Started

### Prerequisites

1. Node.js 18+ and npm
2. A [Spotify Developer](https://developer.spotify.com/) App
3. A [Supabase](https://supabase.com/) Project

### 1. Clone and Install

```bash
git clone https://github.com/yourusername/auralyst.git
cd auralyst
npm install
```

### 2. Environment Variables

Copy the example env file and fill in your keys:

```bash
cp .env.local.example .env.local
```

Open `.env.local` and add:

- `NEXT_PUBLIC_SPOTIFY_CLIENT_ID` (From Spotify Dashboard)
- `SPOTIFY_CLIENT_SECRET` (From Spotify Dashboard)
- `NEXT_PUBLIC_BASE_URL` (e.g., `http://127.0.0.1:3000`)
- `NEXT_PUBLIC_SUPABASE_URL` (From Supabase Project Settings)
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` (From Supabase Project Settings)

### 3. Spotify Dashboard Setup

1. Go to your Spotify App settings.
2. Set the **Redirect URI** to exactly: `http://127.0.0.1:3000/api/auth/callback`
3. Add your Spotify email to **User Management** (Required for dev mode access).

### 4. Supabase Database Setup

Run the provided SQL schema in your Supabase SQL Editor (see `SUPABASE_SCHEMA.sql` or the HTML comments in `src/app/api/auth/callback/route.ts` for the full schema).

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000) in your browser.

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub.
2. Import the repo into [Vercel](https://vercel.com).
3. Add your Environment Variables in the Vercel dashboard.
4. Update your Spotify App Redirect URI to match your Vercel domain (e.g., `https://your-app.vercel.app/api/auth/callback`).
5. Update `NEXT_PUBLIC_BASE_URL` in Vercel env vars to your live domain.

---

## Development Process & Technical Log

This document logs the complete development journey of Auralyst, detailing architectural decisions, roadblocks encountered, and solutions found.

### Phase 1: Inception & Tech Stack

- **Goal:** Build a Spotify "stats.fm" clone using Next.js 16, React 19, TypeScript, and Tailwind CSS.
- **Aesthetic:** Initially designed with a deep charcoal/off-white aesthetic referencing a preference for minimalism.
- **Supabase:** Chosen for the community features (auth, database, real-time feed).

### Phase 2: Spotify OAuth (The PKCE Challenge)

- **Problem:** Standard OAuth exposes the `client_secret` in client-side apps.
- **Solution:** Implemented the **Proof Key for Code Exchange (PKCE)** flow.
  1. Client generates a `code_verifier` and `code_challenge`.
  2. Redirects to Spotify with the challenge.
  3. Spotify returns an auth `code`.
  4. Our `/api/auth/token` route securely exchanges the code + verifier for the `access_token` using the `client_secret`.
- **Redirect URI Mismatch:** Spotify strictly enforces matching URIs. `http://localhost:3000` was rejected by the new dashboard in favor of `127.0.0.1`.

### Phase 3: The 403 Premium Wall

- **Problem:** The Spotify `/me/top/tracks` and `/me/top/artists` endpoints return a `403 Forbidden` error if the app owner doesn't have Spotify Premium.
- **The Error:** `Active premium subscription required for the owner of the app.`
- **Solution (Demo Mode):** Instead of blocking free-tier users, we implemented a **Graceful Fallback**:
  1. Attempt to fetch live data.
  2. If the API throws a 403, catch it silently.
  3. Inject realistic mock data into the UI.
  4. Display a subtle "Demo Mode" badge.
  5. This allows the portfolio project to look fully functional regardless of the viewer's Spotify tier.

### Phase 4: CORS & API Proxy

- **Problem:** Calling the Spotify API directly from the browser (`fetch('https://api.spotify.com/v1/me')`) resulted in CORS errors.
- **Solution:** Created a Next.js API Route (`/api/spotify/route.ts`) that acts as a server-side proxy. The browser calls our own API, which then forwards the request to Spotify.

### Phase 5: Supabase Auth & Email Confirmation

- **Problem:** Created users via `supabase.auth.signUp`, but login failed with "Invalid credentials".
- **Root Cause:** Supabase requires email confirmation by default.
- **Solution (Dev Bypass):** Turned off "Confirm email" in Supabase Dashboard → Authentication → Providers.

### Phase 6: Next.js 16 Specifics

- **Middleware Deprecation:** Next.js 16 deprecated `middleware.ts` in favor of "proxy". We removed the middleware file to resolve conflicts.
- **Async Cookies:** `cookies()` became async in Next 15+. Had to update server components to `await cookies()`.
- **Cross-Origin HMR:** Localhost vs 127.0.0.1 mismatch caused "Blocked cross-origin request" errors. Solved by hardcoding `127.0.0.1` throughout.

### Final Architecture Summary

- **Login Flow:** User logs into Auralyst platform (localStorage) → Sees Dashboard → Clicks "Connect Spotify" → PKCE Flow → Access token stored.
- **Data Flow:** Dashboard requests data → API Route Proxy → Spotify API → Client. If 403, returns mock data.
- **UI State:** Strict separation between "Platform Login", "Spotify Connection", "Loading", and "Demo Mode".
