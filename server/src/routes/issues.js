import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';
import { body, query, param, validationResult } from 'express-validator';
const router = Router();
router.get('/', query('status').optional().isIn(['open','closed']), query('search').optional().isString(), query('page').optional().toInt(), query('page_size').optional().toInt(), async (req, res) => {
  const { status, search = '', page = 1, page_size = 10 } = req.query;
  const where = []; const params = [];
  if (status) { params.push(status); where.push(`status = $${params.length}`); }
  if (search) { params.push(`%${search}%`); where.push(`(title ILIKE $${params.length} OR description ILIKE $${params.length})`); }
  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const countSql = `SELECT COUNT(*) FROM issues ${whereSql}`; const { rows: cnt } = await pool.query(countSql, params); const total = Number(cnt[0].count);
  const offset = (page - 1) * page_size;
  const listSql = `SELECT i.*, u.name AS author_name FROM issues i JOIN users u ON u.id=i.user_id ${whereSql} ORDER BY i.created_at DESC LIMIT $${params.length+1} OFFSET $${params.length+2}`;
  const { rows } = await pool.query(listSql, [...params, page_size, offset]);
  res.json({ data: rows, pagination: { total, page: Number(page), page_size: Number(page_size), pages: Math.ceil(total / page_size) } });
});
router.post('/', authRequired, body('title').isLength({ min: 3 }), body('description').isLength({ min: 5 }), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { title, description } = req.body; const { rows } = await pool.query('INSERT INTO issues (title, description, user_id) VALUES ($1,$2,$3) RETURNING *', [title, description, req.user.id]); res.status(201).json(rows[0]);
});
router.get('/:id', param('id').toInt(), async (req, res) => {
  const { id } = req.params; const { rows } = await pool.query('SELECT i.*, u.name AS author_name FROM issues i JOIN users u ON u.id=i.user_id WHERE i.id=$1', [id]); const issue = rows[0]; if (!issue) return res.status(404).json({ error: 'Not found' });
  const { rows: comments } = await pool.query('SELECT c.*, u.name AS author_name FROM comments c JOIN users u ON u.id=c.user_id WHERE c.issue_id=$1 ORDER BY created_at ASC', [id]);
  const { rows: attachments } = await pool.query('SELECT * FROM attachments WHERE issue_id=$1 ORDER BY created_at ASC', [id]);
  res.json({ ...issue, comments, attachments });
});
export default router;
