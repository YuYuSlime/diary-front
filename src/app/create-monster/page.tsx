"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

export default function CreateMonsterPage() {
  const router = useRouter();
  const [monsterName, setMonsterName] = useState("");

  //もし生きているモンスターがいればリダイレクト
  const fetchMonster = async () => {
    const res = await fetch("/api/v1/current_monster", {
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    if (res.status === 401) {
      router.push("/login");
      return;
    } else if (res.status === 200) {
      router.push("/");
    }
    if (!res.ok) {
      throw new Error(`GET /api/v1/current_monster HTTP ${res.status}`);
    }
  };

  useEffect(() => {
    fetchMonster();
  }, []);

  const createMonsterRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/v1/new_monster", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          // バックエンドの想定どおり {"name": "..."} だけを送る
          name: monsterName,
        }),
      });

      const bodyText = await res.text();
      console.log("new monster body:", bodyText);

      if (res.status === 204) {
        // 204 No Content が返ってきたらルートへ遷移
        router.push("/");
      } else {
        console.error("create monster failed, status:", res.status);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <main className="page-center">
      <div className="card">
        <h1 className="card-title">モンスターの名前を決める</h1>
        <p className="card-subtitle">
          モンスターにつける名前を入力してください。
        </p>

        <form id="create-monster-form" onSubmit={createMonsterRequest}>
          <div className="form-field">
            <label htmlFor="monster-name" className="form-label">
              名前
            </label>
            <input
              id="monster-name"
              className="input-text"
              value={monsterName}
              onChange={(e) => setMonsterName(e.target.value)}
              placeholder="スライムくん"
            />
          </div>

          <button type="submit" className="btn btn-primary">
            モンスターを作成
          </button>
        </form>
      </div>
    </main>
  );
}
