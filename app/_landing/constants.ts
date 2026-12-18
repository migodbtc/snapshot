import { SORTED_BLOG_POSTS } from "@/app/blog/content";
import {
  getIcon,
  getProjects,
  getSiteConfig,
  getSkillSections,
  getTestimonies,
  type IconComponent,
  type TestimonyItem,
} from "@/lib/content";

export type { TestimonyItem };

const siteConfig = getSiteConfig();

// Divider phrases for the About section (from centralized content/site-config.json)
export const aboutDividerPhrases: string[] = siteConfig.aboutDividerPhrases;

// 3 FYI cards for About Me (styled like hero cards)
export interface AboutFyiCardData {
  label: string;
  title: string;
  icon: IconComponent;
}

export const aboutFyiCards: AboutFyiCardData[] = siteConfig.aboutFyiCards.map(
  (card) => ({
    label: card.label,
    title: card.title,
    icon: getIcon(card.iconKey),
  }),
);

// Detailed Skills structured into 4 architectural rows
export interface SkillItem {
  name: string;
  icon: IconComponent;
  color: string;
}

export interface SkillSection {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  skills: SkillItem[];
}

export const skillSections: SkillSection[] = getSkillSections().map((sec) => ({
  ...sec,
  skills: sec.skills.map((s) => ({
    name: s.name,
    icon: getIcon(s.iconKey),
    color: s.color,
  })),
}));

// Blog items for the rotating carousel gallery
export interface BlogCarouselItem {
  id: string | number;
  tag: string;
  title: string;
  meta: string;
  image: string | null;
  href: string;
  isPlaceholder: boolean;
}

export const blogCarouselItems: BlogCarouselItem[] = SORTED_BLOG_POSTS.slice(
  0,
  6,
).map((post) => {
  const year = new Date(post.datetime).getFullYear();
  const idNum = typeof post.id === "number" ? post.id : 1;
  const image =
    post.coverImage ||
    `/images/about_stock_images/stock_${((idNum - 1) % 5) + 1}.jpg`;

  return {
    id: post.id,
    tag: post.topic.toUpperCase(),
    title: post.title,
    meta: `${post.read_time} · ${year}`,
    image,
    href: `/blog?post=${post.id}`,
    isPlaceholder: false,
  };
});

// Testimonies data for the 2-row squares layout
export const testimoniesData: TestimonyItem[] = getTestimonies();

// Sorted projects from latest to oldest (via getProjects())
export const sortedProjects = getProjects();

// Identify the latest project ID for each year to hold the year number
export const latestProjectIdsByYear = new Set<number>();
const seenYears = new Set<string>();
for (const proj of sortedProjects) {
  const year = proj.startDate ? proj.startDate.slice(0, 4) : "";
  if (year && !seenYears.has(year)) {
    seenYears.add(year);
    latestProjectIdsByYear.add(proj.projectId);
  }
}

// Section quick navigation cards for the Hero section
export interface SectionCardData {
  label: string;
  title: string;
  href: string;
}

export const sectionCards: SectionCardData[] = siteConfig.sectionCards;
