"use client";

import React, { useMemo } from "react";
import type { Activity } from "@/types/monster";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip,
} from "recharts";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  activities: Activity[];
};

const GENRE_LABELS: Record<number, string> = {
  1: "食事",
  2: "睡眠",
  3: "勉強",
  4: "運動",
  5: "趣味",
  6: "休息",
};

export function GenreRadarChartModal({ isOpen, onClose, activities }: Props) {
  const chartData = useMemo(() => {
    return activities.map((a) => ({
      genre:
        a.activity_name ??
        GENRE_LABELS[a.activity_genre_id] ??
        `Genre ${a.activity_genre_id}`,
      experience: a.experience,
    }));
  }, [activities]);

  const maxExperience = useMemo(() => {
    const max = chartData.reduce((acc, cur) => Math.max(acc, cur.experience), 0);
    return Math.max(1, max);
  }, [chartData]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="overlay overlay-center modal-backdrop"
      onClick={onClose}
    >
      <div
        className="modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="modal-close"
        >
          ×
        </button>

        <div style={{ width: "100%", height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={chartData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="genre" />
              <PolarRadiusAxis domain={[0, maxExperience]} />
              <Tooltip />
              <Radar dataKey="experience" />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
