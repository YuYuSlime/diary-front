"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function InfoRegistrationPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submitSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("/api/v1/sign_up", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          name,
          password,
        }),
      });

      const bodyText = await res.text();
      console.log("sign up body:", bodyText);

      if (res.status === 200) {
        router.push("/create-monster");
        return;
      }

      console.error("sign up failed, status:", res.status, bodyText);
      setError("登録に失敗しました");
    } catch (err) {
      console.error(err);
      setError("登録に失敗しました");
    }
  };

  return (
    <main className="page-center">
      <div className="card">
        <h1 className="card-title">登録情報の入力</h1>
        {error && <p className="error-text">{error}</p>}

        <form id="info-registration-form" onSubmit={submitSignUp}>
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
