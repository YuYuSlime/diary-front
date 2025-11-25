// src/components/GrowthOutput.tsx
"use client";

import React from "react";
import type { GrowthLog } from "@/types/chat";

type GrowthOutputProps = {
  nickname: string;
  growths: GrowthLog[];
};

// activity_genre_id → ステータス名
const GENRE_LABELS: Record<number, string> = {
  1: "食事",
  2: "睡眠",
  3: "勉強",
  4: "運動",
  5: "趣味",
  6: "休息",
};

const GrowthOutput: React.FC<GrowthOutputProps> = ({ nickname, growths }) => {
  if (!growths.length) {
    return (
      <div
        style={{
          fontSize: "11px",
          opacity: 0.8,
          marginLeft: "4px",
        }}
      >
        ステータス変動はありませんでした。
      </div>
    );
  }

  return (
    <div
      style={{
        marginLeft: "4px",
        marginTop: "2px",
        fontSize: "11px",
      }}
    >
      {growths.map((g, index) => {
        const label = GENRE_LABELS[g.activity_genre_id] ?? "ステータス";
        return (
          <div key={index}>
            {nickname}は{label}が{g.experience}上がった
          </div>
        );
      })}
    </div>
  );
};

export default GrowthOutput;
