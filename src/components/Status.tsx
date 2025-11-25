// components/Status.tsx

import React, { act } from "react";
import type { Activity } from "@/types/monster";
import { CurrentExperienceBar } from "./CurrentExperienceBar";
import { ExperiencesPerGenres } from "./ExperiencesPerGenres";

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
  console.log(activities);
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
        <ExperiencesPerGenres activities={activities}></ExperiencesPerGenres>
        <CurrentExperienceBar
          currentExperience={currentExperience}
          maxExperience={maxExperience}
        ></CurrentExperienceBar>
      </header>
    </section>
  );
};
