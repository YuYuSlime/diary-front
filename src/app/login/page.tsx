"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [userEmail, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const UserSignInRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/v1/sign_in", {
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
      const bodyText = await res.text();
      console.log("body:", bodyText);

      if (res.status === 200) {
        router.push("/");
      } else {
        console.error("login failed, status:", res.status);
      }
    } catch (err) {
      console.log(err);
    }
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
