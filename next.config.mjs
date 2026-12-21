/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    contentDispositionType: "inline",
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.santosh2.com.np" }],
        destination: "https://santosh2.com.np/:path*",
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [{ type: "header", key: "x-forwarded-proto", value: "http" }],
        destination: "https://santosh2.com.np/:path*",
        statusCode: 301,
      },
      { source: "/img/santosh-poudel.jpg", destination: "/img/santosh-poudel-web-developer-nepal.jpg", statusCode: 301 },
      { source: "/img/Santosh-poudelai.JPG", destination: "/img/santosh-poudel-ai-developer-verifiai-founder.jpg", statusCode: 301 },
      { source: "/img/Santoshpoudel.jpg", destination: "/img/santosh-poudel-portrait.jpg", statusCode: 301 },
      { source: "/img/Santosh.JPG", destination: "/img/santosh-poudel-natural-light.jpg", statusCode: 301 },
      { source: "/img/santoshp.JPG", destination: "/img/santosh-poudel-close-up.jpg", statusCode: 301 },
      { source: "/blog/who-is-santosh-poudel", destination: "/about", statusCode: 301 },
      { source: "/blog/what-does-santosh-poudel-do", destination: "/about", statusCode: 301 },
      { source: "/blog/santosh-poudel-and-verifiai", destination: "/about", statusCode: 301 },
      { source: "/blog/web-development-work-of-santosh-poudel", destination: "/about", statusCode: 301 },
      { source: "/blog/why-work-with-santosh-poudel-web-development", destination: "/about", statusCode: 301 },
      { source: "/me", destination: "/about", statusCode: 301 },
      { source: "/santosh-poudel", destination: "/about", statusCode: 301 },
      { source: "/santoshpoudel", destination: "/about", statusCode: 301 },
      { source: "/verifiai", destination: "/projects/verifai", permanent: true },
      { source: "/verifyai", destination: "/projects/verifai", permanent: true },
      { source: "/dexbotx", destination: "/projects/dexbotx", permanent: true },
      { source: "/discord-bot", destination: "/projects/dexbotx", permanent: true },
      { source: "/feed.xml", destination: "/rss.xml", statusCode: 301 },
      { source: "/site.webmanifest", destination: "/manifest.webmanifest", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
        ],
      },
      {
        source: "/img/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/(about|projects|projects/.*|blog|blog/.*)",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
        ],
      },
    ];
  },
};
export default nextConfig;
