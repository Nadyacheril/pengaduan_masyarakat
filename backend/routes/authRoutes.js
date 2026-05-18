
const router = require("express").Router();
const db = require("../database");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET || "secret123";

/* =========================
   REGISTER
========================= */
router.post("/register", (req, res) => {

  const {
    name,
    email,
    password,
    phone,
    address,
  } = req.body;

  db.query(
    `
    INSERT INTO users
    (name, email, password, phone, address)
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      name,
      email,
      password,
      phone,
      address,
    ],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Register berhasil",
        id: result.insertId,
      });
    }
  );
});

/* =========================
   LOGIN
========================= */
router.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    (err, results) => {

      if (err)
        return res.status(500).json(err);

      if (results.length === 0) {
        return res.status(404).json({
          message: "User tidak ditemukan",
        });
      }

      const user = results[0];

      if (user.password !== password) {
        return res.status(401).json({
          message: "Password salah",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role || "user",
        },
      });

    }
  );
});

module.exports = router;