/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Product photos will live in Supabase Storage (Phase 2).
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co" }],
  },
};

export default nextConfig;
