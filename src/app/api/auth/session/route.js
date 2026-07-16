import { getIronSession } from 'iron-session';
import { sessionOptions } from '@/lib/session';

export async function GET(req) {
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  if (session.admin) {
    return Response.json({ authenticated: true, email: session.admin.email });
  }
  return Response.json({ authenticated: false }, { status: 401 });
}
