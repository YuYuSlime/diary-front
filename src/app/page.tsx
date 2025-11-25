"use client";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
type Activity = {
  activity_genre_id: number;
  activity_name: string | null;
  experience: number;
};

type SpecieData = {
  image_url: string;
  max_experience: number;
};

type CurrentMonsterResponse = {
  nickname: string;
  current_experience: number;
  activities: Activity[];
  specie_data: SpecieData;
};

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
