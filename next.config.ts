import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  outputFileTracingIncludes: {
    "/api/leads": ["./email-templates/*.html"],
  },
};

export default nextConfig;
