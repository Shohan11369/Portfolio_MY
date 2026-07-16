const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

// Load environment variables manually and clean whitespace / carriage returns
require('fs').readFileSync('.env.local', 'utf-8')
  .split('\n')
  .map(line => line.trim())
  .filter(line => line && !line.startsWith('#'))
  .forEach(line => {
    const idx = line.indexOf('=');
    if (idx !== -1) {
      const key = line.substring(0, idx).trim();
      const val = line.substring(idx + 1).trim();
      process.env[key] = val;
    }
  });

const MONGODB_URI = process.env.MONGODB_URI;

async function run() {
  console.log('Connecting to database...');
  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  const db = client.db('portfolio');
  const passwordHash = await bcrypt.hash('ChangeMe123!', 12);
  await db.collection('admins').updateOne(
    { email: 'admin@myportfolio.com' },
    { $set: { passwordHash, updatedAt: new Date() } },
    { upsert: true }
  );
  console.log('✅ Admin credentials successfully reset in MongoDB database.');
  console.log('Email: admin@myportfolio.com');
  console.log('Password: ChangeMe123!');
  await client.close();
}

run().catch(console.error);
