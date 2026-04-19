const BASE = "http://localhost:8000";

export async function getAllSignals() {
  const res = await fetch(`${BASE}/signals/all`);
  if (!res.ok) throw new Error("Failed to fetch signals");
  return res.json();
}

export async function getSignal(symbol: string) {
  const res = await fetch(`${BASE}/signal/${symbol}`);
  if (!res.ok) throw new Error("Failed to fetch signal");
  return res.json();
}

export async function getPrices(symbol: string) {
  const res = await fetch(`${BASE}/prices/${symbol}`);
  if (!res.ok) throw new Error("Failed to fetch prices");
  return res.json();
}

export async function getAllPrices() {
  const res = await fetch(`${BASE}/prices`);
  if (!res.ok) throw new Error("Failed to fetch all prices");
  return res.json();
}