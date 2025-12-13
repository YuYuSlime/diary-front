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
      className="overlay overlay-center modal-backdrop"
    >
      <div className="modal">
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="modal-close"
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
