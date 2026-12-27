"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo } from "react";
import type { BlogPost } from "@/lib/data";
import { LINK } from "@/lib/data";
import { recordSessionRead } from "@/lib/reading-session";

export default function InfiniteBlogReader({
  posts,
  initialSlug,
}: {
  posts: BlogPost[];
  initialSlug: string;
}) {
  const { post, nextPosts } = useMemo(() => {
    const startIndex = posts.findIndex((item) => item.slug === initialSlug);
    if (startIndex < 0) return { post: undefined, nextPosts: [] as BlogPost[] };
    const ordered = [...posts.slice(startIndex + 1), ...posts.slice(0, startIndex)];
    return {
      post: posts[startIndex],
      nextPosts: ordered.slice(0, 3),
    };
  }, [initialSlug, posts]);

  useEffect(() => {
    if (!post) return;
    recordSessionRead(post.slug, posts.map((item) => item.slug));
  }, [post, posts]);

  if (!post) return null;

  const isDexBotx = post.slug === "building-dexbotx-discord-bot";
  const isPortraitImage = post.image.startsWith("/img/santosh-");

  return (
    <div className="mt-6">
      <article id={`article-${post.slug}`} aria-label={post.title} data-post-slug={post.slug}>
        <p className="text-[.9rem]">
          By <Link href="/about">Santosh Poudel</Link> &middot; Published{" "}
          <time dateTime={post.date}>
            {post.label} {post.date.slice(0, 4)}
          </time>
          {post.modified && (
            <>
              {" "}
              &middot; Updated <time dateTime={post.modified}>{post.modified}</time>
            </>
          )}
        </p>
        <figure className="my-5">
          <Image
            src={post.image}
            overrideSrc={post.image}
            alt={post.imageAlt}
            title={post.title}
            width={isDexBotx ? 1885 : 1200}
            height={isDexBotx ? 1078 : 900}
            priority
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 768px"
            className={`mx-auto w-full max-w-3xl rounded-lg ${isDexBotx ? "aspect-[1885/1078] bg-[#1c1c1c] object-contain" : "aspect-[4/3] object-cover"} ${isPortraitImage ? "object-top" : ""}`}
          />
          <figcaption className="sr-only">{post.imageAlt}</figcaption>
        </figure>
        <div className="grid gap-5">
          {post.body.map((paragraph, paragraphIndex) => (
            <p key={`intro-${paragraphIndex}`}>{paragraph}</p>
          ))}
          {post.sections?.map((section) => (
            <section key={section.heading} className="grid gap-4">
              <h2 className="mt-5 text-[clamp(1.4rem,2.8vw,2rem)] text-ink">{section.heading}</h2>
              {section.paragraphs.map((paragraph, paragraphIndex) => (
                <p key={`${section.heading}-${paragraphIndex}`}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
        {post.references && (
          <section aria-label="References and further reading" className="mt-6 border-t border-line pt-5">
            <h2 className="text-[1.2rem] text-ink">References and further reading</h2>
            <ul className="mt-3 grid list-disc gap-2 pl-5">
              {post.references.map((reference) => (
                <li key={reference.url}>
                  <a className={LINK} href={reference.url} target="_blank" rel="noopener noreferrer">
                    {reference.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}
        {post.related && (
          <section aria-label="Related articles" className="mt-6 border-t border-line pt-5">
            <h2 className="text-[1.2rem] text-ink">Related articles</h2>
            <ul className="mt-3 grid list-disc gap-2 pl-5">
              {post.related.map((related) => (
                <li key={related.url}>
                  {related.url.startsWith("https://") ? (
                    <a className={LINK} href={related.url} target="_blank" rel="noopener noreferrer">
                      {related.label}
                    </a>
                  ) : (
                    <Link className={LINK} href={related.url}>
                      {related.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
        <aside aria-label="About the author" className="mt-6 border-t border-line pt-5 text-[.95rem]">
          <p>
            Written by <Link className={LINK} href="/about">Santosh Poudel</Link>, a full-stack and AI developer from Nepal building SaaS tools,{" "}
            <Link className={LINK} href="/projects/verifai">VerifiAI</Link>, and the{" "}
            <Link className={LINK} href="/projects/dexbotx">DexBotX Discord bot</Link>. Explore the{" "}
            <Link className={LINK} href="/">portfolio homepage</Link> or browse all{" "}
            <Link className={LINK} href="/projects">projects</Link>.
          </p>
        </aside>
      </article>

      {nextPosts.length > 0 && (
        <nav aria-label="Continue reading" className="mt-12 border-t border-line pt-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <h2 className="!mt-0 text-[1.4rem] text-ink">Continue reading</h2>
            <Link className={LINK} href="/blog">
              Browse all posts
            </Link>
          </div>
          <ul className="grid gap-5 md:grid-cols-3">
            {nextPosts.map((nextPost) => (
              <li key={nextPost.slug} className="flex flex-col justify-between rounded-lg border border-line p-4">
                <div>
                  <time dateTime={nextPost.date} className="text-[.85rem]">
                    {nextPost.label} {nextPost.date.slice(0, 4)}
                  </time>
                  <h3 className="mt-1.5 text-[1.1rem] leading-snug text-ink">
                    <Link href={`/blog/${nextPost.slug}`} className="no-underline hover:text-hot">
                      {nextPost.title}
                    </Link>
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[.9rem]">{nextPost.body[0]}</p>
                </div>
                <Link href={`/blog/${nextPost.slug}`} className={`${LINK} mt-4 inline-block text-[.9rem]`}>
                  Read article
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
