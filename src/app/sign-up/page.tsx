"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const UserSignUpRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/v1/sign_up", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          user: {
            email: email,
            password: password,
            name: name,
          },
        }),
      });

      const bodyText = await res.text();
      console.log("sign up body:", bodyText);

      if (res.status === 200) {
        router.push("/create-monster");
      } else {
        console.error("sign up failed, status:", res.status);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="page-center">
      <div className="card">
        <h1 className="card-title">アカウント作成</h1>
        <p className="card-subtitle">
          メールアドレス・パスワード・名前を入力してください。
        </p>

        <form id="sign-up-form" onSubmit={UserSignUpRequest}>
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              メールアドレス
            </label>
            <input
              id="email"
              className="input-text"
              value={email}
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
              className="input-text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <div className="form-field">
            <label htmlFor="name" className="form-label">
              名前
            </label>
            <input
              id="name"
              className="input-text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="名前を入力"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            アカウントを作成
          </button>
        </form>
      </div>
    </main>
  );
}
