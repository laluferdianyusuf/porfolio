import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/layout/Providers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://laluferdian.dev"),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Lalu Ferdian Yusuf | Software Engineer & Full Stack Developer",
    template: "%s | Lalu Ferdian Yusuf",
  },
  description:
    "Software Developer with 3+ years of experience building scalable web and mobile applications. Expert in React, Next.js, React Native, Node.js, and TypeScript.",
  keywords: [
    "Lalu Ferdian Yusuf",
    "Software Engineer",
    "Full Stack Developer",
    "React Native Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Portfolio",
    "Web Developer",
    "Mobile Developer",
    "Indonesia",
  ],
  authors: [{ name: "Lalu Ferdian Yusuf", url: "https://github.com/laluferdianyusuf" }],
  creator: "Lalu Ferdian Yusuf",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://laluferdian.dev",
    title: "Lalu Ferdian Yusuf | Software Engineer & Full Stack Developer",
    description:
      "Building scalable web and mobile applications with modern technologies. 3+ years of experience in React, Next.js, React Native, and Node.js.",
    siteName: "Lalu Ferdian Yusuf Portfolio",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Lalu Ferdian Yusuf - Software Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lalu Ferdian Yusuf | Software Engineer & Full Stack Developer",
    description:
      "Building scalable web and mobile applications with modern technologies.",
    creator: "@laluferdian",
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
