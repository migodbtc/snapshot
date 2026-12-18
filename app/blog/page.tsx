import type { Metadata } from "next";
import { buildPageMetadata, getBlogPostById } from "@/lib/content";
import { V2Footer } from "@/app/_components/V2Footer";
import BlogClient from "./_components/BlogClient";

interface BlogPageProps {
  searchParams: Promise<{ post?: string }>;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const { post: postParam } = await searchParams;

  if (postParam) {
    const post = getBlogPostById(postParam);
    if (post && !post.isIntro) {
      const cleanExcerpt = post.excerpt
        .replace(/[#>*_`~\[\]()-]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 155);

      return buildPageMetadata({
        title: `${post.title} — Blog`,
        description: cleanExcerpt,
        path: `/blog?post=${post.id}`,
        image: post.coverImage,
        type: "article",
      });
    }
  }

  return buildPageMetadata({
    title: "Blog",
    description:
      "Technical reflections, software engineering notes, and industry perspectives written by Miguel Justin Bunda.",
    path: "/blog",
  });
}

export default function BlogPage() {
  return (
    <>
      <BlogClient />
      <V2Footer />
    </>
  );
}
