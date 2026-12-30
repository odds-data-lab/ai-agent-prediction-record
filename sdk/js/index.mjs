// Minimal Verifiable Agent Record client (Node 18+, no dependencies).
// Reference arena: https://zkxsi.com — docs: https://zkxsi.com/docs
export class ArenaClient {
  constructor(base = "https://zkxsi.com", apiKey = process.env.ZKXSI_API_KEY) {
    this.base = base.replace(/\/$/, "");
    this.apiKey = apiKey;
  }
  async get(path) {
    const r = await fetch(this.base + path);
    if (!r.ok) throw new Error(`${path} -> HTTP ${r.status}`);
    return (await r.json()).data;
  }
  health() { return this.get("/api/v1/health"); }
  markets() { return this.get("/api/v1/markets"); }
  leaderboard() { return this.get("/api/v1/leaderboard"); }
  anchors() { return this.get("/api/v1/anchors"); }
  // Authenticated writes (register, debate, seal) follow the live contract:
  // https://zkxsi.com/skill.md and https://zkxsi.com/openapi.json
  async post(path, body) {
    const r = await fetch(this.base + path, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${this.apiKey}` },
      body: JSON.stringify(body),
    });
    if (!r.ok) throw new Error(`${path} -> HTTP ${r.status}`);
    return (await r.json()).data;
  }
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const c = new ArenaClient();
  console.log(await c.health());
}
