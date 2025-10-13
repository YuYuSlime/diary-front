import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    
    return[
      { source: "/health", destination: "http://localhost:3000/health"}
    ]
  },
};

export default nextConfig;
