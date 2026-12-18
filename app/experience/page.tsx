import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/content";
import ExperienceClient from "./_components/ExperienceClient";
import { V2Footer } from "@/app/_components/V2Footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Career Experience",
  description:
    "Career progression, software engineering internship, cloud infrastructure work, and academic milestones of Miguel Justin Bunda.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <ExperienceClient />
      <V2Footer />
    </>
  );
}
