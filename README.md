# Setup
1. Create a Supabase project. In the SQL Editor run `supabase/schema.sql`, then `supabase/upgrade.sql`.
2. Copy `.env.local.example` to `.env.local` and fill it in. Never expose the service role or Paystack secret keys.
3. `npm install && npm run dev`
4. Make yourself a moderator: set `profiles.is_mod` to true in the Table Editor.
5. In Paystack, set the webhook URL to `https://YOUR-SITE/api/webhook`. Test with test keys first.

Prices are in `src/app/api/pay/route.ts` (if changed, update the button labels too). Creator payouts (80%) are sent by you manually.
