const router = require("express").Router();
const db = require("../database");

// GET ALL CATEGORIES
router.get("/", (req, res) => {
  db.query("SELECT * FROM categories", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

module.exports = router;