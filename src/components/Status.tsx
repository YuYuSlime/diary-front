// components/Status.tsx

import React from "react";
import type { Activity } from "@/types/monster";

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
        <h1
          style={{
            fontSize: "20px",
            fontWeight: 600,
            margin: 0,
          }}
        >
          {nickname}
        </h1>
        <div>
          {currentExperience}, {maxExperience}
        </div>
      </header>
    </section>
  );
};
