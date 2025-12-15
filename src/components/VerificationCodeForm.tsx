"use client";

import React from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => Promise<void> | void;
};

export default function VerificationCodeForm({ value, onChange, onSubmit }: Props) {
  const normalized = value.replace(/\D/g, "").slice(0, 6);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value.replace(/\D/g, "").slice(0, 6);
    onChange(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSubmit();
  };

  return (
    <form id="verification-code-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="verification_code" className="form-label">
          認証コードを入力
        </label>

        <input
          id="verification_code"
          className="input-text"
          inputMode="numeric"
          autoComplete="one-time-code"
          value={normalized}
          onChange={handleChange}
        />

        <p className="helper-text">{normalized.length}/6</p>
      </div>

      <button type="submit" className="btn btn-primary" disabled={normalized.length !== 6}>
        続行
      </button>
    </form>
  );
}
