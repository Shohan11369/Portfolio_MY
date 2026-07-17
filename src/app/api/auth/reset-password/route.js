import clientPromise from '@/lib/mongodb';
import bcrypt from 'bcryptjs';

export async function POST(req) {
  try {
    const { email, code, newPassword } = await req.json();

    const client = await clientPromise;
    const db = client.db('portfolio');
    
    const admin = await db.collection('admins').findOne({ email });

    if (!admin) {
      return Response.json({ error: 'Admin account not found' }, { status: 400 });
    }
    
    if (String(admin.resetCode) !== String(code)) {
      return Response.json({ error: 'Incorrect reset code' }, { status: 400 });
    }
    
    if (new Date() > new Date(admin.resetCodeExpires)) {
      return Response.json({ error: 'Reset code expired' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);

    await db.collection('admins').updateOne(
      { email },
      { 
        $set: { passwordHash },
        $unset: { resetCode: "", resetCodeExpires: "" }
      }
    );

    return Response.json({ success: true });
  } catch (err) {
    console.error(err);
    return Response.json({ error: 'Failed to reset password' }, { status: 500 });
  }
}
