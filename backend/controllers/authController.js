
const db = require("../database");
const jwt = require("jsonwebtoken");

/* =========================
   LOGIN
========================= */

exports.login = (req, res) => {

  const { email, password } = req.body;

  // validasi
  if (!email || !password) {

    return res.status(400).json({
      message: "Email dan password wajib diisi",
    });

  }

  // cek user berdasarkan email
  db.query(
  `
  SELECT 
    id,
    name,
    email,
    password,
    role,
    avatar
  FROM users
  WHERE email=?
  `,
  [email],
    (err, result) => {

      if (err) {

        console.log(err);

        return res.status(500).json({
          message: "Server error",
        });

      }

      // user tidak ada
      if (result.length === 0) {

        return res.status(404).json({
          message: "User tidak ditemukan",
        });

      }

      const user = result[0];

      // cek password
      if (user.password !== password) {

        return res.status(400).json({
          message: "Password salah",
        });

      }

      console.log(user);

      // buat token
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: user.role,
        },
        process.env.JWT_SECRET,
        {
          expiresIn: "1d",
        }
      );

      // response
      res.json({

        message: "Login berhasil",

        token,

        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatar: user.avatar || null,
        },

      });

    }
  );

};