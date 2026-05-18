

const router = require("express").Router();
const db = require("../database");

const {
  verifyToken,
  checkRole,
} = require("../middleware/authMiddleware");

const {
  getProfile,
  updateProfile,
} = require("../controllers/userController");

const upload = require("../middleware/upload");

/* =========================
   PROFILE USER
========================= */

// GET PROFILE LOGIN
router.get(
  "/profile",
  verifyToken,
  getProfile
);

// UPDATE PROFILE
router.put(
  "/profile",
  verifyToken,
  upload.single("avatar"),
  updateProfile
);

/* =========================
   GET ALL USERS
========================= */

router.get(
  "/",
  verifyToken,
  checkRole("superadmin"),
  (req, res) => {

    db.query(
      "SELECT id, name, email, role, created_at FROM users",
      (err, result) => {
        if (err)
          return res.status(500).json(err);

        res.json(result);
      }
    );

  }
);

/* =========================
   GET USER DETAIL
========================= */

router.get(
  "/:id",
  verifyToken,
  checkRole("superadmin"),
  (req, res) => {

    db.query(
      "SELECT id, name, email, role FROM users WHERE id=?",
      [req.params.id],
      (err, result) => {

        if (err)
          return res.status(500).json(err);

        if (result.length === 0) {
          return res.status(404).json({
            message: "User tidak ditemukan",
          });
        }

        res.json(result[0]);
      }
    );

  }
);

/* =========================
   CREATE USER
========================= */

router.post(
  "/",
  verifyToken,
  checkRole("superadmin"),
  (req, res) => {

    const {
      name,
      email,
      password,
      role,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Data wajib diisi",
      });
    }

    db.query(
      `
      INSERT INTO users
      (name, email, password, role)
      VALUES (?, ?, ?, ?)
      `,
      [
        name,
        email,
        password,
        role || "user",
      ],
      (err, result) => {

        if (err)
          return res.status(500).json(err);

        res.json({
          message: "User berhasil dibuat",
          id: result.insertId,
        });

      }
    );

  }
);

/* =========================
   UPDATE USER
========================= */

router.put(
  "/:id",
  verifyToken,
  checkRole("superadmin"),
  (req, res) => {

    const {
      name,
      email,
      role,
    } = req.body;

    db.query(
      `
      UPDATE users
      SET name=?, email=?, role=?
      WHERE id=?
      `,
      [
        name,
        email,
        role,
        req.params.id,
      ],
      (err) => {

        if (err)
          return res.status(500).json(err);

        res.json({
          message: "User berhasil diupdate",
        });

      }
    );

  }
);

/* =========================
   DELETE USER
========================= */

router.delete(
  "/:id",
  verifyToken,
  checkRole("superadmin"),
  (req, res) => {

    db.query(
      "DELETE FROM users WHERE id=?",
      [req.params.id],
      (err) => {

        if (err)
          return res.status(500).json(err);

        res.json({
          message: "User berhasil dihapus",
        });

      }
    );

  }
);

module.exports = router;