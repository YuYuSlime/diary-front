"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import VerificationCodeForm from "@/components/VerificationCodeForm";

export default function SignUpPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  const [verificationCode, setVerificationCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submitEmailRegistration = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("/api/v1/email_registration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email }),
      });

      if (res.status === 204) {
        setEmailSent(true);
        return;
      }

      const bodyText = await res.text();
      console.error("email_registration failed:", res.status, bodyText);
      setError("メール送信に失敗しました");
    } catch (err) {
      console.error(err);
      setError("メール送信に失敗しました");
    }
  };

  const submitEmailConfirmation = async () => {
    setError(null);

    try {
      const res = await fetch("/api/v1/email_confirmation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          email,
          verification_code: verificationCode,
        }),
      });

      if (res.status === 200) {
        router.push("/info-registration");
        return;
      }

      const bodyText = await res.text();
      console.error("email_confirmation failed:", res.status, bodyText);
      setError("認証コードが正しくないか、期限切れです");
    } catch (err) {
      console.error(err);
      setError("認証に失敗しました");
    }
  };

  return (
    <main className="page-center">
      <div className="card">
        <h1 className="card-title">アカウント作成</h1>
        <p className="card-subtitle">メールアドレスを入力してください。</p>

        {error && <p className="error-text">{error}</p>}

        <form id="email-registration-form" onSubmit={submitEmailRegistration}>
          <div className="form-field">
            <label htmlFor="email" className="form-label">
              メールアドレス
            </label>
            <input
              id="email"
              className="input-text"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (emailSent) {
                  setEmailSent(false);
                  setVerificationCode("");
                }
              }}
            />
          </div>

          {!emailSent && <button type="submit" className="btn btn-primary">
            認証コードを送信
          </button>}
        </form>
        {emailSent && (
          <div style={{ marginTop: 16 }}>
            <p className="card-subtitle">
              6桁の認証コードを送信しました。
            </p>

            <VerificationCodeForm
              value={verificationCode}
              onChange={setVerificationCode}
              onSubmit={submitEmailConfirmation}
            />
          </div>
        )}
      </div>
    </main>
  );
}
