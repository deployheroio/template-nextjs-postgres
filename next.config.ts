import type { NextConfig } from "next";

const config: NextConfig = {
  // The build writes a small server with only the files it needs.
  output: "standalone",
  poweredByHeader: false,
  experimental: {
    // The form is the only thing visitors send.
    serverActions: { bodySizeLimit: "16kb" },
  },
};

export default config;
