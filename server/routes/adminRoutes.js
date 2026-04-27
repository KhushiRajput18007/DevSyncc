const express = require('express');
const { getStats, getUsers, blockUser, unblockUser, getFlaggedContent, deleteContent } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.use(protect, adminOnly);

router.get('/stats', getStats);
router.get('/users', getUsers);
router.patch('/users/:id/block', blockUser);
router.patch('/users/:id/unblock', unblockUser);
router.get('/flagged', getFlaggedContent);
router.delete('/content/:id', deleteContent);

module.exports = router;
