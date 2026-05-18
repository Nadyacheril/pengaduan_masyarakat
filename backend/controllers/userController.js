
const db = require("../database");

/* =========================
   GET PROFILE
========================= */
exports.getProfile = (req, res) => {

  db.query(
    `
    SELECT 
      id,
      name,
      email,
      phone,
      address,
      avatar,
      role
    FROM users
    WHERE id=?
    `,
    [req.user.id],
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

};

/* =========================
   UPDATE PROFILE
========================= */
exports.updateProfile = (req, res) => {

  const { name, password } = req.body;

  let sql = `
    UPDATE users
    SET name=?
  `;

  let values = [name];

  // kalau password diisi
  if (password && password.trim() !== "") {

    sql += `, password=?`;

    values.push(password);

  }

  // kalau upload avatar
  if (req.file) {

    sql += `, avatar=?`;

    values.push(req.file.filename);

  }

  sql += ` WHERE id=?`;

  values.push(req.user.id);

  db.query(
    sql,
    values,
    (err) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
  message: "Profile berhasil diupdate",
});

    }
  );

};

/* =========================
   GET ALL USERS
========================= */
exports.getUsers = (req, res) => {

  db.query(
    "SELECT * FROM users",
    (err, result) => {

      if (err)
        return res.status(500).json(err);

      res.json(result);

    }
  );

};

/* =========================
   CREATE USER
========================= */
exports.createUser = (req, res) => {

  const {
    name,
    email,
    password,
    role,
  } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({
      message: "email, password, role wajib diisi"
    });
  }

  db.query(
    `
    INSERT INTO users
    (name, email, password, role)
    VALUES (?, ?, ?, ?)
    `,
    [name || null, email, password, role],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "User berhasil dibuat",
        id: result.insertId
      });

    }
  );

};

/* =========================
   DELETE USER
========================= */
exports.deleteUser = (req, res) => {

  db.query(
    "DELETE FROM users WHERE id=?",
    [req.params.id],
    (err) => {

      if (err)
        return res.status(500).json(err);

      res.json({
        message: "User dihapus"
      });

    }
  );

};