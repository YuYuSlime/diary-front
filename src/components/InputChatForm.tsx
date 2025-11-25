"use client";

import React from "react";

type InputChatFormProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
};

const InputChatForm: React.FC<InputChatFormProps> = ({
  value,
  onChange,
  onSubmit,
  disabled,
}) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (disabled) return;
    onSubmit();
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        gap: 8,
        paddingTop: 8,
      }}
    >
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="今日の行動を入力..."
        style={{
          flex: 1,
          padding: "6px 8px",
          borderRadius: "8px",
          border: "1px solid rgba(255, 255, 255, 0.4)",
          backgroundColor: "rgba(0, 0, 0, 0.4)",
          color: "#ffffff",
          fontSize: "12px",
          outline: "none",
          boxSizing: "border-box",
        }}
      />

      <button
        type="submit"
        disabled={disabled || !value.trim()}
        style={{
          padding: "6px 10px",
          borderRadius: "999px",
          border: "none",
          fontSize: "12px",
          fontWeight: 600,
          cursor: disabled || !value.trim() ? "default" : "pointer",
          backgroundColor:
            disabled || !value.trim() ? "rgba(255, 255, 255, 0.2)" : "#ffffff",
          color: "#000000",
          opacity: disabled ? 0.6 : 1,
          transition: "background-color 0.1s ease, opacity 0.1s ease",
        }}
      >
        送信
      </button>
    </form>
  );
};

export default InputChatForm;
