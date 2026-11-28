import V2ExperiencePage from "@/app/v2/experience/page";
import { V2Footer } from "@/app/v2/_components/V2Footer";

export const metadata = {
  title: "Career Experience | Snapshot Portfolio",
  description:
    "Career progression, software engineering internship, cloud infrastructure work, and academic milestones of Miguel Justin Bunda.",
};

export default function ExperiencePage() {
  return (
    <>
      <V2ExperiencePage />
      <V2Footer />
    </>
  );
}
