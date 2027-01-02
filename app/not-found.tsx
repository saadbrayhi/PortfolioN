import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="missing">
      <small className="role">Error 404</small>
      <h1>Page not found</h1>
      <p>This page doesn’t exist or has moved.</p>
      <Link className="primary" href="/">
        Go to the homepage <ArrowUpRight aria-hidden="true" />
      </Link>
    </main>
  );
}
