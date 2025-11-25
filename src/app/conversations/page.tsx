"use client";

import { useEffect, useState } from "react";

export default function ConversationPage() {
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);

  async function fetchCurrentUser(): Promise<string | null> {
    const res = await fetch("http://localhost:3000/current_user", {
      method: "GET",
      headers: { Accept: "application/json" },
      credentials: "include",
    });
    const data = await res.json();
    console.log("fetched in conversation page", data);
    return data?.email ?? null;
  }

  useEffect(() => {
    fetchCurrentUser()
      .then(setCurrentUserEmail)
      .catch(() => setCurrentUserEmail(null));
  }, []);

  return (
    <div>
      {currentUserEmail
        ? `${currentUserEmail}'s conversation page`
        : "Failed to fetch user's Email."}
    </div>
  );
}
