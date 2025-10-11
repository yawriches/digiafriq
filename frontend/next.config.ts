import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Turbopack configuration
  turbopack: {
    resolveExtensions: [".tsx", ".ts", ".jsx", ".js", ".json", ".css"]
  }
};

export default nextConfig;
