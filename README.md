# helloathpol

A tiny public Hello Wall built with plain HTML, Supabase JS, and Vercel.

## Stack
- GitHub: source repository
- Vercel: hosting and automatic deployments from `main`
- Supabase: PostgreSQL table `public.hello_messages`

## Local preview
Open `index.html` in a browser or serve this folder with any static web server.

## Supabase
The frontend uses the Supabase project URL and publishable key. Publishable keys are designed for browser use; access is controlled by grants and Row Level Security. Never put a Supabase secret/service_role key in this repository.

Table columns: `id`, `display_name`, `message`, `created_at`.

Messages are publicly readable and publicly insertable for this demo. Do not submit private or sensitive information. For a production app, add authentication, abuse prevention, moderation, and stricter access policies.
