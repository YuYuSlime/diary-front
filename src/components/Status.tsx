import React, { useState } from "react";
import type { Activity } from "@/types/monster";
import { CurrentExperienceBar } from "./CurrentExperienceBar";
import { ExperiencesPerGenres } from "./ExperiencesPerGenres";
import { GenreRadarChartModal } from "./GenreRadarChartModal";

type StatusProps = {
  nickname: string;
  currentExperience: number;
  maxExperience: number;
  activities: Activity[];
};

export const Status: React.FC<StatusProps> = ({
  nickname,
  currentExperience,
  maxExperience,
  activities,
}) => {
  
  const [isRadarOpen, setIsRadarOpen] = useState(false);
  return (
    <section>
      <header style={{ marginBottom: "8px" }}>
        <h4
          style={{
            fontSize: "20px",
            fontWeight: 600,
            margin: 0,
          }}
        >
          {nickname}
        </h4>          
          <button
            type="button"
            onClick={() => setIsRadarOpen(true)}
            aria-label="ジャンル別レーダーチャートを開く"
            style={{
              border: "none",
              background: "transparent",
              padding: 0,
              cursor: "pointer",
              lineHeight: 1,
            }}
          >
            <i className="bi bi-hexagon" />
          </button>
        <ExperiencesPerGenres activities={activities}></ExperiencesPerGenres>
        <CurrentExperienceBar
          currentExperience={currentExperience}
          maxExperience={maxExperience}
        >

        </CurrentExperienceBar>
              <GenreRadarChartModal
        isOpen={isRadarOpen}
        onClose={() => setIsRadarOpen(false)}
        activities={activities}
        />
      </header>
    </section>
  );
};
