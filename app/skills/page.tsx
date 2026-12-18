import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/content";
import SkillsClient from "./_components/SkillsClient";
import { V2Footer } from "@/app/_components/V2Footer";

export const metadata: Metadata = buildPageMetadata({
  title: "Skills & Certifications",
  description:
    "A directory of technical capabilities, frameworks, cloud platforms, and verified credentials accumulated across engineering projects, academic studies, and production environments.",
  path: "/skills",
});

export default function SkillsPage() {
  return (
    <>
      <SkillsClient />
      <V2Footer />
    </>
  );
}
