import "./style.css";
export const metadata = {
  metadataBase: new URL("https://saadbrayhi.me"),
  title: "Saad Al Brayhi — Software Engineer",
  description:
    "Software engineer in Tripoli, Lebanon building web and mobile applications, APIs and Microsoft Power Platform solutions.",
  alternates: { canonical: "/" },
  icons: { icon: "/assets/favicon.svg" },
  openGraph: { images: ["/assets/og-cover.jpg"] },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
