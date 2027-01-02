import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "./data";
import "./style.css";

const manrope = localFont({
  src: "./fonts/manrope.woff2",
  weight: "200 800",
  display: "swap",
  variable: "--font-manrope",
});

const title = `${profile.name} — ${profile.role}`;
const description =
  "Software engineer in Tripoli, Lebanon building web and mobile applications, APIs and Microsoft Power Platform solutions.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: title, template: `%s — ${profile.name}` },
  description,
  alternates: { canonical: "/" },
  // Test deployments share the production content, so keep them out of search.
  robots:
    process.env.VERCEL_ENV === "preview"
      ? { index: false, follow: false }
      : undefined,
  icons: { icon: "/assets/favicon.svg" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description,
    images: [
      { url: "/assets/og-cover.jpg", width: 1200, height: 630, alt: title },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#09090b" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
