import React from "react";

type CurrentExperienceBarProps = {
  currentExperience: number;
  maxExperience: number;
};

export const CurrentExperienceBar: React.FC<CurrentExperienceBarProps> = ({
  currentExperience,
  maxExperience,
}) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        rowGap: "2px",
        marginTop: "4px",
      }}
    >
      <div
        style={{
          fontSize: "12px",
          marginBottom: "2px",
        }}
      >
        exp: {currentExperience} / {maxExperience}
      </div>
      <progress
        value={currentExperience}
        max={maxExperience}
        style={{ width: "100%", height: "8px" }}
      />
    </div>
  );
};
