"use client";

import React from "react";

type UserInputProps = {
  content: string;
};

const UserInput: React.FC<UserInputProps> = ({ content }) => {
  return (
    <div className="log-block log-text user-input">
      {content}
    </div>
  );
};

export default UserInput;
