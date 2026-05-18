const express = require('express');
const cors = require('cors');
require('dotenv').config();
const path = require("path");

const app = express();

app.use(cors({
  origin: "http://localhost:3000"
}));

app.use(express.json());

/* ROUTES */
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const reportRoutes = require('./routes/reportRoutes');
const commentRoutes = require('./routes/commentRoutes');
const categoryRoutes = require("./routes/categoryRoutes");


/* STATIC FILE */
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

/* API ROUTES */
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/comments', commentRoutes);
app.use('/api/categories', categoryRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running di http://localhost:${PORT}`);
});