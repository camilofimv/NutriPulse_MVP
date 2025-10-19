## NutriPulse MVP

Adaptive nutrition dashboard that turns sleep, stress, and activity inputs into meal recommendations and actionable insights. Built with Next.js, Supabase (mock-ready), Tailwind, and Recharts.

### Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment**
   Create `.env.local` with your Supabase project keys (optional for mock mode):
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```
   Without Supabase credentials the app falls back to in-memory mock data for authentication and metrics. When creds are present, auth/logging rely on Supabase and metadata (like dietary preference) persists across sessions.
3. **Run the dev server**
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`.

### Feature Overview

- **Auth (`/login`)**: Email/password form that calls Supabase auth when configured; otherwise provisions a mock profile.
- **Dashboard (`/dashboard`)**: 7-day metrics snapshot, manual metric logger, and rule-based meal recommendations tuned to dietary preference.
- **Insights (`/insights`)**: Recharts line visualization plus auto-generated correlation takeaways.
- **Feed (`/feed`)**: Curated static wellness articles; ready to hook into Supabase content table or RSS ingester.
- **Settings (`/settings`)**: Update profile details, dietary preference, and email digest cadence (stored locally until Supabase integration).

### Supabase Schema

Models align with the PRD (`users`, `user_metrics`, `meal_recommendations`, `content_feed`). Use the SQL snippets in `/supabase/schema.sql` (placeholder file) or create tables through the Supabase dashboard.

### Next Steps

- Replace mock metric store with Supabase `user_metrics` queries.
- Connect RSS ingestion via Supabase Edge Functions or scheduled ETL.
- Swap static meal templates for Nutritionix/Edamam API integration (see `lib/mealRecommender.ts` for rule hooks).
