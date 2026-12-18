import type { Metadata } from "next";
import { getSiteConfig } from "./index";

export const SITE_URL = "https://migueljustin.vercel.app";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  absoluteTitle?: boolean;
}

/**
 * Builds consistent Next.js Metadata (title, description, canonical, OpenGraph, Twitter)
 * backed by content/site-config.json.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  absoluteTitle = false,
}: BuildPageMetadataInput): Metadata {
  const siteConfig = getSiteConfig();
  const ogImage = image || siteConfig.profile.avatar;
  const siteName = `${siteConfig.profile.name} | Portfolio`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
