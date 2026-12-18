import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/content";
import { V2Footer } from "@/app/_components/V2Footer";
import ProjectsClient from "./_components/ProjectsClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Explore full-stack web applications, mobile platforms, cloud-native systems, and AI engineering projects built by Miguel Justin Bunda.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <ProjectsClient />
      <V2Footer />
    </>
  );
}
