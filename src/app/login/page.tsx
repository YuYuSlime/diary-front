"use client";

import { useState } from "react";

export default function LoginPage() {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  return (
    <>
      <main>Its login page</main>
      <form id="user-name-form">
        <input
          name="userName"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="enter your name"
          style={{ background: "white" }}
        />
      </form>

      <form id="password-form">
        <input
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="enter your password"
          style={{ background: "white" }}
        />
      </form>
      <div>
        userName: {userName}
        password: {password}
      </div>
    </>
  );
}
