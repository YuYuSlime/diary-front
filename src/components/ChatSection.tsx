import React, { useEffect, useState } from "react";

type ChatSectionProps = {
  nickname: string;
  onGrowthApplied: () => void;
};

import type { ChatItem } from "@/types/chat";
import ChatsGrowthsLog from "./ChatsGrowthsLog";
import InputChatForm from "./InputChatForm";

const ChatSection: React.FC<ChatSectionProps> = ({
  nickname,
  onGrowthApplied,
}) => {
  const [chats, setChats] = useState<ChatItem[]>([]);
  const [inputText, setInputText] = useState("");
  const [isSending, setIsSending] = useState(false);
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

      const items = json.chats as ChatItem[];
      setChats(items);
    } catch (err) {
      console.error("failed to fetch /api/v1/chats:", err);
    }
  };

  const postUsersChat = async () => {
    const trimmed = inputText.trim();
    if (!trimmed || isSending) return;

    setIsSending(true);
    try {
      const res = await fetch("/api/v1/chats", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ message: trimmed }),
      });

      const json = await res.json();
      const newChat = json.chat as ChatItem;
      console.log("POST /api/v1/chats response:", newChat);
      setChats((prev) => [...prev, newChat]);

      if (!res.ok) {
        console.error("chat post failed:", res.status, json);
        return;
      }

      setInputText("");
      onGrowthApplied();
    } catch (err) {
      console.error("failed to post /api/v1/chats:", err);
    } finally {
      setIsSending(false);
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
        className="underline-bleed-2"
      >
        {nickname} の成長記録
      </div>
      <div
        style={{
          flex: 1,
          overflowY: "auto",
        }}
      >
        <ChatsGrowthsLog chats={chats} nickname={nickname} />
      </div>

      <div
        style={{
          marginTop: "4px",
        }}
      >
        <InputChatForm
          value={inputText}
          onChange={setInputText}
          onSubmit={postUsersChat}
          disabled={isSending}
        />
      </div>
    </div>
  );
};

export default ChatSection;
