import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on Viraj Jain's portfolio.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-background text-foreground">
      <div className="max-w-lg text-center">
        <p className="text-primary font-mono text-sm uppercase tracking-widest mb-3">
          404 • Not Found
        </p>
        <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4">
          Page not found
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Explore the portfolio home or browse featured projects instead.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity"
          >
            <Home size={18} />
            Go Home
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/5 hover:border-primary/50 transition-colors font-medium"
          >
            <ArrowLeft size={18} />
            View Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
