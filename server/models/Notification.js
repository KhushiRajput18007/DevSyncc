const mongoose = require('mongoose');

const NotificationSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['new_reply', 'abuse_warning', 'account_blocked', 'account_unblocked'], required: true },
  is_read: { type: Boolean, default: false },
  related_id: { type: mongoose.Schema.Types.ObjectId }, // Post or User ID
}, { timestamps: true });

module.exports = mongoose.model('Notification', NotificationSchema);
