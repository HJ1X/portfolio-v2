import type { NextConfig } from "next";

// Everything in public/ ships with every deployment, so each resume is hidden
// from all profiles except the one that links to it.
const RESUME_OWNERS: Record<string, string> = {
  "/resume/himanshu.pdf": "HIMANSHU",
  "/resume/himanshu-jaroli.pdf": "HIMANSHU_CORPORATE",
};

const hiddenResumes = Object.entries(RESUME_OWNERS)
  .filter(([, owner]) => owner !== process.env.NEXT_PUBLIC_PROFILE)
  // Rewriting to a path that doesn't exist answers with a 404.
  .map(([source]) => ({ source, destination: "/404" }));

const nextConfig: NextConfig = {
  async rewrites() {
    // beforeFiles: the rule has to win over the static file itself.
    return { beforeFiles: hiddenResumes, afterFiles: [], fallback: [] };
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
