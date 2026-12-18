import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages check whether image files exist in public/ at build time (fs.existsSync), which makes
  // file tracing pull the whole public/ folder into the server function. Every page is prerendered,
  // so the function never reads those images; public/ is served from the CDN instead.
  outputFileTracingExcludes: {
    "**": ["public/**/*"],
  },
};

export default nextConfig;
