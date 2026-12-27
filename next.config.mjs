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
      { source: "/img/santosh-poudel-web-developer-nepal.jpg", destination: "/img/santosh-poudel.jpg", statusCode: 301 },
      { source: "/img/Santosh-poudelai.JPG", destination: "/img/santosh-poudel-ai-developer-verifiai-founder.jpg", statusCode: 301 },
      { source: "/img/Santoshpoudel.jpg", destination: "/img/santosh-poudel-portrait.jpg", statusCode: 301 },
      { source: "/img/Santosh.JPG", destination: "/img/santosh-poudel-natural-light.jpg", statusCode: 301 },
      { source: "/img/santoshp.JPG", destination: "/blog/santosh-poudel-close-up.jpg", statusCode: 301 },
      { source: "/img/blockchain-future.png", destination: "/blog/blockchain-future.png", statusCode: 301 },
      { source: "/img/nepal-fintech-innovation-2026.png", destination: "/blog/nepal-fintech-innovation-2026.png", statusCode: 301 },
      { source: "/img/gta-6-launch-day.jpg", destination: "/blog/gta-6-launch-day.jpg", statusCode: 301 },
      { source: "/img/anthropic-ipo-ai-markets.png", destination: "/blog/anthropic-ipo-ai-markets.png", statusCode: 301 },
      { source: "/img/blockchain-nepal-use-cases.png", destination: "/blog/blockchain-nepal-use-cases.png", statusCode: 301 },
      { source: "/img/nepal-digital-payments-2026.png", destination: "/blog/nepal-digital-payments-2026.png", statusCode: 301 },
      { source: "/img/nepal-ai-tourism-2026.png", destination: "/blog/nepal-ai-tourism-2026.png", statusCode: 301 },
      { source: "/img/nepal-wellness-tourism-2027.png", destination: "/blog/nepal-wellness-tourism-2027.png", statusCode: 301 },
      { source: "/img/pokhara-dubai-direct-flight.png", destination: "/blog/pokhara-dubai-direct-flight.png", statusCode: 301 },
      { source: "/img/nepal-hydropower-digital-grid.png", destination: "/blog/nepal-hydropower-digital-grid.png", statusCode: 301 },
      { source: "/img/ai-future.png", destination: "/blog/ai-future.png", statusCode: 301 },
      { source: "/img/content-provenance.svg", destination: "/blog/content-provenance.svg", statusCode: 301 },
      { source: "/img/content-provenance.png", destination: "/blog/content-provenance.png", statusCode: 301 },
      { source: "/img/santosh-poudel-close-up.jpg", destination: "/blog/santosh-poudel-close-up.jpg", statusCode: 301 },
      { source: "/blog/who-is-santosh-poudel", destination: "/about", statusCode: 301 },
      { source: "/blog/what-does-santosh-poudel-do", destination: "/about", statusCode: 301 },
      { source: "/blog/santosh-poudel-and-verifiai", destination: "/about", statusCode: 301 },
      { source: "/blog/web-development-work-of-santosh-poudel", destination: "/about", statusCode: 301 },
      { source: "/blog/why-work-with-santosh-poudel-web-development", destination: "/about", statusCode: 301 },
      { source: "/me", destination: "/about", statusCode: 301 },
      { source: "/santosh-poudel", destination: "/about", statusCode: 301 },
      { source: "/santoshpoudel", destination: "/about", statusCode: 301 },
      { source: "/santosh-paudel", destination: "/about", statusCode: 301 },
      { source: "/santoshpaudel", destination: "/about", statusCode: 301 },
      { source: "/santosh-poudle", destination: "/about", statusCode: 301 },
      { source: "/santosh-poudel-nepal", destination: "/about", statusCode: 301 },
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
          { key: "X-Robots-Tag", value: "index, follow, max-image-preview:large" },
        ],
      },
      {
        source: "/blog/:path*.(jpg|jpeg|png|webp|avif|svg)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
          { key: "X-Robots-Tag", value: "index, follow, max-image-preview:large" },
        ],
      },
      {
        source: "/",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
          { key: "Link", value: '<https://santosh2.com.np/llms.txt>; rel="describedby"; type="text/markdown"' },
        ],
      },
      {
        source: "/(about|projects|projects/.*|blog|blog/.*|privacy-policy)",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
          { key: "Link", value: '<https://santosh2.com.np/llms.txt>; rel="describedby"; type="text/markdown"' },
        ],
      },
      {
        source: "/blog/santosh-poudel.jpg",
        headers: [{ key: "Link", value: '<https://santosh2.com.np/img/santosh-poudel.jpg>; rel="canonical"' }],
      },
      {
        source: "/blog/santosh-poudel-natural-light.jpg",
        headers: [{ key: "Link", value: '<https://santosh2.com.np/img/santosh-poudel-natural-light.jpg>; rel="canonical"' }],
      },
      {
        source: "/blog/santosh-poudel-ai-developer-verifiai-founder.jpg",
        headers: [{ key: "Link", value: '<https://santosh2.com.np/img/santosh-poudel-ai-developer-verifiai-founder.jpg>; rel="canonical"' }],
      },
      {
        source: "/blog/santosh-poudel-close-up.png",
        headers: [{ key: "Link", value: '<https://santosh2.com.np/img/santosh-poudel-close-up.png>; rel="canonical"' }],
      },
      {
        source: "/blog/dexbotx-discord-automation.png",
        headers: [{ key: "Link", value: '<https://santosh2.com.np/img/dexbotx-discord-automation.png>; rel="canonical"' }],
      },
      {
        source: "/(dashboard|offline|api|api/.*)",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};
export default nextConfig;
