/**
 * Run once to create the admin user in MongoDB.
 * Usage: node scripts/create-admin.js
 *
 * Set MONGODB_URI and ADMIN_EMAIL / ADMIN_PASSWORD as env vars or edit below.
 */

const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI || 'your_mongodb_connection_string_here';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@myportfolio.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

async function main() {
  if (MONGODB_URI.includes('your_mongodb')) {
    console.error('❌  Please set MONGODB_URI in your environment or edit this script.');
    process.exit(1);
  }

  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  const db = client.db('portfolio');

  const existing = await db.collection('admins').findOne({ email: ADMIN_EMAIL });
  if (existing) {
    console.log(`⚠  Admin "${ADMIN_EMAIL}" already exists. Delete it first if you want to reset.`);
    await client.close();
    return;
  }

  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
  await db.collection('admins').insertOne({ email: ADMIN_EMAIL, passwordHash, createdAt: new Date() });

  console.log(`✅  Admin created!`);
  console.log(`   Email:    ${ADMIN_EMAIL}`);
  console.log(`   Password: ${ADMIN_PASSWORD}`);
  console.log(`\n   Now go to /admin/login and sign in.`);

  await client.close();
}

main().catch((err) => { console.error(err); process.exit(1); });
