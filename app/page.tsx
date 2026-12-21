import type { Metadata } from "next";
import Hero from "@/components/Hero";
import BigText from "@/components/BigText";
import Gallery from "@/components/Gallery";
import ProjectRow from "@/components/ProjectRow";
import Reveal from "@/components/Reveal";
import Scramble from "@/components/Scramble";
import { BIG, LAB, SITE, LINKS, S, CONTACT_EMAIL, LINK, SEO_KEYWORDS, faq, posts, projects, social, websiteLd, personLd, verifiaiOrganizationLd, verifiaiAppLd, dexbotxAppLd, SEO_CONTENT_LAST_MODIFIED } from "@/lib/data";
import { buildGraphJsonLd, serializeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Santosh Poudel | Full Stack & AI Developer from Nepal" },
  description: "Santosh Poudel, full-stack & AI developer from Nepal, builds SaaS products and DexBotX (a Discord bot), learns blockchain and shares work on GitHub and YouTube.",
  keywords: SEO_KEYWORDS,
  alternates: {
    canonical: SITE,
    languages: {
      en: SITE,
      "en-NP": SITE,
      "x-default": SITE,
    },
    types: { "application/rss+xml": `${SITE}/rss.xml` },
  },
  openGraph: {
    type: "profile",
    siteName: "Santosh Poudel",
    locale: "en_US",
    firstName: "Santosh",
    lastName: "Poudel",
    url: SITE,
    title: "Santosh Poudel | Full Stack & AI Developer from Nepal",
    description: "Santosh Poudel, full-stack & AI developer from Nepal, builds SaaS products and DexBotX (a Discord bot), learns blockchain and shares work on GitHub and YouTube.",
    images: [{ url: "/img/santosh-poudel-og-image.jpg", type: "image/jpeg", width: 1200, height: 630, alt: "Santosh Poudel, full-stack, AI, and on-chain developer from Nepal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Santosh Poudel | Full Stack & AI Developer from Nepal",
    description: "Santosh Poudel, full-stack & AI developer from Nepal, builds SaaS products and DexBotX (a Discord bot), learns blockchain and shares work on GitHub and YouTube.",
    images: ["/img/santosh-poudel-og-image.jpg"],
  },
};

export default function Home() {
  const profileLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE}/#profile`,
    url: SITE,
    name: "Santosh Poudel",
    mainEntity: { "@id": `${SITE}/#person` },
    primaryImageOfPage: `${SITE}/img/santosh-poudel-web-developer-nepal.jpg`,
    dateModified: SEO_CONTENT_LAST_MODIFIED,
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE}/#faq`,
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.href ? `${item.a} ${item.linkText}` : item.a },
    })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${SITE}/#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Santosh Poudel", item: SITE },
    ],
  };
  const homeGraphLd = buildGraphJsonLd([
    websiteLd,
    personLd,
    verifiaiOrganizationLd,
    verifiaiAppLd,
    dexbotxAppLd,
    profileLd,
    breadcrumbLd,
    faqLd,
  ]);
  return (
    <main id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeGraphLd) }} />
      <Hero />

      <section id="about" className={S}>
        <a href="/about" className="no-underline text-inherit">
          <Scramble as="h2" className={LAB}>About Santosh Poudel</Scramble>
        </a>
        <BigText text="Santosh Poudel is a full-stack web and AI developer from Nepal and a computer engineering diploma holder. He builds SaaS products, AI tools, and Discord applications such as DexBotX, and founded VerifiAI, a project exploring digital content authenticity. He shares his work and learning through projects, articles, GitHub, and YouTube." />
        <p className="mt-5 max-w-[68ch] text-mute">
          He is learning blockchain development with Ethereum, Sui, and Solana. Find his projects and code on <a className={LINK} href={LINKS.github} target="_blank" rel="me noopener noreferrer">GitHub</a>, watch his work on <a className={LINK} href={LINKS.youtube} target="_blank" rel="me noopener noreferrer">YouTube</a>, or use the social links and contact details below.
        </p>
        <p className="mt-5"><a className={LINK} href="/about">Read my personal profile</a></p>
        <Scramble as="h2" className={`${LAB} mt-[60px]`}>Frequently asked questions</Scramble>
        <Reveal as="div" className="mt-5 grid grid-cols-1 gap-[clamp(24px,5vw,80px)] md:grid-cols-2">
          {faq.map((f) => (
            <div key={f.q} className="rv-c">
              <dl>
                <dt className="mb-3.5 text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold leading-[1.05] text-ink">{f.q}</dt>
                <dd className="text-mute">
                  {f.a} {f.href && <a className={LINK} href={f.href}>{f.linkText}</a>}
                </dd>
              </dl>
            </div>
          ))}
        </Reveal>
      </section>

      <Reveal id="verifiai" className={S}>
        <Scramble as="h2" className={LAB}>VerifiAI and content authenticity</Scramble>
        <p className={`${BIG} rv-c max-w-[26ch]`}>Making it easier to tell human work from AI-made content.</p>
        <div className="mt-[34px] max-w-[62ch] text-mute [&>p+p]:mt-3.5">
          <p className="rv-c">I founded VerifiAI to explore ways of checking digital content as AI-generated media becomes more common. I am developing the project with a focus on making these checks practical and clear about their limits.</p>
          <p className="rv-c">Visit <a className={LINK} href={LINKS.verifiai} target="_blank" rel="me noopener noreferrer">VerifiAI</a>, the separate product site, or explore <a className={LINK} href="/about">my profile and projects</a>.</p>
        </div>
      </Reveal>

      <Reveal id="gallery" className={S}>
        <Scramble as="h2" className={LAB}>Gallery</Scramble>
        <Gallery />
      </Reveal>

      <Reveal id="work" className={S}>
        <Scramble as="h2" className={LAB}>Projects</Scramble>
        {projects.map((p) => <ProjectRow key={p.title} {...p} />)}
      </Reveal>

      <Reveal id="blog" className={S}>
        <Scramble as="h2" className={LAB}>Blog</Scramble>
        {posts.map((p) => (
          <details key={p.slug} className="group rv-c relative block border-b border-line py-[30px]">
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-5 after:justify-self-end after:text-[1.8rem] after:transition-transform after:content-['+'] group-open:after:rotate-45 group-open:after:text-hot max-md:after:col-start-2 max-md:after:row-span-2 max-md:after:row-start-1 md:grid-cols-[90px_1fr_40px] [&::-webkit-details-marker]:hidden">
              <time className="col-start-1 text-mute md:col-auto" dateTime={p.date}>{p.label}</time>
              <h3 className="col-start-1 text-[clamp(1.5rem,3.4vw,2.8rem)] md:col-auto">{p.title}</h3>
            </summary>
            <div className="mt-[18px] max-w-[60ch] text-mute md:ml-[110px] [&>p+p]:mt-2.5">
              {p.body.map((t, i) => <p key={i}>{t}</p>)}
              <a href={`/blog/${p.slug}`} className="mt-4 inline-block text-hot underline underline-offset-4">Read the full article</a>
            </div>
          </details>
        ))}
      </Reveal>

      <Reveal id="find" className={`${S} pb-[60px]!`}>
        <Scramble as="h2" className={LAB}>Contact</Scramble>
        <p className="max-w-[55ch] text-mute">For questions about my projects or potential collaborations, email me or connect through one of my public profiles.</p>
        <a className={`${LINK} mt-5 inline-block`} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          {social.map((item) => (
            <li key={item.label}>
              <a className={LINK} href={item.href} target="_blank" rel="me noopener noreferrer">{item.label}</a>
            </li>
          ))}
        </ul>
      </Reveal>

    </main>
  );
}
