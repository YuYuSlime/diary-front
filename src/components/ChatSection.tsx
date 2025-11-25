// src/components/ChatSection.tsx

import React from "react";

type ChatSectionProps = {
  nickname: string;
  onGrowthApplied: () => void;
};

const ChatSection: React.FC<ChatSectionProps> = ({
  nickname,
  onGrowthApplied,
}) => {
  return (
    <div
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          fontSize: "12px",
          opacity: 0.8,
          marginBottom: "8px",
        }}
      >
        {nickname} との会話ログ
      </div>
      <div style={{ flex: 1 }}>{/* TODO: ChatGrowthsLog を入れる */}</div>

      <div>{/* TODO: InputMessageForm を入れる */}</div>
    </div>
  );
};

export default ChatSection;
