import { getAllPosts } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FoundersStack — Tools I Actually Use to Run My Business",
  description:
    "Honest reviews, comparisons, and guides for solopreneurs. I run 3 projects without employees. Here's the software I use.",
};

export default function HomePage() {
  const posts = getAllPosts().sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
          Tools I actually use to run my business
        </h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          I run multiple projects — no full-time employees, no office. Just me, AI agents, and the right software.
          Here&apos;s what I&apos;ve found that actually works.
        </p>
        <p className="text-sm text-gray-400 mt-4 italic">
          Written by Brandon Sandoval — founder of{" "}
          <a href="https://operaxon.com" className="no-underline hover:underline">
            Operaxon
          </a>
          . Affiliate links disclosed on every page.
        </p>
      </div>

      {/* Posts */}
      <div className="space-y-10">
        {posts.map((post) => (
          <article key={post.slug} className="border-b border-gray-100 pb-10">
            <div className="text-xs font-medium text-blue-600 uppercase tracking-widest mb-2">
              {post.program}
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2 mt-0">
              <a
                href={`/${post.slug}`}
                className="no-underline hover:text-blue-600 transition-colors"
              >
                {post.title}
              </a>
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">
              {post.description}
            </p>
            <a
              href={`/${post.slug}`}
              className="text-sm font-medium text-blue-600 hover:text-blue-700 no-underline"
            >
              Read →
            </a>
          </article>
        ))}
      </div>

      {posts.length === 0 && (
        <p className="text-gray-500 text-center py-16">
          First reviews coming soon.
        </p>
      )}
    </div>
  );
}
