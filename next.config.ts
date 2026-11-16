import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(__dirname),
  allowedDevOrigins: ["192.168.1.4", "192.168.1.11", "192.168.1.34", "localhost", "127.0.0.1"],
  serverExternalPackages: ["@libsql/client", "sharp"],
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
