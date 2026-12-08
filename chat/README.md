# ATHPOL CHAT

A lightweight public real-time chat room built with HTML, Supabase, GitHub, and Vercel.

## Architecture
- Frontend: static HTML/CSS/JavaScript in this folder
- Database: Supabase table `public.athpol_chat_messages`
- Live updates: Supabase Realtime (Postgres Changes)
- Hosting: Vercel, linked to `athpolworld/athpol`, root directory `chat`

## Privacy and safety
This is a public, unauthenticated demo room. Anyone can read and post messages. Do not enter personal, confidential, or contact information. Nicknames are kept only in the current browser session. There are no private messages or user accounts.

The frontend uses a Supabase publishable key only. Never put a service-role or secret key in browser code. Row Level Security is enabled with public read/insert policies for this demo. For a production community, add authentication, server-side rate limiting, moderation/reporting, retention controls, and stricter policies.

## GitHub Pages deployment

This project is published from the `chat/` directory by the workflow
`.github/workflows/deploy-qr-vault-pages.yml`. Every update to `chat/**`
on `main` triggers a GitHub Pages deployment.
