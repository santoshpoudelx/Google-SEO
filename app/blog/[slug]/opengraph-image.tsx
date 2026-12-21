import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { posts } from "@/lib/data";
import { buildBlogSeoTitle, fitMetaDescription } from "@/lib/seo";

/* eslint-disable @next/next/no-img-element -- ImageResponse renders embedded local images through native img tags. */
export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const imageContentTypes: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

export default async function BlogOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();

  const imagePath = join(process.cwd(), "public", post.image.slice(1));
  const imageType = imageContentTypes[extname(imagePath).toLowerCase()];
  if (!imageType) throw new Error(`Unsupported blog Open Graph image type: ${extname(imagePath)}`);

  const imageBase64 = await readFile(imagePath, "base64");
  const imageSrc = `data:${imageType};base64,${imageBase64}`;
  const title = buildBlogSeoTitle(post);
  const description = fitMetaDescription(post.body[0]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          gap: 40,
          padding: 50,
          background: "linear-gradient(135deg, #08090d 0%, #101a2a 100%)",
          color: "#f6f7fb",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", width: 660, height: "100%", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#9fe7ff" }}>
            Blog · Santosh Poudel
          </div>
          <div style={{ marginTop: 22, fontSize: 46, fontWeight: 800, lineHeight: 1.05 }}>
            {title}
          </div>
          <div style={{ marginTop: 22, fontSize: 22, lineHeight: 1.3, color: "#dfe8ff" }}>
            {description}
          </div>
          <div style={{ marginTop: 24, fontSize: 18, color: "#9caac2" }}>santosh2.com.np</div>
        </div>
        <div
          style={{
            display: "flex",
            width: 400,
            height: 530,
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,.18)",
            borderRadius: 20,
            background: "#0b0f19",
          }}
        >
          <img
            src={imageSrc}
            alt={post.imageAlt}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
