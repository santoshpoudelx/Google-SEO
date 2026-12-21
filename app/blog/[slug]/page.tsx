import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import InfiniteBlogReader from "@/components/InfiniteBlogReader";
import { SITE, personLd, posts } from "@/lib/data";
import { buildBlogSeoTitle, buildGraphJsonLd, fitMetaDescription, serializeJsonLd } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  const title = buildBlogSeoTitle(post);
  const description = fitMetaDescription(post.body[0]);
  const imageUrl = `/blog/${post.slug}/opengraph-image`;
  const imageAlt = `Social preview for ${post.title}`;
  return {
    title: { absolute: title },
    description,
    keywords: post.topics,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      siteName: "Santosh Poudel",
      locale: "en_US",
      title,
      description,
      publishedTime: post.date,
      ...(post.modified ? { modifiedTime: post.modified } : {}),
      authors: ["Santosh Poudel"],
      url: `${SITE}/blog/${post.slug}`,
      images: [{ url: imageUrl, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: imageUrl, alt: imageAlt }],
    },
  };
}

export default async function Post({ params }: Params) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const ld = {
    "@context": "https://schema.org", "@type": "BlogPosting",
    "@id": `${SITE}/blog/${post.slug}#article`,
    headline: post.title,
    description: fitMetaDescription(post.body[0]),
    datePublished: post.date,
    dateModified: post.modified ?? post.date,
    author: {
      "@id": `${SITE}/#person`,
    },
    publisher: {
      "@id": `${SITE}/#person`,
    },
    mainEntityOfPage: `${SITE}/blog/${post.slug}`,
    image: [`${SITE}${post.image}`],
    inLanguage: "en",
  };

  return (
    <PageShell wide title={post.title} crumbs={[{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${post.slug}` }]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildGraphJsonLd([personLd, ld])) }} />
      <InfiniteBlogReader posts={posts} initialSlug={post.slug} />
    </PageShell>
  );
}
