import TestForm from "./TestForm";
export default async function Home() {
  const res = await fetch("http://localhost:3000/health", {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`GET /health HTTP ${res.status}`);
  const data: { message: string } = await res.json();

  return (
    <main style={{ padding: 16 }}>
      <div>Initial GET: {data.message}</div>
      <TestForm />
    </main>
  );
}
