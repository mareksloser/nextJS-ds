import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    transpilePackages: [
        "@gov-design-system-ce/react",
        "@gov-design-system-ce/components",
        "@gov-design-system-ce/styles",
    ],
};

export default nextConfig;
