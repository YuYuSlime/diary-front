import React from "react";
import type { NotificationItem } from "@/types/notification";

type Props = {
  notifications: NotificationItem[];
};

const NotificationsList: React.FC<Props> = ({ notifications }) => {
  return (
    <div
      style={{
        position: "absolute",
        top: "100%",
        right: 0,
        width: "40vw",
        height: "40vh",
        overflowY: "auto",
        backgroundColor: "#fff",
        border: "1px solid #ddd",
      }}
    >
      {notifications.map((n) => (
        <div key={n.notification_id}>
          <div>{n.title}</div>
          <div>{n.timestamp}</div>
        </div>
      ))}
    </div>
  );
};

export default NotificationsList;
