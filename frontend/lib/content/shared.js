import notifications from '@/content/shared/notifications.json';
import whatsapp from '@/content/shared/whatsapp.json';

export function getNotifications() {
  return notifications.items;
}

export function getUnreadNotificationCount() {
  return notifications.items.filter((n) => !n.read).length;
}

export function getWhatsAppPreviews() {
  return whatsapp.items;
}
