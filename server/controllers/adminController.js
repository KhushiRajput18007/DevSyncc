const User = require('../models/User');
const Post = require('../models/Post');
const Reply = require('../models/Reply');
const AbuseLog = require('../models/AbuseLog');
const { createNotification } = require('../services/notificationService');

const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPosts = await Post.countDocuments();
    const totalReplies = await Reply.countDocuments();
    const blockedUsers = await User.countDocuments({ status: 'blocked' });
    const flaggedContent = (await Post.countDocuments({ is_flagged: true })) + (await Reply.countDocuments({ is_flagged: true }));

    // Active users (last 7 days)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const activeUsers = await User.countDocuments({ updatedAt: { $gte: sevenDaysAgo } });

    res.json({ totalUsers, totalPosts, totalReplies, blockedUsers, flaggedContent, activeUsers });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUsers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  try {
    const users = await User.find().skip((page - 1) * limit).limit(limit).select('-password');
    const total = await User.countDocuments();
    res.json({ users, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const blockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.status = 'blocked';
    await user.save();
    await createNotification(user._id, "Your account has been blocked by an administrator.", "account_blocked");
    res.json({ message: 'User blocked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const unblockUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.status = 'active';
    user.abuse_count = 0; // Reset abuse count on manual unblock
    await user.save();
    await createNotification(user._id, "Your account has been unblocked by an administrator.", "account_unblocked");
    res.json({ message: 'User unblocked' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getFlaggedContent = async (req, res) => {
  try {
    const flaggedPosts = await Post.find({ is_flagged: true }).populate('user_id', 'username');
    const flaggedReplies = await Reply.find({ is_flagged: true }).populate('user_id', 'username');
    res.json({ flaggedPosts, flaggedReplies });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteContent = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (post) {
      await post.deleteOne();
      return res.json({ message: 'Post deleted' });
    }
    const reply = await Reply.findById(req.params.id);
    if (reply) {
      await reply.deleteOne();
      return res.json({ message: 'Reply deleted' });
    }
    res.status(404).json({ message: 'Content not found' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStats, getUsers, blockUser, unblockUser, getFlaggedContent, deleteContent };
