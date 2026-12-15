const { randomUUID } = require("node:crypto");

let notifications = [];

function cloneNotification(notification) {
  return { ...notification };
}

function getNotifications() {
  return notifications.map(cloneNotification);
}

function addNotification(title, body) {
  const notification = {
    id: randomUUID(),
    title,
    body,
    timestamp: new Date().toISOString()
  };

  notifications.unshift(notification);
  return cloneNotification(notification);
}

function removeNotification(id) {
  const index = notifications.findIndex(notification => notification.id === id);
  if (index === -1) return null;

  const [removed] = notifications.splice(index, 1);
  return cloneNotification(removed);
}

module.exports = {
  getNotifications,
  addNotification,
  removeNotification
};
