export type NotificationItem = {
  notification_id: number;
  title: string;
  timestamp: string;
  opened_at: string | null;
};

export type NotificationsIndexResponse = {
  notifications: NotificationItem[];
};