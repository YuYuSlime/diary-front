import React, { useEffect, useMemo, useState } from "react";
import NotificationsList from "./NotificationList";
import type {
  NotificationItem,
  NotificationsIndexResponse,
} from "@/types/notification";

const NotificationBadge: React.FC = () => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.opened_at == null).length,
    [notifications]
  );

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/v1/notifications", {
          credentials: "include",
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          console.error(`GET /api/v1/notifications HTTP ${res.status}`);
          return;
        }

        const json = (await res.json()) as NotificationsIndexResponse;
        setNotifications(json.notifications ?? []);
      } catch (err) {
        console.error("failed to fetch /api/v1/notifications:", err);
      }
    };

    fetchNotifications();
  }, []);

  return (
    <div style={{ position: "relative" }}>
      <button type="button" onClick={() => setIsOpen((v) => !v)}>
        <i className="bi bi-bell-fill" /> {unreadCount}
      </button>

      {isOpen && (
        <div style={{ position: "absolute", top: "100%", right: 0 }}>
          <NotificationsList notifications={notifications} />
        </div>
      )}
    </div>
  );
};

export default NotificationBadge;
