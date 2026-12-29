import { admin } from '@/lib/admin';
const PRICE: Record<string, number> = { premium: 200, creator: 100, ad: 500 }; // KES
export async function POST(req: Request) {
  const a = admin();
  const { data: { user } } = await a.auth.getUser(req.headers.get('authorization')?.slice(7) ?? '');
  const { kind, target } = await req.json();
  if (!user?.email || !Object.hasOwn(PRICE, kind)) return Response.json({ error: 'Sign in and try again.' }, { status: 400 });
  if (kind === 'ad') {
    const { data } = await a.from('ads').select('id').match({ id: target, owner_id: user.id, status: 'approved' }).maybeSingle();
    if (!data) return Response.json({ error: 'Ad is not approved.' }, { status: 400 });
  }
  const reference = crypto.randomUUID(), amount = PRICE[kind] * 100;
  const { error } = await a.from('payments').insert({ reference, user_id: user.id, kind, amount, target: kind === 'premium' ? '00000000-0000-0000-0000-000000000000' : target });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  const r = await fetch('https://api.paystack.co/transaction/initialize', { method: 'POST',
    headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: user.email, amount, currency: 'KES', reference, callback_url: process.env.SITE_URL }) });
  const j = await r.json();
  return Response.json(j.status ? { url: j.data.authorization_url } : { error: j.message });
}
