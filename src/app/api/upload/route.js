import { getIronSession } from 'iron-session';
import { sessionOptions } from '@/lib/session';

export async function POST(req) {
  // 1. Authenticate Request
  const res = new Response();
  const session = await getIronSession(req, res, sessionOptions);
  if (!session.admin) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  // 2. Process File
  const formData = await req.formData();
  const file = formData.get('file');

  if (!file) {
    return Response.json({ error: 'No file uploaded' }, { status: 400 });
  }

  // 3. Validate File Type
  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
  if (!allowedTypes.includes(file.type)) {
    return Response.json({ error: 'Invalid file type' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Convert buffer to Base64 string
  const base64String = `data:${file.type};base64,${buffer.toString('base64')}`;

  return Response.json({ url: base64String });
}
