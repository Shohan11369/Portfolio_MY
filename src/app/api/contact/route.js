import clientPromise from '@/lib/mongodb';
import { sendEmail } from '@/lib/email';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '@/lib/session';

export async function POST(req) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const message = await req.json();

    // 1. Save to MongoDB
    const result = await db.collection('messages').insertOne({ ...message, createdAt: new Date() });

    // 2. Send Email via Resend
    const emailResult = await sendEmail({
      name: message.name,
      email: message.email,
      message: message.message,
    });

    if (!emailResult.success) {
      console.error('Email sending failed:', emailResult.error);
      // We still return 201 because the message was saved to DB, 
      // but you might want to handle this differently.
    }

    return Response.json({ success: true, dbResult: result }, { status: 201 });
  } catch (err) {
    console.error('Error in POST /api/contact:', err);
    return Response.json({ error: 'Failed to process message' }, { status: 500 });
  }
}

export async function GET(req) {
  // Authenticate
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  if (!session.admin) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const messages = await db.collection('messages').find({}).sort({ createdAt: -1 }).toArray();
    return Response.json(messages);
  } catch (err) {
    return Response.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

export async function DELETE(req) {
  // Authenticate
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  if (!session.admin) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return Response.json({ error: 'Missing ID' }, { status: 400 });

    const client = await clientPromise;
    const db = client.db('portfolio');
    const { ObjectId } = require('mongodb');
    const result = await db.collection('messages').deleteOne({ _id: new ObjectId(id) });
    
    if (result.deletedCount === 0) return Response.json({ error: 'Message not found' }, { status: 404 });
    return Response.json({ success: true });
  } catch (err) {
    return Response.json({ error: 'Failed to delete message' }, { status: 500 });
  }
}
