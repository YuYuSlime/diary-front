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
    <main className="page-center">
      <div className="card">
        <h1 className="card-title">ログイン</h1>
        <p className="card-subtitle">
          メールアドレスとパスワードを入力してください。
        </p>

        <form id="login-form" onSubmit={UserSignInRequest}>
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              メールアドレス
            </label>
            <input
              id="email"
              name="userEmail"
              className="input-text"
              value={userEmail}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
            />
          </div>

          <div className="form-field">
            <label htmlFor="password" className="form-label">
              パスワード
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className="input-text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            ログイン
          </button>
        </form>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => router.push("/sign-up")}
        >
          アカウントを作成
        </button>
      </div>
    </main>
  );
}
