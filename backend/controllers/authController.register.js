
router.post('/register', (req, res) => {
  const { name, email, password, phone, address } = req.body;

  // ❌ TOLAK KALAU ADA ROLE
  if (req.body.role) {
    return res.status(403).json({
      message: 'Role tidak boleh dikirim saat register'
    });
  }

  const sql = `
    INSERT INTO users (name, email, password, phone, address, role)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, email, password, phone, address, 'user'], (err, result) => {
    if (err) return res.status(500).json(err);

    res.json({
      message: 'Register berhasil',
      id: result.insertId
    });
  });
});