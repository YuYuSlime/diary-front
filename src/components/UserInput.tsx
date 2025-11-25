// src/components/UserInput.tsx
"use client";

import React from "react";

type UserInputProps = {
  content: string;
};

const UserInput: React.FC<UserInputProps> = ({ content }) => {
  return (
    <div
      style={{
        alignSelf: "flex-start",
        maxWidth: "90%",
        padding: "6px 8px",
        borderRadius: "8px",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        marginBottom: "2px",
        fontSize: "12px",
        wordBreak: "break-word",
      }}
    >
      {content}
    </div>
  );
};

export default UserInput;
