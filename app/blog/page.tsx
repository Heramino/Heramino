// Payload is NOT imported statically. `payload.config.ts` throws at module scope when
// PAYLOAD_SECRET is unset, which crashed this route before its try/catch could run. Loaded
// with `await import()` inside the guard below instead; production behaviour is unchanged.
import { IS_DESIGN_PREVIEW, noteDesignPreview } from "@/lib/preview/designPreview";
import type { BlogPost } from "@/lib/types/blog";
import { DEFAULT_RESEARCH_BLOGS } from "@/lib/defaultBlogs";
import { DEFAULT_FAQS } from "@/lib/defaultFaqs";
import BlogListingClient from "@/components/blog/BlogListingClient";
import { siteUrl } from "@/lib/siteUrl";

const TITLE = "Research & Scientific Insights | Heramino";
const DESCRIPTION =
  "In-depth peer-reviewed articles on peptide synthesis, analytical testing, and cellular mechanisms from the Heramino research team.";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteUrl}/blog` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/blog`,
    siteName: "Heramino",
    type: "website",
    images: [{ url: `${siteUrl}/assets/blog_hero_wide.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteUrl}/assets/blog_hero_wide.png`],
  },
};

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  let posts: BlogPost[] = [];

  // Development with no PAYLOAD_SECRET: skip the Payload import entirely. `posts` stays empty
  // and falls through to DEFAULT_RESEARCH_BLOGS below, which this page already supports.
  if (IS_DESIGN_PREVIEW) {
    noteDesignPreview("app/blog/page.tsx");
  } else {
  try {
    const { getPayload } = await import("payload");
    const { default: config } = await import("@payload-config");
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "blog-posts",
      where: { status: { equals: "published" } },
      sort: "-publishedAt",
      limit: 50,
      depth: 1,
    });
    posts = (result.docs ?? []) as unknown as BlogPost[];
  } catch (err) {
    console.error("Failed to load blog posts from database:", err);
    posts = [];
  }
  }

  if (!posts || posts.length === 0) {
    posts = DEFAULT_RESEARCH_BLOGS;
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
    ],
  };

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/blog#collection`,
    name: TITLE,
    description: DESCRIPTION,
    url: `${siteUrl}/blog`,
    publisher: {
      "@type": "Organization",
      name: "Heramino",
      url: `${siteUrl}/`,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/blog#faq`,
    mainEntity: DEFAULT_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <BlogListingClient initialPosts={posts} />
    </main>
  );
}