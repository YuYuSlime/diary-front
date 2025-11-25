// src/components/ChatsGrowthsLog.tsx
"use client";

import React from "react";
import type { ChatItem } from "@/types/chat";
import UserInput from "@/components/UserInput";
import GrowthOutput from "@/components/GrowthOutput";

type ChatsGrowthsLogProps = {
  chats: ChatItem[];
  nickname: string;
};

const ChatsGrowthsLog: React.FC<ChatsGrowthsLogProps> = ({
  chats,
  nickname,
}) => {
  console.log("chat ChatsGrowthsLog", chats);
  if (!chats.length) {
    return (
      <div style={{ fontSize: "12px", opacity: 0.8 }}>
        まだ会話ログがありません。
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        fontSize: "12px",
      }}
    >
      {chats.map((chat) => (
        <div key={chat.chat_id} style={{ marginBottom: 4 }}>
          <UserInput content={chat.content} />
          <GrowthOutput nickname={nickname} growths={chat.growths} />
        </div>
      ))}
    </div>
  );
};

export default ChatsGrowthsLog;
