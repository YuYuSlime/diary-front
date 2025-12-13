// components/EvolveButton.tsx
"use client";

import React from "react";

type Props = {
  evolvable: boolean;
  onClickEvolveButton: () => void;

  disabled?: boolean;
};

export function EvolveButton({ evolvable, onClickEvolveButton, disabled }: Props) {
  if (!evolvable) return null;

  return (
    <button
      type="button"
      onClick={onClickEvolveButton}
      disabled={disabled}
      aria-label="進化する"
      style={{
        position: "absolute",
        left: 8,
        bottom: 8,
        pointerEvents: "auto",
        padding: "10px 12px",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.25)",
        background: "rgba(0,0,0,0.6)",
        color: "#fff",
        fontSize: 14,
        fontWeight: 700,
        cursor: disabled ? "not-allowed" : "pointer",
        userSelect: "none",
        backdropFilter: "blur(6px)",
      }}
    >
      進化
    </button>
  );
}
