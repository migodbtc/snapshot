# Snapshot Portfolio — Design Taste & Architectural UI Rules

> **Source of Truth**: Derived directly from the approved production/dev build in `app/v2/` (`/` Landing, `/projects`, `/projects/[id]`, `/skills`, `/blog`) and its shared navigation (`V2Navbar`, `V2Footer`). Any agent building or modifying UI MUST follow this document alongside the visual baseline in `.agents/design/specimen.html`.

---

## 1. Site Architecture & Cross-Page Linkage

Public routes (`app/page.tsx`, `app/projects/page.tsx`, `app/projects/[id]/page.tsx`, `app/skills/page.tsx`, `app/blog/page.tsx`) are thin wrappers rendering `app/v2/*` + `<V2Footer />` (with `<V2Navbar />` inside each V2 page).

- **Primary Navigation (`V2Navbar`)**:
  - Brand mark (`SNAPSHOT BY MIGO`) -> `/`
  - Center links (4 max): `Landing` (`/`), `Projects` (`/projects`), `Skills` (`/skills`), `Blog` (`/blog`)
  - Single right-aligned primary CTA: `Let's Connect` -> `/#contact`
- **Cross-Page User Flows**:
  - **Landing (`/`)**: Single-page editorial showcase (`#hero`, `#about`, `#projects`, `#skills`, `#blog`, `#testimonies`, `#contact`). Hero cards jump to sections; Built Projects links to `/projects` and `/projects/[id]`; Blog marquee (`BlogCarouselCard`) deep-links to `/blog?post=<id>`.
  - **Projects (`/projects` -> `/projects/[id]`)**: Filterable grid (`ProjectCard`) linking to static-generated detail pages (`/projects/[id]` via `projectId` or `slug`).
  - **Skills (`/skills`)**: Credential & capability showcase reusing `skillSections` from `app/v2/landing/constants`.
  - **Blog (`/blog`)**: Master-detail archive reading `?post=<id>` (wrapped in `<Suspense>`).
- **Rule**: Never invent orphan pages or extra top-level navbar items without updating `V2Navbar` and preserving this flow.

---

## 2. Approved Visual Tokens & Component Patterns (From `app/v2/`)

- **Canvas & Surfaces**:
  - Page canvas: `bg-neutral-950`
  - Elevated cards: `bg-neutral-900` or `bg-neutral-900/90`
  - Glass cards/modals: `bg-slate-900/35 backdrop-blur-xl` (`HeroSectionCard`), `bg-neutral-950/60 backdrop-blur-md` (modals), `bg-[#0d121c]/95` (mobile drawer)
  - Hair-thin borders: `border-white/5`, `border-white/10`, `hover:border-white/25`
- **Signature Crimson Accent**:
  - Split-color headlines & hover titles: `text-rose-600` (e.g., `Snapshot <span className="text-rose-600">Blogs</span>`)
  - Primary CTA button (max 1 per section): `bg-rose-800 hover:bg-rose-700 text-white rounded-full shadow-[0_0_20px_rgba(159,18,57,0.35)]`
  - Active nav icon / pagination / focus highlights: `text-rose-500`, `bg-rose-600 shadow-[0_0_8px_rgba(225,29,72,0.4)]`
- **Approved Badges & Status Indicators (Only These 4 Patterns)**:
  1. `Active` status badge (`ProjectCard` top-right overlay): `px-3 py-1 rounded-xl bg-neutral-900/90 border border-white/15` with emerald `Activity` icon + `text-[11px] font-mono`.
  2. Topic pill (`BlogInspectorCard`): `font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-400 border border-white/5`.
  3. Bracketed mono index (`SkillRow`): `[ 01 ]` in `font-mono text-xs sm:text-sm text-slate-500 group-hover:text-rose-600`.
  4. Condensed dot-separated stack (`ProjectCard` footer): `skills.slice(0, 3).join(" · ")` in `font-mono text-[11px] text-neutral-500` (NEVER tag clouds).
- **Links, Pagination & Inputs**:
  - **Nav Pills (`V2Navbar`)**: `px-3.5 py-1.5 rounded-full text-sm` (`bg-white/10 text-white font-semibold` active; `text-slate-400 hover:text-slate-200` idle).
  - **Directional Links**: Title/card links pair `group-hover:text-rose-600` with `ArrowUpRight` (`group-hover:translate-x-0.5 group-hover:-translate-y-0.5`).
  - **Pagination (`ProjectPaginationBar`)**: `rounded-xl bg-neutral-900/80 border border-white/5 px-3 py-2` with `01 / 12` mono counter, `w-5 h-5 rounded-md` page jump pills, and `ChevronLeft`/`ChevronRight` steppers (`disabled:opacity-30`).
  - **Minimalist Inputs (`ContactEmailCard`)**: `border-b border-white/15 pb-2 focus-within:border-rose-500` inside `bg-neutral-900/90 rounded-2xl`.
- **Photography**: `grayscale contrast-100 brightness-90` by default with `bg-gradient-to-t from-black/40 via-transparent to-transparent`; reveals color on hover (`group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-500`).

---

## 3. Responsive Breakpoint Matrix (`base` / `sm` / `md` / `lg` / `xl`)

Every new route, section, or component MUST explicitly account for all 5 Tailwind viewport tiers:

- **Phone (`base`, `<640px`)**:
  - Single-column `grid-cols-1`, container `px-8 py-10`, display headline `text-3xl`, card radius `rounded-2xl`.
  - Mobile drawer replaces center nav (`md:hidden`); compact `h-[88px]` hero cards; mobile accordion (`BlogMobileAccordion`) or horizontal scroll strip replaces desktop sidebars.
- **Large Phone (`sm: 640px+`)**:
  - Headline scales to `sm:text-5xl`, padding to `sm:py-16` / `sm:py-24`, cards to `sm:rounded-3xl`, `sm:aspect-4/3` testimony cards, `sm:h-[100px]` hero cards.
  - Header CTA (`Let's Connect`) becomes visible (`hidden sm:flex`).
- **Tablet (`md: 768px+`)**:
  - Container widens to `md:px-12`; desktop nav links appear (`hidden md:flex`).
  - Editorial header flips from stacked to split (`md:flex-row md:items-start md:justify-between`) with `md:text-right` intro (`max-w-md`).
  - `SkillRow` flips to `md:grid-cols-12` (`2 / 5 / 5`); card grids become 2-column (`md:grid-cols-2`).
- **Desktop (`lg: 1024px+`)**:
  - Headline reaches `lg:text-6xl`; generous `lg:gap-12`.
  - Asymmetrical 12-column editorial splits activate (`lg:grid-cols-12`): `3/9` master-detail (`Built Projects`, `Snapshot Blogs`), `5/7` (`Hero`, `About`), `4/8` (`Peer Testimonies`).
  - Sticky inspectors/sidebars (`lg:sticky lg:top-28`); 3-column project grid (`lg:grid-cols-3`).
- **Wide Desktop (`xl: 1280px+`)**:
  - Subtle refinements (`xl:w-[195px]` FYI cards) while preserving readable line lengths (`max-w-md` / `max-w-lg`) and generous whitespace.

---

## 4. Zero-Bloat & Strategic Placement Constraints

1. **No Badge / Pill Spam & No Eyebrow Tags Above Titles**: Never render tag clouds or pill arrays on cards, and NEVER add bracketed eyebrow tags (e.g., `[ SECTION ]`) above page or section `<h1>`/`<h2>` titles—start cleanly with the split-color heading (`Page <span className="text-rose-600">Title</span>`). Use dot-separated mono text (` · `) or clean icon+label rows (`SkillRow`).
2. **No Card-Inside-Card Nesting**: Use whitespace, typography scale, and `border-white/10` dividers rather than wrapping sub-groups in rounded boxes.
3. **Strategic CTA Budget**: Max **1 primary CTA** per section (`bg-rose-800 rounded-full`). Secondary actions use directional `ArrowUpRight` links.
4. **Restrained Iconography & Focus-Dimming**: Icons are reserved for nav, directional arrows, and tech stacks—never decorative clutter beside headings. Interactive lists (`AboutFyiCard`, `BlogSidebarItem`, `ProjectTimelineItem`) dim non-hovered siblings (`opacity-50`) instead of shouting at rest.
