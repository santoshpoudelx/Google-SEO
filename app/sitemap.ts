import type { MetadataRoute } from "next";
import {
  BLOG_CONTENT_LAST_MODIFIED,
  featuredProjects,
  gallery,
  posts,
  profileGallery,
  PRIVACY_POLICY_LAST_MODIFIED,
  SITE,
  SEO_CONTENT_LAST_MODIFIED,
} from "@/lib/data";

function uniqueImages(urls: string[]): string[] {
  return Array.from(new Set(urls));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const featuredPosts = [...posts]
    .sort((first, second) => second.date.localeCompare(first.date))
    .slice(0, 3);

  return [
    {
      url: SITE,
      lastModified: SEO_CONTENT_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1.0,
      images: uniqueImages([
        `${SITE}/img/santosh-poudel-web-developer-nepal.jpg`,
        `${SITE}/img/santosh-poudel-og-image.jpg`,
        `${SITE}/img/santosh-poudel-og.jpg`,
        ...gallery.map((image) => `${SITE}${image.src}`),
      ]),
    },
    {
      url: `${SITE}/about`,
      lastModified: SEO_CONTENT_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.95,
      images: uniqueImages([
        `${SITE}/img/santosh-poudel-web-developer-nepal.jpg`,
        ...profileGallery.map((image) => `${SITE}${image.src}`),
        ...featuredProjects.map((project) => `${SITE}${project.image}`),
        ...featuredPosts.map((post) => `${SITE}${post.image}`),
      ]),
    },
    {
      url: `${SITE}/projects`,
      lastModified: SEO_CONTENT_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 0.9,
      images: uniqueImages(featuredProjects.map((project) => `${SITE}${project.image}`)),
    },
    ...featuredProjects.map((project) => ({
      url: `${SITE}/projects/${project.slug}`,
      lastModified: project.modified,
      changeFrequency: "monthly" as const,
      priority: 0.9,
      images: uniqueImages([`${SITE}${project.image}`]),
    })),
    {
      url: `${SITE}/blog`,
      ...(BLOG_CONTENT_LAST_MODIFIED ? { lastModified: BLOG_CONTENT_LAST_MODIFIED } : {}),
      changeFrequency: "weekly",
      priority: 0.85,
      images: uniqueImages(posts.map((post) => `${SITE}${post.image}`)),
    },
    ...posts.map((post) => ({
      url: `${SITE}/blog/${post.slug}`,
      ...(post.modified ? { lastModified: post.modified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: uniqueImages([`${SITE}${post.image}`]),
    })),
    {
      url: `${SITE}/privacy-policy`,
      lastModified: PRIVACY_POLICY_LAST_MODIFIED.date,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
