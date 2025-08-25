import pg from 'pg';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config();
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
async function runSql(file) {
  const sql = fs.readFileSync(path.join(__dirname, file), 'utf8');
  await pool.query(sql);
}
const cmd = process.argv[2];
if (cmd === 'migrate') {
  runSql('migrations/init.sql').then(() => { console.log('Migrations applied'); process.exit(0); }).catch((e) => { console.error(e); process.exit(1); });
} else if (cmd === 'seed') {
  runSql('migrations/seed.sql').then(() => { console.log('Seed data inserted'); process.exit(0); }).catch((e) => { console.error(e); process.exit(1); });
}
