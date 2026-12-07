export const API_BASE_URL: string = "https://bc7bcdb800dc0b.app.lhr.life/api";

export const ENDPOINTS = {
  discover: `${API_BASE_URL}/discover`,
  health: `${API_BASE_URL}/health`,
};

export type Domain = "physics_all" | "biology" | "drug" | "chemistry" | "finance";

export interface DiscoverRequest {
  domain: Domain;
  data: string;
  format: "json" | "csv";
}

export interface DiscoverResponse {
  engine: string;
  r2_score: number;
  formula: string;
  runtime_ms?: number;
}

export async function checkHealth(): Promise<boolean> {
  try {
    const res = await fetch(ENDPOINTS.health);
    return res.ok;
  } catch {
    return false;
  }
}

export async function discover(req: DiscoverRequest): Promise<DiscoverResponse> {
  try {
    const res = await fetch(ENDPOINTS.discover, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req),
    });
    if (!res.ok) throw new Error("API error");
    return (await res.json()) as DiscoverResponse;
  } catch {
    await new Promise((r) => setTimeout(r, 1500));
    return {
      engine: "DemoEngine (Backend Offline)",
      r2_score: 0.9937,
      formula: "y = 2.5 * X0^2 + 1.5 * X1 (Demo Data)",
      runtime_ms: 1500,
    };
  }
}
