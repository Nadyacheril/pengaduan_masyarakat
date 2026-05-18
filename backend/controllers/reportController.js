const db = require('../database');

// =========================
// CREATE REPORT (USER)
// =========================
exports.createReport = (req, res) => {

  const { title, description, location, category_id, latitude, longitude, image } = req.body;

  db.query(
    `INSERT INTO reports (user_id, category_id, title, description, location, latitude, longitude, image)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [req.user.id, category_id, title, description, location, latitude, longitude, image],
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: "Laporan berhasil dibuat",
        id: result.insertId
      });
    }
  );
};

// =========================
// GET ALL REPORTS (ADMIN & SUPERADMIN)
// =========================
exports.getAllReports = (req, res) => {

  db.query(
    `
    SELECT 
      reports.*,
      users.name AS user_name,
      users.email AS user_email
    FROM reports
    JOIN users ON reports.user_id = users.id
    ORDER BY reports.created_at DESC
    `,
    (err, result) => {

      if (err) return res.status(500).json(err);

      res.json(result);
    }
  );
};

// =========================
// GET DETAIL REPORT
// =========================
exports.getReportById = (req, res) => {

  db.query(
    `
    SELECT 
      reports.*,
      users.name AS user_name,
      users.email AS user_email
    FROM reports
    JOIN users ON reports.user_id = users.id
    WHERE reports.id = ?
    `,
    [req.params.id],
    (err, result) => {

      if (err) return res.status(500).json(err);

      if (result.length === 0) {
        return res.status(404).json({ message: "Laporan tidak ditemukan" });
      }

      res.json(result[0]);
    }
  );
};

// =========================
// UPDATE STATUS REPORT (ADMIN / SUPERADMIN)
// =========================
exports.updateReportStatus = (req, res) => {

  const { status } = req.body;

  db.query(
    `UPDATE reports SET status=? WHERE id=?`,
    [status, req.params.id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: "Status laporan berhasil diupdate"
      });
    }
  );
};

// =========================
// DELETE REPORT (ADMIN / SUPERADMIN)
// =========================
exports.deleteReport = (req, res) => {

  db.query(
    `DELETE FROM reports WHERE id=?`,
    [req.params.id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: "Laporan berhasil dihapus"
      });
    }
  );
};
exports.updateDispatch = (req, res) => {

  const {
    assigned_team,
    dispatched_at,
    dispatch_note
  } = req.body;

  db.query(
    `
    UPDATE reports
    SET
      assigned_team=?,
      dispatched_at=?,
      dispatch_note=?
    WHERE id=?
    `,
    [
      assigned_team,
      dispatched_at,
      dispatch_note,
      req.params.id
    ],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: 'Informasi pengerahan berhasil diupdate'
      });

    }
  );
};

exports.deleteDispatch = (req, res) => {

  db.query(
    `
    UPDATE reports
    SET
      assigned_team=NULL,
      dispatched_at=NULL,
      dispatch_note=NULL
    WHERE id=?
    `,
    [req.params.id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: 'Informasi pengerahan dihapus'
      });

    }
  );
};

exports.submitRating = (req, res) => {

  const { rating } = req.body;

  db.query(
    `
    UPDATE reports
    SET rating=?
    WHERE id=?
    `,
    [rating, req.params.id],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        message: 'Rating berhasil disimpan'
      });

    }
  );
};