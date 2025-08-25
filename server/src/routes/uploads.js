import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { promisify } from 'util';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';
import dotenv from 'dotenv';
dotenv.config();
const router = Router();
const writeFile = promisify(fs.writeFile);
const uploadDir = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
// Mock presigned URL: server returns a URL the client can PUT to (this server endpoint)
router.post('/presign', authRequired, async (req, res) => {
  const { filename } = req.body;
  if (!filename) return res.status(400).json({ error: 'filename required' });
  const key = `${Date.now()}-${Math.random().toString(36).slice(2)}-${filename}`;
  const url = `${req.protocol}://${req.get('host')}/api/uploads/presigned/${encodeURIComponent(key)}`;
  res.json({ url, key, method: 'PUT' });
});
// Endpoint that accepts PUT for presigned upload (raw body)
router.put('/presigned/:key', async (req, res) => {
  const { key } = req.params;
  const filepath = path.join(uploadDir, key);
  const writeStream = fs.createWriteStream(filepath);
  req.pipe(writeStream);
  req.on('end', () => { return res.status(200).json({ ok: true, key }); });
  req.on('error', (err) => { console.error(err); return res.status(500).json({ error: 'Upload failed' }); });
});
// After uploading to storage, client should POST metadata to link to issue
router.post('/:issueId/attach', authRequired, async (req, res) => {
  const { issueId } = req.params;
  const { key, filename, content_type, size } = req.body;
  if (!key || !filename) return res.status(400).json({ error: 'key and filename required' });
  const { rows: issues } = await pool.query('SELECT id FROM issues WHERE id=$1', [issueId]);
  if (!issues[0]) return res.status(404).json({ error: 'Issue not found' });
  const { rows } = await pool.query('INSERT INTO attachments (issue_id, user_id, key, filename, content_type, size) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *', [issueId, req.user.id, key, filename, content_type || null, size || null]);
  res.status(201).json(rows[0]);
});
// Serve uploaded files (simple static access)
router.get('/files/:key', async (req, res) => {
  const { key } = req.params; const filepath = path.join(uploadDir, key); if (!fs.existsSync(filepath)) return res.status(404).send('Not found'); res.sendFile(filepath);
});
export default router;
