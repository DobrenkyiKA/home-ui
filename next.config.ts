import type { NextConfig } from "next";

import path from "path";

const nextConfig: NextConfig = {
  transpilePackages: ["ui-template"],
  outputFileTracingRoot: path.join(__dirname, "../"),
  experimental: {
    externalDir: true,
  },
};

export default nextConfig;
