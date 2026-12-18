import React from "react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiPhp,
  SiPostgresql,
  SiMysql,
  SiGnubash,
  SiHtml5,
  SiCss,
  SiYaml,
  SiNextdotjs,
  SiReact,
  SiExpo,
  SiInertia,
  SiVite,
  SiFastapi,
  SiFlask,
  SiLaravel,
  SiTailwindcss,
  SiBootstrap,
  SiDocker,
  SiLinux,
  SiNginx,
  SiRedis,
  SiSupabase,
  SiGithubactions,
  SiVercel,
  SiGit,
  SiPytest,
  SiVitest,
  SiLangchain,
  SiTensorflow,
  SiGooglegemini,
  SiOllama,
  SiGithub,
  SiIntellijidea,
  SiCloudflare,
  SiNodedotjs,
} from "react-icons/si";
import { TbBrandAzure, TbBrandAws } from "react-icons/tb";
import { FaJava } from "react-icons/fa6";
import {
  GraduationCap,
  Trophy,
  Calendar,
  Code2,
  Terminal,
  Layers,
  Workflow,
  Database,
  Activity,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";

export type IconComponent = IconType | LucideIcon | React.ComponentType<{ className?: string; size?: number }>;

export const ICON_REGISTRY: Record<string, IconComponent> = {
  // Languages
  SiTypescript,
  SiJavascript,
  SiPython,
  SiPhp,
  SiPostgresql,
  SiMysql,
  SiGnubash,
  SiHtml5,
  SiCss,
  SiYaml,

  // Frameworks
  SiNextdotjs,
  SiReact,
  SiExpo,
  SiInertia,
  SiVite,
  SiFastapi,
  SiFlask,
  SiLaravel,
  SiTailwindcss,
  SiBootstrap,

  // Cloud & Platforms
  TbBrandAzure,
  TbBrandAws,
  SiDocker,
  SiLinux,
  SiNginx,
  SiRedis,
  SiSupabase,
  SiGithubactions,
  SiVercel,
  SiGit,

  // AI & Testing
  SiGooglegemini,
  SiLangchain,
  SiOllama,
  SiTensorflow,
  SiPytest,
  SiVitest,

  // Lucide & Additional Icons
  GraduationCap,
  Trophy,
  Calendar,
  Code2,
  Terminal,
  Layers,
  Workflow,
  Database,
  Activity,
  Zap,
  SiGithub,
  SiIntellijidea,
  SiCloudflare,
  SiNodedotjs,
  FaJava,
};

export function getIcon(key: string): IconComponent {
  return ICON_REGISTRY[key] || Code2;
}

const TECH_BADGE_MAP: Record<string, { icon: IconComponent; color: string }> = {
  git: { icon: SiGit, color: "text-orange-500" },
  github: { icon: SiGithub, color: "text-white" },
  aws: { icon: TbBrandAws, color: "text-amber-400" },
  awscdk: { icon: TbBrandAws, color: "text-amber-300" },
  awslambda: { icon: Zap, color: "text-amber-500" },
  cloudflare: { icon: SiCloudflare, color: "text-orange-400" },
  cloudwatch: { icon: Activity, color: "text-rose-400" },
  dynamodb: { icon: Database, color: "text-sky-400" },
  nodejs: { icon: SiNodedotjs, color: "text-emerald-500" },
  java: { icon: FaJava, color: "text-amber-500" },
  javacollections: { icon: Layers, color: "text-amber-400" },
  javastreams: { icon: Workflow, color: "text-sky-400" },
  intellijidea: { icon: SiIntellijidea, color: "text-rose-400" },
  intellij: { icon: SiIntellijidea, color: "text-rose-400" },
};

export function resolveTechBadge(
  techName: string,
  skills: Array<{ name: string; iconKey: string; color: string }>,
): { icon: IconComponent; color: string } {
  const normalized = techName.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (TECH_BADGE_MAP[normalized]) return TECH_BADGE_MAP[normalized];

  for (const skill of skills) {
    const skillNorm = skill.name.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (
      skillNorm === normalized ||
      (normalized === "reactjs" && skillNorm === "react") ||
      (normalized === "tailwindcss" && skillNorm === "tailwindcss") ||
      (normalized === "microsoftazure" && skillNorm.includes("azure"))
    ) {
      return { icon: getIcon(skill.iconKey), color: skill.color };
    }
  }

  return { icon: Code2, color: "text-rose-500" };
}
