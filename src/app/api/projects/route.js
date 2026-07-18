import clientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const projects = await db.collection('projects').find({}).toArray();
    return Response.json(projects);
  } catch (err) {
    return Response.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const formData = await req.formData();

    const project = {};
    for (const [key, value] of formData.entries()) {
      if (key === 'tech') {
        try {
          project[key] = JSON.parse(value);
        } catch {
          project[key] = value;
        }
      } else {
        project[key] = value;
      }
    }

    const result = await db.collection('projects').insertOne(project);
    return Response.json(result, { status: 201 });
  } catch (err) {
    return Response.json({ error: 'Failed to create project' }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const client = await clientPromise;
    const db = client.db('portfolio');
    const { _id, ...updateData } = await req.json();
    if (!_id) return Response.json({ error: 'ID required' }, { status: 400 });

    const result = await db.collection('projects').updateOne(
      { _id: new ObjectId(_id) },
      { $set: updateData }
    );
    return Response.json(result);
  } catch (err) {
    return Response.json({ error: 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return Response.json({ error: 'ID required' }, { status: 400 });

    const client = await clientPromise;
    const db = client.db('portfolio');
    const result = await db.collection('projects').deleteOne({ _id: new ObjectId(id) });
    return Response.json(result);
  } catch (err) {
    return Response.json({ error: 'Failed to delete project' }, { status: 500 });
  }
}
