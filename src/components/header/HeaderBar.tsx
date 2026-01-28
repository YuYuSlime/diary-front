import React from "react";
import NotificationBadge from "./NotificationBadge";

const HeaderBar: React.FC = () => {
  return (
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <NotificationBadge />
    </div>
  );
};

export default HeaderBar;
