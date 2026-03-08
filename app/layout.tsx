import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "FoundersStack — Tools I Actually Use to Run My Business",
    template: "%s | FoundersStack",
  },
  description:
    "Honest reviews and comparisons of business software for solopreneurs and founders. Written by Brandon Sandoval — I run multiple projects with a team of AI agents, not employees.",
  keywords: ["solopreneur tools", "founder software", "crm for solopreneurs", "best business tools 2026"],
  authors: [{ name: "Brandon Sandoval", url: "https://operaxon.com" }],
  creator: "Brandon Sandoval",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://foundersstack.io",
    siteName: "FoundersStack",
    images: [
      {
        url: "/og-default.png",
        width: 1200,
        height: 630,
        alt: "FoundersStack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@BrandonSandoval",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="border-b border-gray-100 py-4 px-6">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <a href="/" className="font-bold text-gray-900 no-underline text-lg tracking-tight">
              FoundersStack
            </a>
            <nav className="flex gap-6 text-sm text-gray-600">
              <a href="/" className="hover:text-gray-900 no-underline">Reviews</a>
              <a href="https://operaxon.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-900 no-underline">
                About
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-gray-100 mt-24 py-10 px-6 text-center text-sm text-gray-500">
          <p className="mb-2">
            Built by{" "}
            <a href="https://operaxon.com" className="no-underline hover:underline">
              Brandon Sandoval
            </a>{" "}
            — founder, builder, father.
          </p>
          <p className="disclosure max-w-2xl mx-auto">
            Some links on this site are affiliate links. If you buy through them, I earn a small commission at no extra cost to you. I only recommend tools I&apos;d actually use — or have used.
          </p>
        </footer>
      </body>
    </html>
  );
}
