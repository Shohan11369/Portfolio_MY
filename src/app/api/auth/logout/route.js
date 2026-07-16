import { getIronSession } from 'iron-session';
import { sessionOptions } from '@/lib/session';

export async function POST(req) {
  const res = new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  });
  const session = await getIronSession(req, res, sessionOptions);
  session.destroy();
  return res;
}
