import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
   images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "d3abc123.cloudfront.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
