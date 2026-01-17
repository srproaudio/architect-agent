import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Silence the lockfile warning
  outputFileTracingRoot: path.join(__dirname, "./"),
};

export default nextConfig;
