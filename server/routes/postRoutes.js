const express = require('express');
const { createPost, getPosts, getPostById, deletePost } = require('../controllers/postController');
const { createReply, getReplies } = require('../controllers/replyController');
const { protect } = require('../middleware/auth');
const { actionLimiter } = require('../middleware/rateLimiter');
const router = express.Router();

router.route('/')
  .get(getPosts)
  .post(protect, actionLimiter, createPost);

router.route('/:id')
  .get(getPostById)
  .delete(protect, deletePost);

router.route('/:id/replies')
  .get(getReplies)
  .post(protect, actionLimiter, createReply);

module.exports = router;
