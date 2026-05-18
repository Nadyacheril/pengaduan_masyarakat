const router = require('express').Router();
const db = require('../database');
const { verifyToken, checkRole } = require('../middleware/authMiddleware');
const reportController = require('../controllers/reportController');


const upload = require("../middleware/upload");

// =========================
// POST REPORT
// =========================
router.post(
  "/",
  verifyToken,
  upload.single("image"),
  (req, res) => {

    const {
      title,
      description,
      location,
      category_id,
      latitude,
      longitude,
    } = req.body;

    const image = req.file
      ? req.file.filename
      : null;

    const user_id = req.user.id;


    db.query(
  `INSERT INTO reports
  (user_id, category_id, title, description, location, latitude, longitude, image)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  [user_id, category_id, title, description, location, latitude, longitude, image],
  async (err, result) => {

    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }



    res.json({
      message: "Laporan dibuat",
      id: result.insertId,
    });
  }
);
  }
);

// =========================
router.get("/me", verifyToken, (req, res) => {

  console.log("USER LOGIN:", req.user);

  db.query(
    "SELECT * FROM reports WHERE user_id = ? ORDER BY id DESC",
    [req.user.id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      console.log("REPORTS:", result);

      res.json(result);
    }
  );
});

router.get("/", verifyToken, (req, res) => {

  db.query(
    `
    SELECT
      reports.*,
      users.name AS user_name,
      users.email AS user_email
    FROM reports
    JOIN users
      ON reports.user_id = users.id
    ORDER BY reports.created_at DESC
    `,
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );

});

// =========================
// GET DETAIL REPORT
// =========================
router.get("/:id", verifyToken, (req, res) => {

  db.query(
    `
    SELECT
      reports.*,
      users.name AS user_name,
      users.email AS user_email
    FROM reports
    JOIN users
      ON reports.user_id = users.id
    WHERE reports.id = ?
    `,
    [req.params.id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json(result[0]);
    }
  );

});


router.put(
  '/:id',
  verifyToken,
  checkRole('admin', 'superadmin'),
  (req, res) => {

    const { status } = req.body;

    db.query(
      'UPDATE reports SET status=? WHERE id=?',
      [status, req.params.id],
      (err) => {

        if (err) return res.status(500).json(err);

        res.json({
          message: 'Status diupdate'
        });
      }
    );

  }
);
// DELETE
router.delete('/:id', verifyToken, checkRole('admin','superadmin'), (req, res) => {
  db.query('DELETE FROM reports WHERE id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Laporan dihapus' });
  });
});

router.put(
  '/dispatch/:id',
  verifyToken,
  reportController.updateDispatch
);

router.delete(
  '/dispatch/:id',
  verifyToken,
  reportController.deleteDispatch
);

router.put(
  '/rating/:id',
  verifyToken,
  reportController.submitRating
);

module.exports = router;