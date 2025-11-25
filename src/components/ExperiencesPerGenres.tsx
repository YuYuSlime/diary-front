// components/ExperiencesPerGenres.tsx

import React from "react";
import type { Activity } from "@/types/monster";

type ExperiencesPerGenresProps = {
  activities: Activity[];
};

const GENRE_ORDER: string[] = ["食事", "睡眠", "勉強", "運動", "趣味", "休息"];

export const ExperiencesPerGenres: React.FC<ExperiencesPerGenresProps> = ({
  activities,
}) => {
  const getExperienceByName = (name: string): number => {
    const found = activities.find((a) => a.activity_name === name);
    return found ? found.experience : 0;
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        rowGap: "2px",
        columnGap: "4px",
        fontSize: "12px",
      }}
    >
      {GENRE_ORDER.map((name) => (
        <div
          key={name}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "1px 2px",
          }}
        >
          <span style={{ marginRight: "4px" }}>{name}</span>
          <span>{getExperienceByName(name)}</span>
        </div>
      ))}
    </div>
  );
};
