import clientPromise from '@/lib/mongodb';
import { sendEmail } from '@/lib/email';
import crypto from 'crypto';

export async function POST(req) {
  try {
    const { email } = await req.json();
    if (email !== 'sarkershohan346@gmail.com') {
      return Response.json({ error: 'Invalid email' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db('portfolio');
    
    // Generate a 6-digit code
    const resetCode = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    await db.collection('admins').updateOne(
      { email },
      { $set: { resetCode, resetCodeExpires: expiresAt } }
    );

    // Use the existing sendEmail function to send the code
    // Note: The current sendEmail function expects {name, email, message}
    // We might need to adjust or create a specific email function, but let's adapt:
    await sendEmail({
      name: 'Admin',
      email: email,
      message: `Your password reset code is: <strong>${resetCode}</strong>. This code will expire in 15 minutes.`
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Failed to send reset code' }, { status: 500 });
  }
}
