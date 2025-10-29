"use client";

import React, { useState } from "react";

export default function LoginPage() {
  const [userEmail, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const UserSignInRequest = async () => {
    await fetch("http://localhost:3000/users/sign_in", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        user: {
          email: userEmail,
          password: password,
        },
      }),
    });
  };

  return (
    <>
      <main>Its login page</main>
      <form id="login-form" onSubmit={UserSignInRequest}>
        <input
          name="userEmail"
          value={userEmail}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="enter your name"
          style={{ background: "white" }}
        />
        <input
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="enter your password"
          style={{ background: "white" }}
        />
        <button type="submit">ログイン</button>
      </form>
      <div>
        userName: {userEmail}
        password: {password}
      </div>
    </>
  );
}
