const mongoose = require('mongoose');

const AbuseLogSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  content_type: { type: String, enum: ['Post', 'Reply'], required: true },
  content_id: { type: mongoose.Schema.Types.ObjectId, required: true },
  ai_reason: { type: String, required: true },
  ai_confidence: { type: Number, required: true },
}, { timestamps: true });

module.exports = mongoose.model('AbuseLog', AbuseLogSchema);
