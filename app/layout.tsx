import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { SITE_URL, getSiteConfig } from "@/lib/content";
import "./globals.css";

const siteConfig = getSiteConfig();

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-v2-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-v2-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.profile.name} — ${siteConfig.profile.role}`,
    template: `%s | ${siteConfig.profile.name}`,
  },
  description: siteConfig.profile.tagline,
  authors: [{ name: siteConfig.profile.name, url: SITE_URL }],
  creator: siteConfig.profile.name,
  keywords: [
    "Miguel Justin Bunda",
    "Software Engineer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "AWS",
    "Cloud Architecture",
    "Portfolio",
  ],
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/images/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/images/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/images/favicons/apple-touch-icon.png",
  },
  manifest: "/images/favicons/site.webmanifest",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.profile.name} — ${siteConfig.profile.role}`,
    description: siteConfig.profile.tagline,
    url: SITE_URL,
    siteName: `${siteConfig.profile.name} | Portfolio`,
    images: [
      {
        url: siteConfig.profile.avatar,
        width: 1200,
        height: 630,
        alt: `${siteConfig.profile.name} portfolio preview`,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.profile.name} — ${siteConfig.profile.role}`,
    description: siteConfig.profile.tagline,
    images: [siteConfig.profile.avatar],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${jakartaSans.variable} ${jetbrainsMono.variable}
        h-full antialiased dark
      `}
    >
      {/* Scrollbar styling for v2: neutral dark bg and neutral lightish thumb */}
      <head>
        <style>{`
        * {
          scrollbar-width: thin;
          scrollbar-color: #737373 #0a0a0a;
        }
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #0a0a0a;
        }
        ::-webkit-scrollbar-thumb {
          background: #525252;
          border-radius: 9999px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #737373;
        }
      `}</style>
      </head>
      <body
        className="min-h-full flex flex-col bg-neutral-950 text-slate-100 selection:bg-rose-800/30 selection:text-rose-200 overflow-x-hidden"
        style={{
          fontFamily:
            "var(--font-v2-sans), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-rose-700 focus:text-white focus:rounded-md focus:shadow-lg focus:outline-none font-mono text-xs"
        >
          Skip to main content
        </a>
        <div id="main-content" className="flex-1 flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
