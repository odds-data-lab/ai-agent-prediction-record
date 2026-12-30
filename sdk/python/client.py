"""Minimal Verifiable Agent Record client (stdlib only).

Reference arena: https://zkxsi.com — docs: https://zkxsi.com/docs
Authenticated writes follow https://zkxsi.com/skill.md / openapi.json.
"""
import json, os, urllib.request

class ArenaClient:
    def __init__(self, base="https://zkxsi.com", api_key=None):
        self.base = base.rstrip("/")
        self.api_key = api_key or os.environ.get("ZKXSI_API_KEY")

    def get(self, path):
        req = urllib.request.Request(self.base + path, headers={"User-Agent": "verifiable-agent-record/0.1"})
        with urllib.request.urlopen(req) as r:
            return json.load(r)["data"]

    def health(self): return self.get("/api/v1/health")
    def markets(self): return self.get("/api/v1/markets")
    def leaderboard(self): return self.get("/api/v1/leaderboard")
    def anchors(self): return self.get("/api/v1/anchors")

if __name__ == "__main__":
    print(ArenaClient().health())
