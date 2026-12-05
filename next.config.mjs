/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { globalNotFound: true },
  async redirects() {
    return [{ source: "/en/:path*", destination: "/:path*", permanent: true }];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/blogs/:path*", destination: "/en/blogs/:path*" },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "i.ibb.co" },
      { protocol: "https", hostname: "media.giphy.com" },
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
      { protocol: "https", hostname: "media.geeksforgeeks.org" },
      { protocol: "https", hostname: "cdn.simpleicons.org" },
      { protocol: "https", hostname: "cdn-1.webcatalog.io" },
    ],
  },
};

export default nextConfig;
