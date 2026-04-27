const Post = require('../models/Post');
const User = require('../models/User');
const AbuseLog = require('../models/AbuseLog');
const { moderateContent } = require('../services/aiModeration');
const { createNotification } = require('../services/notificationService');

const createPost = async (req, res) => {
  const { title, description, tags, images } = req.body;

  try {
    // AI Moderation
    const moderation = await moderateContent(`${title} ${description} ${(tags || []).join(' ')}`);
    
    const post = new Post({
      user_id: req.user._id,
      title,
      description,
      tags: tags || [],
      images: images || [],
      is_flagged: moderation.is_abusive,
      flag_reason: moderation.reason,
      ai_confidence: moderation.confidence
    });

    await post.save();

    if (moderation.is_abusive) {
      // Update User abuse count
      const user = await User.findById(req.user._id);
      user.abuse_count += 1;
      
      if (user.abuse_count >= 3) {
        user.status = 'blocked';
        await createNotification(user._id, "Your account has been permanently blocked due to repeated violations.", "account_blocked");
      } else {
        await createNotification(user._id, `Your post was flagged for: ${moderation.reason}. Caution: ${3 - user.abuse_count} warnings left.`, "abuse_warning");
      }
      await user.save();

      // Log Abuse
      await AbuseLog.create({
        user_id: user._id,
        content_type: 'Post',
        content_id: post._id,
        ai_reason: moderation.reason,
        ai_confidence: moderation.confidence
      });
    }

    res.status(201).json(post);
  } catch (error) {
    console.error("Create Post Error:", error);
    res.status(500).json({ message: error.message });
  }
};

const getPosts = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const sortBy = req.query.sortBy || 'createdAt';
  const tag = req.query.tag;

  let query = { is_flagged: false };
  if (tag) query.tags = tag;

  try {
    const posts = await Post.find(query)
      .populate('user_id', 'username profile_picture')
      .sort({ [sortBy]: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Post.countDocuments(query);

    res.json({ posts, total, page, pages: Math.ceil(total / limit) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPostById = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id).populate('user_id', 'username full_name profile_picture');
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.view_count += 1;
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    if (post.user_id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    res.json({ message: 'Post removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createPost, getPosts, getPostById, deletePost };
