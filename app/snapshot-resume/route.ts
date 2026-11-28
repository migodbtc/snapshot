import fs from "node:fs";
import path from "node:path";
import {
  PDFDocument,
  StandardFonts,
  rgb,
  pushGraphicsState,
  popGraphicsState,
  rectangle,
  clip,
  endPath,
  type PDFFont,
  type PDFPage,
} from "pdf-lib";
import siteConfig from "@/content/site-config.json";
import skillsData from "@/content/skills.json";
import { EXPERIENCE_CONSTS } from "@/lib/constants/experience";
import { EDUCATION_LIST } from "@/lib/constants/education";
import { PROJECT_INDEX } from "@/lib/constants/projects";

// Pre-render once at build time (`next build`) and serve statically via Vercel CDN
export const dynamic = "force-static";

const PAGE_W = 595.28; // A4 width in pt
const PAGE_H = 841.89; // A4 height in pt
const MARGIN_X = 44;
const MARGIN_TOP = 46;
const MARGIN_BOTTOM = 44;
const CONTENT_W = PAGE_W - MARGIN_X * 2;

// Snapshot Dark Editorial Palette
const BG_OBSIDIAN = rgb(10 / 255, 10 / 255, 10 / 255); // #0a0a0a
const BORDER_SUBTLE = rgb(45 / 255, 45 / 255, 45 / 255);
const TEXT_WHITE = rgb(248 / 255, 250 / 255, 252 / 255);
const TEXT_SLATE = rgb(203 / 255, 213 / 255, 225 / 255);
const TEXT_MUTED = rgb(148 / 255, 163 / 255, 184 / 255);
const ACCENT_ROSE = rgb(225 / 255, 29 / 255, 72 / 255); // rose-600

const AWS_CERTIFICATIONS = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Issued Nov 2026 - Expires Nov 2029",
    credentialId: "954e75d4efac490da215c5270f49c5d1",
    summary:
      "Validates foundational fluency across AWS core compute, storage, VPC networking, IAM & security compliance, billing architectures, and high-availability design.",
  },
  {
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Issued Sep 2026 - Expires Sep 2029",
    credentialId: "c29cd4bd008f4955a42f4ed160f7fd06",
    summary:
      "Validates expertise across foundation models, Amazon Bedrock, vector RAG retrieval pipelines, generative AI security, prompt engineering, and responsible AI governance.",
  },
];

function toWinAnsiSafe(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\u00B7/g, "|")
    .replace(/\u2026/g, "...")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
): string[] {
  const safe = toWinAnsiSafe(text).trim();
  if (!safe) return [];
  const words = safe.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET() {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${siteConfig.profile.name} - Snapshot Resume`);
  pdfDoc.setAuthor(siteConfig.profile.name);
  pdfDoc.setSubject("Software Engineer Resume - Generated from Snapshot Portfolio");

  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontMono = await pdfDoc.embedFont(StandardFonts.Courier);
  const fontMonoBold = await pdfDoc.embedFont(StandardFonts.CourierBold);

  const createThemedPage = (): PDFPage => {
    const page = pdfDoc.addPage([PAGE_W, PAGE_H]);
    page.drawRectangle({
      x: 0,
      y: 0,
      width: PAGE_W,
      height: PAGE_H,
      color: BG_OBSIDIAN,
    });
    // Top crimson editorial bar
    page.drawRectangle({
      x: 0,
      y: PAGE_H - 3,
      width: PAGE_W,
      height: 3,
      color: ACCENT_ROSE,
    });
    return page;
  };

  let page = createThemedPage();
  let y = PAGE_H - MARGIN_TOP;

  const ensureSpace = (neededHeight: number) => {
    if (y - neededHeight < MARGIN_BOTTOM) {
      page = createThemedPage();
      y = PAGE_H - MARGIN_TOP;
    }
  };

  const drawSectionHeader = (title: string) => {
    ensureSpace(34);
    page.drawText(toWinAnsiSafe(title.toUpperCase()), {
      x: MARGIN_X,
      y,
      size: 11,
      font: fontBold,
      color: TEXT_WHITE,
    });
    y -= 8;
    page.drawLine({
      start: { x: MARGIN_X, y },
      end: { x: PAGE_W - MARGIN_X, y },
      thickness: 0.75,
      color: BORDER_SUBTLE,
    });
    y -= 14;
  };

  // ── HEADER ──────────────────────────────────────────────────────────────────
  y -= 14;
  const headerTopY = y;

  // Embed 1x1 cropped portrait on top-right
  const avatarPath = path.join(process.cwd(), "public", "images", "hero_picture.jpg");
  if (fs.existsSync(avatarPath)) {
    const avatarBytes = fs.readFileSync(avatarPath);
    const avatarImg = await pdfDoc.embedJpg(avatarBytes);
    const picSize = 72;
    const picX = PAGE_W - MARGIN_X - picSize;
    const picY = headerTopY - picSize + 8;
    const scaledH = picSize * (avatarImg.height / avatarImg.width);

    page.pushOperators(
      pushGraphicsState(),
      rectangle(picX, picY, picSize, picSize),
      clip(),
      endPath(),
    );
    page.drawImage(avatarImg, {
      x: picX,
      y: picY - (scaledH - picSize) * 0.8,
      width: picSize,
      height: scaledH,
    });
    page.pushOperators(popGraphicsState());

    page.drawRectangle({
      x: picX,
      y: picY,
      width: picSize,
      height: picSize,
      borderColor: BORDER_SUBTLE,
      borderWidth: 0.75,
    });
  }

  page.drawText("SNAPSHOT // RESUME", {
    x: MARGIN_X,
    y,
    size: 8.5,
    font: fontMonoBold,
    color: ACCENT_ROSE,
  });
  y -= 28;

  page.drawText(toWinAnsiSafe(siteConfig.profile.name), {
    x: MARGIN_X,
    y,
    size: 22,
    font: fontBold,
    color: TEXT_WHITE,
  });
  y -= 18;

  page.drawText(
    toWinAnsiSafe(
      `${siteConfig.profile.role}  |  ${siteConfig.profile.location}`,
    ),
    {
      x: MARGIN_X,
      y,
      size: 9.5,
      font: fontRegular,
      color: TEXT_SLATE,
    },
  );
  y -= 15;

  page.drawText(
    toWinAnsiSafe(
      `${siteConfig.profile.email}  |  https://www.linkedin.com/in/migueljustin`,
    ),
    {
      x: MARGIN_X,
      y,
      size: 8.5,
      font: fontMono,
      color: TEXT_MUTED,
    },
  );
  y -= 26;

  // ── CAREER EXPERIENCE ───────────────────────────────────────────────────────
  drawSectionHeader("Career Experience");

  for (const exp of EXPERIENCE_CONSTS) {
    ensureSpace(58);
    page.drawText(toWinAnsiSafe(exp.role), {
      x: MARGIN_X,
      y,
      size: 11,
      font: fontBold,
      color: TEXT_WHITE,
    });

    const dateText = toWinAnsiSafe(`${exp.start_date} - ${exp.finish_date}`);
    const dateW = fontMono.widthOfTextAtSize(dateText, 8.5);
    page.drawText(dateText, {
      x: PAGE_W - MARGIN_X - dateW,
      y: y + 1,
      size: 8.5,
      font: fontMono,
      color: ACCENT_ROSE,
    });
    y -= 13;

    page.drawText(toWinAnsiSafe(exp.company_name), {
      x: MARGIN_X,
      y,
      size: 9.5,
      font: fontRegular,
      color: TEXT_MUTED,
    });
    y -= 13;

    if (exp.summary) {
      const summaryLines = wrapText(exp.summary, fontRegular, 8.8, CONTENT_W);
      for (const line of summaryLines) {
        ensureSpace(14);
        page.drawText(line, {
          x: MARGIN_X,
          y,
          size: 8.8,
          font: fontRegular,
          color: TEXT_SLATE,
        });
        y -= 11.5;
      }
      y -= 2;
    }

    for (const ach of exp.achievements) {
      const achLines = wrapText(ach, fontRegular, 8.5, CONTENT_W - 14);
      for (let i = 0; i < achLines.length; i++) {
        ensureSpace(13);
        if (i === 0) {
          page.drawText("-", {
            x: MARGIN_X + 2,
            y,
            size: 8.5,
            font: fontMonoBold,
            color: ACCENT_ROSE,
          });
        }
        page.drawText(achLines[i], {
          x: MARGIN_X + 12,
          y,
          size: 8.5,
          font: fontRegular,
          color: TEXT_SLATE,
        });
        y -= 11;
      }
    }

    if (exp.technologies.length > 0) {
      const stackText = toWinAnsiSafe(`Stack: ${exp.technologies.join(", ")}`);
      const stackLines = wrapText(stackText, fontMono, 7.8, CONTENT_W);
      y -= 2;
      for (const line of stackLines) {
        ensureSpace(12);
        page.drawText(line, {
          x: MARGIN_X,
          y,
          size: 7.8,
          font: fontMono,
          color: TEXT_MUTED,
        });
        y -= 10;
      }
    }

    y -= 10;
  }

  // ── SELECTED PROJECTS (ALL PROJECTS) ────────────────────────────────────────
  drawSectionHeader("Selected Projects");

  const sortedProjects = [...PROJECT_INDEX].sort((a, b) => {
    const dateDiff = b.startDate.localeCompare(a.startDate);
    return dateDiff !== 0 ? dateDiff : b.projectId - a.projectId;
  });

  for (const proj of sortedProjects) {
    ensureSpace(44);
    const timeframe = proj.currentlyWorking
      ? `${proj.startDate} - Present`
      : proj.endDate && proj.endDate !== proj.startDate
        ? `${proj.startDate} - ${proj.endDate}`
        : proj.startDate;

    page.drawText(toWinAnsiSafe(proj.projectName), {
      x: MARGIN_X,
      y,
      size: 10.5,
      font: fontBold,
      color: TEXT_WHITE,
    });
    const tfSafe = toWinAnsiSafe(timeframe);
    const tfW = fontMono.widthOfTextAtSize(tfSafe, 8.5);
    page.drawText(tfSafe, {
      x: PAGE_W - MARGIN_X - tfW,
      y: y + 1,
      size: 8.5,
      font: fontMono,
      color: ACCENT_ROSE,
    });
    y -= 12;

    const descLines = wrapText(proj.description, fontRegular, 8.5, CONTENT_W).slice(0, 2);
    for (const line of descLines) {
      ensureSpace(12);
      page.drawText(line, {
        x: MARGIN_X,
        y,
        size: 8.5,
        font: fontRegular,
        color: TEXT_SLATE,
      });
      y -= 11;
    }

    const projStack = toWinAnsiSafe(proj.skills.slice(0, 6).join(", "));
    ensureSpace(14);
    y -= 2;
    page.drawText(projStack, {
      x: MARGIN_X,
      y,
      size: 7.8,
      font: fontMono,
      color: TEXT_MUTED,
    });
    y -= 20;
  }

  // ── TECHNICAL SKILLS ────────────────────────────────────────────────────────
  drawSectionHeader("Technical Skills");

  for (const group of skillsData) {
    const names = group.skills.map((s) => s.name).join(", ");
    const lines = wrapText(names, fontMono, 8.2, CONTENT_W);
    ensureSpace(14 + lines.length * 11 + 6);

    page.drawText(toWinAnsiSafe(group.title), {
      x: MARGIN_X,
      y,
      size: 9.2,
      font: fontBold,
      color: TEXT_WHITE,
    });
    y -= 13;

    for (const line of lines) {
      page.drawText(line, {
        x: MARGIN_X,
        y,
        size: 8.2,
        font: fontMono,
        color: TEXT_SLATE,
      });
      y -= 11;
    }
    y -= 6;
  }
  y -= 6;

  // ── EDUCATION (COLLEGE & HIGH SCHOOL) ───────────────────────────────────────
  drawSectionHeader("Education");

  const keyEducation = EDUCATION_LIST.filter(
    (e) => e.id === "college" || e.id === "shs",
  );

  for (const edu of keyEducation) {
    ensureSpace(44);
    page.drawText(toWinAnsiSafe(edu.school_name), {
      x: MARGIN_X,
      y,
      size: 10.5,
      font: fontBold,
      color: TEXT_WHITE,
    });

    const eduDate = toWinAnsiSafe(edu.date_range);
    const eduDateW = fontMono.widthOfTextAtSize(eduDate, 8.5);
    page.drawText(eduDate, {
      x: PAGE_W - MARGIN_X - eduDateW,
      y: y + 1,
      size: 8.5,
      font: fontMono,
      color: ACCENT_ROSE,
    });
    y -= 12;

    page.drawText(toWinAnsiSafe(edu.subtitle), {
      x: MARGIN_X,
      y,
      size: 9,
      font: fontRegular,
      color: TEXT_SLATE,
    });
    y -= 12;

    if (edu.awards_and_honors.length > 0) {
      page.drawText(toWinAnsiSafe(`Honors: ${edu.awards_and_honors.join(", ")}`), {
        x: MARGIN_X,
        y,
        size: 8,
        font: fontMono,
        color: TEXT_MUTED,
      });
      y -= 12;
    }
    y -= 6;
  }
  y -= 14;

  // ── CERTIFICATIONS (AWS) ────────────────────────────────────────────────────
  drawSectionHeader("Certifications");

  for (const cert of AWS_CERTIFICATIONS) {
    const summaryLines = wrapText(cert.summary, fontRegular, 8.5, CONTENT_W);
    ensureSpace(36 + summaryLines.length * 11);

    page.drawText(toWinAnsiSafe(cert.title), {
      x: MARGIN_X,
      y,
      size: 10.5,
      font: fontBold,
      color: TEXT_WHITE,
    });

    const certDate = toWinAnsiSafe(cert.date);
    const certDateW = fontMono.widthOfTextAtSize(certDate, 8.5);
    page.drawText(certDate, {
      x: PAGE_W - MARGIN_X - certDateW,
      y: y + 1,
      size: 8.5,
      font: fontMono,
      color: ACCENT_ROSE,
    });
    y -= 13;

    page.drawText(
      toWinAnsiSafe(`${cert.issuer}  |  Credential ID: ${cert.credentialId}`),
      {
        x: MARGIN_X,
        y,
        size: 8.2,
        font: fontMono,
        color: TEXT_MUTED,
      },
    );
    y -= 13;

    for (const line of summaryLines) {
      ensureSpace(12);
      page.drawText(line, {
        x: MARGIN_X,
        y,
        size: 8.5,
        font: fontRegular,
        color: TEXT_SLATE,
      });
      y -= 11;
    }

    y -= 14;
  }

  const pdfBytes = await pdfDoc.save();

  return new Response(Buffer.from(pdfBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="snapshot-resume.pdf"',
      "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
    },
  });
}
