const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true, maxlength: 200 },
  description: { type: String, required: true },
  tags: [{ type: String }],
  images: [{ type: String }],
  is_flagged: { type: Boolean, default: false },
  flag_reason: { type: String, default: '' },
  ai_confidence: { type: Number, default: 0 },
  view_count: { type: Number, default: 0 },
  reply_count: { type: Number, default: 0 },
}, { timestamps: true });

PostSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Post', PostSchema);
