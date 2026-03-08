import { getPostBySlug, getAllSlugs } from "@/lib/content";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import AffiliateCTA from "@/components/AffiliateCTA";

const mdxComponents = {
  AffiliateCTA,
  AffiliateDisclosure,
};

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: ["Brandon Sandoval"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const publishDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="max-w-2xl mx-auto px-6 py-16">
      {/* Breadcrumb */}
      <div className="text-xs font-medium text-blue-600 uppercase tracking-widest mb-6">
        <a href="/" className="no-underline hover:underline">
          FoundersStack
        </a>
        {" / "}
        {post.program}
      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-4">
        {post.title}
      </h1>

      {/* Meta */}
      <div className="flex items-center gap-4 text-sm text-gray-500 mb-10 border-b border-gray-100 pb-6">
        <span>Brandon Sandoval</span>
        <span>·</span>
        <time dateTime={post.date}>{publishDate}</time>
      </div>

      {/* Content */}
      <div className="prose-content">
        <MDXRemote source={post.content} components={mdxComponents} />
      </div>

      {/* Disclosure */}
      <AffiliateDisclosure />

      {/* Back */}
      <div className="mt-12 pt-8 border-t border-gray-100">
        <a href="/" className="text-sm text-gray-500 hover:text-gray-900 no-underline">
          ← All reviews
        </a>
      </div>
    </article>
  );
}
