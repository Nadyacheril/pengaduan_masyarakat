
const db = require('../database');

/* =========================
   CREATE COMMENT / REPLY
========================= */
exports.createComment = (req, res) => {
  const { message, parent_id } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Message wajib diisi' });
  }

  db.query(
    `
    INSERT INTO comments (report_id, user_id, message, parent_id)
    VALUES (?, ?, ?, ?)
    `,
    [req.params.report_id, req.user.id, message, parent_id || null],
    (err, result) => {
      if (err) return res.status(500).json(err);

      // ambil data terbaru
      db.query(
        `
        SELECT 
          c.id,
          c.message,
          c.parent_id,
          c.created_at,
          u.id AS user_id,
          u.name AS user_name,
          u.avatar AS user_avatar
        FROM comments c
        JOIN users u ON c.user_id = u.id
        WHERE c.id = ?
        `,
        [result.insertId],
        (err2, rows) => {
          if (err2) return res.status(500).json(err2);

          const data = rows[0];

          res.json({
            id: data.id,
            message: data.message,
            parent_id: data.parent_id,
            created_at: data.created_at,
            user: {
              id: data.user_id,
              name: data.user_name,
              avatar: data.user_avatar
            }
          });
        }
      );
    }
  );
};

/* =========================
   GET COMMENTS (NESTED)
========================= */
exports.getComments = (req, res) => {
  let sql = `
    SELECT 
      c.id,
      c.message,
      c.parent_id,
      c.created_at,
      c.report_id,
      u.id AS user_id,
      u.name AS user_name,
      u.avatar AS user_avatar
    FROM comments c
    JOIN users u ON c.user_id = u.id
  `;

  let params = [];

  if (req.params.report_id) {
    sql += ' WHERE c.report_id = ?';
    params.push(req.params.report_id);
  }

  sql += ' ORDER BY c.created_at ASC';

  db.query(sql, params, (err, rows) => {
    if (err) return res.status(500).json(err);

    // 🔥 BUILD RECURSIVE TREE
  const buildTree = (parentId = null) => {
  return rows
    .filter(c => Number(c.parent_id) === Number(parentId))
    .map(c => ({
      id: c.id,
      message: c.message,
      created_at: c.created_at,
      report_id: c.report_id,
      user: {
        id: c.user_id,
        name: c.user_name,
        avatar: c.user_avatar
      },
      replies: buildTree(c.id)
    }));
};

    res.json(buildTree(null));
  });
};

/* =========================
   UPDATE COMMENT
   (ADMIN / SUPERADMIN ONLY)
========================= */
exports.updateComment = (req, res) => {
  const { message } = req.body;

  if (req.user.role === 'user') {
    return res.status(403).json({ message: 'User tidak boleh update komentar' });
  }

  db.query(
    'UPDATE comments SET message=? WHERE id=?',
    [message, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: 'Komentar berhasil diupdate' });
    }
  );
};

/* =========================
   DELETE COMMENT
   (ADMIN / SUPERADMIN ONLY)
========================= */
exports.deleteComment = (req, res) => {
  if (req.user.role === 'user') {
    return res.status(403).json({ message: 'User tidak boleh hapus komentar' });
  }

  db.query(
    'DELETE FROM comments WHERE id=?',
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({ message: 'Komentar berhasil dihapus' });
    }
  );
};