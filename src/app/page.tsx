"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { CurrentMonsterResponse, EvolveResult } from "@/types/monster";
import { Status } from "@/components/Status";
import ChatSection from "@/components/ChatSection";
import Image from "next/image";
import { EvolveButton } from "@/components/EvolveButton";
import { NewEvolveFormModal } from "@/components/NewEvolveFormModal";

export default function Home() {
  const router = useRouter();
  const [data, setData] = useState<CurrentMonsterResponse | null>(null);
  const [showEvolvable, setShowEvolvable] = useState(false);
  const [isEvolveModalOpen, setIsEvolveModalOpen] = useState(false);
  const [evolveResult, setEvolveResult] = useState<EvolveResult | null>(null);

  const fetchMonster = async () => {
    const res = await fetch("/api/v1/current_monster", {
      credentials: "include",
      headers: { Accept: "application/json" },
    });

    if (res.status === 401) {
      router.push("/login");
      return;
    }
    if (!res.ok) {
      throw new Error(`GET /api/v1/current_monster HTTP ${res.status}`);
    }

    const json: CurrentMonsterResponse = await res.json();
    setData(json);
    setShowEvolvable(Boolean(json.evolvable));
  };
  useEffect(() => {
    fetchMonster();
  }, []);

  const handleGrowthApplied = () => {
    fetchMonster();
  };

    const postEvolveRequest = async () => {
    if (!data) return;

    const res = await fetch("/api/v1/evolve", {
      method: "POST",
      credentials: "include",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      }
    });

    if (!res.ok) {
      throw new Error(`POST /api/v1/evolve HTTP ${res.status}`);
    }

    const json = (await res.json()) as EvolveResult;
    setEvolveResult(json);
    setIsEvolveModalOpen(true);
    await fetchMonster();
  };

  if (!data) {
    return (
      <main style={{ padding: 16 }}>
        <div>Loading...</div>
      </main>
    );
  }

  return (
    <main
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        padding: 0,
        margin: 0,
        overflow: "hidden",
      }}
    >
      {evolveResult && (
        <NewEvolveFormModal
          isOpen={isEvolveModalOpen}
          onClose={() => setIsEvolveModalOpen(false)}
          default_name={evolveResult.default_name}
          description={evolveResult.description}
          image_url={evolveResult.image_url}
        />
      )}
      <div
        style={{
          position: "absolute",
          top: "0",
          left: "0",
          width: "33.33vw",
          height: "25vh",
          padding: "4px",
          boxSizing: "border-box",
          border: "4px",
        }}
      >
        <Status
          nickname={data.nickname}
          activities={data.activities}
          currentExperience={data.current_experience}
          maxExperience={data.specie_data.max_experience}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: "10vh",
          left: "50%",
          transform: "translateX(-50%)",
          width: "40vw",
          height: "30vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            pointerEvents: "none",
            }}
        >
        <Image
          src={`/monster_pics/${data.specie_data.image_url}`}
          alt={data.nickname}
          width={200}
          height={200}
          style={{ objectFit: "contain" }}
          priority
        />
        <EvolveButton evolvable={showEvolvable} onClickEvolveButton={postEvolveRequest}/>
        </div>
      </div>
      
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "100vw",
          height: "50vh",
          backgroundColor: "#000000",
          color: "#ffffff",
          padding: 8,
          boxSizing: "border-box",
          overflowY: "auto",
        }}
      >
        <ChatSection
          nickname={data.nickname}
          onGrowthApplied={handleGrowthApplied}
        />
      </div>
    </main>
  );
}
