
const router = require('express').Router();
const { verifyToken, checkRole } = require('../middleware/authMiddleware');
const commentController = require('../controllers/commentController');

// CREATE
router.post('/:report_id', verifyToken, commentController.createComment);

// GET
// 🔥 semua komentar
router.get('/', verifyToken, commentController.getComments);

// 🔥 komentar per report
// router.get('/:report_id', verifyToken, commentController.getComments);
router.get('/:report_id', verifyToken, commentController.getComments);

// UPDATE (SUPERADMIN ONLY)
router.put('/:id', verifyToken, checkRole('admin', 'superadmin'), commentController.updateComment);

// DELETE (SUPERADMIN ONLY)
router.delete('/:id', verifyToken, checkRole('admin', 'superadmin'), commentController.deleteComment);

module.exports = router;