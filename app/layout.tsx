import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "30DayFrames — Take better photos in 30 days",
    template: "%s · 30DayFrames",
  },
  description:
    "A daily photography habit, built for your phone. One tiny lesson a day across selfies, portraits, nature, lighting, and camera basics — designed for total beginners.",
  keywords: [
    "phone photography",
    "iPhone photography",
    "Android photography",
    "learn photography",
    "30 day challenge",
    "photography habit",
    "beginner photography",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "30DayFrames — Take better photos in 30 days",
    description:
      "One tiny photo lesson a day. Built for your phone. No jargon, no fancy gear.",
    siteName: "30DayFrames",
  },
  twitter: {
    card: "summary_large_image",
    title: "30DayFrames — Take better photos in 30 days",
    description:
      "One tiny photo lesson a day. Built for your phone. No jargon, no fancy gear.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
