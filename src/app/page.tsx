"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { CurrentMonsterResponse } from "@/types/monster";

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState<CurrentMonsterResponse | null>(null);
  const fetchMonster = async () => {
    const res = await fetch("/api/v1/current_monster", {
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    if (res.status === 401) {
      router.push("/login");
    }

    if (!res.ok) {
      throw new Error(`GET /api/v1/current_monster HTTP ${res.status}`);
    }

    const json = await res.json();
    setData(json);
  };
  useEffect(() => {
    fetchMonster();
  }, []);

  return (
    <main style={{ padding: 16 }}>
      <div>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </main>
  );
}
