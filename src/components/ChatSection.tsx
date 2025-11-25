// src/components/ChatSection.tsx

import React, { useEffect, useState } from "react";

type ChatSectionProps = {
  nickname: string;
  onGrowthApplied: () => void;
};

type GrowthLog = {
  users_monster_id: number;
  activity_genre_id: number;
  experience: number;
  chat_id?: number;
};

type ChatItem = {
  chat_id: number;
  content: string;
  growths: GrowthLog[];
};

const ChatSection: React.FC<ChatSectionProps> = ({
  nickname,
  onGrowthApplied,
}) => {
  const [chats, setChats] = useState<ChatItem[]>([]);
  const getUsersChats = async () => {
    try {
      const res = await fetch("/api/v1/chats", {
        credentials: "include",
        headers: { Accept: "application/json" },
      });

      if (!res.ok) {
        console.error(`GET /api/v1/chats HTTP ${res.status}`);
        return;
      }

      const json = await res.json();
      console.log("GET /api/v1/chats response:", json);

      const items = json.chats as ChatItem[];
      setChats(items);
    } catch (err) {
      console.error("failed to fetch /api/v1/chats:", err);
    }
  };

  useEffect(() => {
    getUsersChats();
  }, []);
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
function getUsersChats() {
  throw new Error("Function not implemented.");
}
