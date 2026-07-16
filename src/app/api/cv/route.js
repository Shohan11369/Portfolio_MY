import clientPromise from '@/lib/mongodb';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '@/lib/session';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const cv = await db.collection('settings').findOne({ name: 'cv' });
    return Response.json(cv || { url: '' });
  } catch (err) {
    return Response.json({ error: 'Failed to fetch CV' }, { status: 500 });
  }
}

export async function POST(req) {
  // Authenticate
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  if (!session.admin) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const { url } = await req.json();
    
    await db.collection('settings').updateOne(
      { name: 'cv' },
      { $set: { url } },
      { upsert: true }
    );
    
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: 'Failed to update CV' }, { status: 500 });
  }
}
