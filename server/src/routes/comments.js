import { Router } from 'express';
import { pool } from '../db.js';
import { authRequired } from '../middleware/auth.js';
import { body, param, validationResult } from 'express-validator';
const router = Router({ mergeParams: true });
router.get('/:issueId/comments', param('issueId').toInt(), async (req, res) => {
  const { issueId } = req.params; const { rows } = await pool.query('SELECT c.*, u.name AS author_name FROM comments c JOIN users u ON u.id=c.user_id WHERE issue_id=$1 ORDER BY created_at ASC', [issueId]); res.json(rows);
});
router.post('/:issueId/comments', authRequired, param('issueId').toInt(), body('body').isLength({ min: 1 }), async (req, res) => {
  const errors = validationResult(req); if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { issueId } = req.params; const { body } = req.body; const { rows } = await pool.query('INSERT INTO comments (issue_id, user_id, body) VALUES ($1,$2,$3) RETURNING *', [issueId, req.user.id, body]);
  res.status(201).json(rows[0]);
});
export default router;
