import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The game is a separate Vite app in game/, built into public/game.
  async rewrites() {
    return [{ source: "/game", destination: "/game/index.html" }];
  },
};

export default nextConfig;
