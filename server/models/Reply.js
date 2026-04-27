const mongoose = require('mongoose');

const ReplySchema = new mongoose.Schema({
  post_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Post', required: true },
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  images: [{ type: String }],
  is_flagged: { type: Boolean, default: false },
  flag_reason: { type: String, default: '' },
  ai_confidence: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Reply', ReplySchema);
