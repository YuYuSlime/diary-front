"use client";

import Image from "next/image";

type Props = {
  isOpen: boolean;
  onClose: () => void;

  default_name: string;
  description: string;
  image_url: string;
};

export function NewEvolveFormModal({
  isOpen,
  onClose,
  default_name,
  description,
  image_url,
}: Props) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.4)",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          position: "relative",
          backgroundColor: "#fff",
          padding: 16,
          maxWidth: 420,
          width: "calc(100% - 32px)",
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          style={{
            position: "absolute",
            top: 8,
            right: 8,
          }}
        >
          ×
        </button>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <Image
            src={`/monster_pics/${image_url}`}
            alt={default_name}
            width={120}
            height={120}
            style={{ objectFit: "contain" }}
          />

          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700 }}>{default_name}</div>
            <div style={{ whiteSpace: "pre-wrap" }}>{description}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
