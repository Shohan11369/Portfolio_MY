import { getIronSession } from 'iron-session';
import { sessionOptions } from '@/lib/session';
import clientPromise from '@/lib/mongodb';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const { email, password } = await req.json();
    console.log('[Auth Login API] Attempting login for:', email);
    console.log('[Auth Login API] MONGODB_URI exists?', !!process.env.MONGODB_URI);
    console.log('[Auth Login API] SESSION_SECRET exists?', !!process.env.SESSION_SECRET);

    // Look up admin user in MongoDB
    const client = await clientPromise;
    const db = client.db('portfolio');
    const admin = await db.collection('admins').findOne({ email });

    if (!admin) {
      console.log('[Auth Login API] Admin user not found in DB');
      return Response.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    console.log('[Auth Login API] Password validation result:', valid);

    if (!valid) {
      return Response.json({ error: 'Invalid credentials' }, { status: 401 });
    }

    // Create session
    const res = new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
    const session = await getIronSession(req, res, sessionOptions);
    session.admin = { email: admin.email };
    await session.save();
    console.log('[Auth Login API] Session created and saved successfully');
    return res;
  } catch (err) {
    console.error('[Auth Login API] Error occurred:', err);
    return Response.json({ error: 'Server error' }, { status: 500 });
  }
}
