const Reply = require('../models/Reply');
const Post = require('../models/Post');
const User = require('../models/User');
const AbuseLog = require('../models/AbuseLog');
const { moderateContent } = require('../services/aiModeration');
const { createNotification } = require('../services/notificationService');

const createReply = async (req, res) => {
  const { content, images } = req.body;
  const postId = req.params.id;

  try {
    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    // AI Moderation
    const moderation = await moderateContent(content);

    const reply = new Reply({
      post_id: postId,
      user_id: req.user._id,
      content,
      images,
      is_flagged: moderation.is_abusive,
      flag_reason: moderation.reason,
      ai_confidence: moderation.confidence
    });

    await reply.save();
    
    // Increment post reply count if not flagged
    if (!moderation.is_abusive) {
      post.reply_count += 1;
      await post.save();

      // Notify post author
      if (post.user_id.toString() !== req.user._id.toString()) {
        await createNotification(post.user_id, `${req.user.username} replied to your post: "${post.title}"`, "new_reply", post._id);
      }
    } else {
      // Abusive logic
      const user = await User.findById(req.user._id);
      user.abuse_count += 1;
      
      if (user.abuse_count >= 3) {
        user.status = 'blocked';
        await createNotification(user._id, "Your account has been permanently blocked due to repeated violations.", "account_blocked");
      } else {
        await createNotification(user._id, `Your reply was flagged for: ${moderation.reason}. Caution: ${3 - user.abuse_count} warnings left.`, "abuse_warning");
      }
      await user.save();

      await AbuseLog.create({
        user_id: user._id,
        content_type: 'Reply',
        content_id: reply._id,
        ai_reason: moderation.reason,
        ai_confidence: moderation.confidence
      });
    }

    res.status(201).json(reply);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getReplies = async (req, res) => {
  try {
    const replies = await Reply.find({ post_id: req.params.id, is_flagged: false })
      .populate('user_id', 'username profile_picture')
      .sort({ createdAt: 1 });
    res.json(replies);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReply, getReplies };
