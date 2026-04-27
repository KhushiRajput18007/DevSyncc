const Notification = require('../models/Notification');

const createNotification = async (userId, message, type, relatedId = null) => {
  try {
    const notification = new Notification({
      user_id: userId,
      message,
      type,
      related_id: relatedId
    });
    await notification.save();
    return notification;
  } catch (error) {
    console.error("Notification Service Error:", error);
  }
};

module.exports = { createNotification };
