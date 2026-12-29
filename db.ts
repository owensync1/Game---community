import { createClient } from '@supabase/supabase-js';
export const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
export const src = (path: string) => db.storage.from('videos').getPublicUrl(path).data.publicUrl;
export type Video = { id: string; title: string; game: string; path: string };
export const PREMIUM = '00000000-0000-0000-0000-000000000000';
export async function pay(kind: 'premium' | 'creator' | 'ad', target: string = PREMIUM) {
  const { data } = await db.auth.getSession();
  if (!data.session) return alert('Sign in first.');
  const r = await fetch('/api/pay', { method: 'POST', headers: { Authorization: `Bearer ${data.session.access_token}` }, body: JSON.stringify({ kind, target }) });
  const j = await r.json();
  if (j.url) location.href = j.url; else alert(j.error);
}
