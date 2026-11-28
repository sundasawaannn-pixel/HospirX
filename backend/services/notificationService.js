// services/notificationService.js
class NotificationService {
  constructor() {
    this.io = null;
  }

  initialize(ioInstance) {
    this.io = ioInstance;
  }

  notifyUser(userId, event, payload) {
    try {
      if (!this.io) return console.error("Socket not initialized");
      this.io.to(String(userId)).emit(event, payload);
    } catch (err) {
      console.error("Notification Error:", err.message);
    }
  }

  notifyAdmins(event, payload) {
    try {
      if (!this.io) return;
      this.io.to("admins").emit(event, payload);
    } catch (err) {
      console.error("Notify Admin Error:", err.message);
    }
  }
}

export default new NotificationService();
