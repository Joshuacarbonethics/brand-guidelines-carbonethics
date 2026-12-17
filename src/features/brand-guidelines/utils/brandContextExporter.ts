import {
  COLOR_TOKENS,
  RADIUS_TOKENS,
  SPACING_TOKENS,
  TYPOGRAPHY_TOKENS,
} from "@/config/designTokens";

function hexToRgb(hex: string): string {
  const clean = hex.replace("#", "").trim();
  if (clean.length !== 6) return hex;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return hex;
  return `RGB(${r}, ${g}, ${b})`;
}

function pxToPt(pxValue: string | number): string {
  const numeric =
    typeof pxValue === "number"
      ? pxValue
      : parseFloat(pxValue.replace(/[^0-9.]/g, ""));
  if (Number.isNaN(numeric)) return String(pxValue);
  const pt = Math.round(numeric * 0.75 * 10) / 10;
  return `${pt}pt`;
}

export const BRAND_EXPORT_FILENAMES = {
  markdown: "CARBONETHICS_BRAND_SKILL.md",
  plainText: "carbonethics-brand-guidelines.txt",
} as const;

const OFFICIAL_LINKS = {
  website: "https://www.carbonethics.co",
  linkedin: "https://www.linkedin.com/company/carbonethics",
  instagram: "https://www.instagram.com/carbonethics",
  email: "mailto:hello@carbonethics.co",
  emailPlain: "hello@carbonethics.co",
  logoFolder:
    "https://drive.google.com/drive/folders/18B23mJYCYEgZIF2ZMPpCvDKLJvk0NTdV?usp=drive_link",
  fontFolder:
    "https://drive.google.com/drive/folders/1o2Q10wz_EZnIFWhVMpoih7LRs46KElBf",
  foundersFolder:
    "https://drive.google.com/drive/folders/1rM4zKvjfmjDtBQU_ZpIFOIn1TBBFHXn5?usp=drive_link",
} as const;

const READY_TO_USE_RESOURCES = [
  {
    num: "01",
    name: "Download Logo (Master Folder)",
    url: "https://drive.google.com/drive/folders/18B23mJYCYEgZIF2ZMPpCvDKLJvk0NTdV?usp=drive_link",
  },
  {
    num: "02",
    name: "BCP Background Visual",
    url: "https://drive.google.com/drive/folders/15WYykrNVMe1o_U0hYTSazH02vaIKEfZt?usp=drive_link",
  },
  {
    num: "03",
    name: "Key Visuals",
    url: "https://drive.google.com/drive/folders/11Ovihjmnh0qtpW367NvKGc9wiOHp715l?usp=drive_link",
  },
  {
    num: "04",
    name: "Curated Photos",
    url: "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S?usp=sharing",
  },
  {
    num: "05",
    name: "Introduction Video",
    url: "https://drive.google.com/file/d/186nyVQCJSmRxEpQjt8Yw1qddE43zMop3/view?usp=sharing",
  },
  {
    num: "06",
    name: "One-pager Brochure",
    url: "https://drive.google.com/file/d/1mqHfPgSzgPVMzDDkDXhQ7koGBPPQO-W6/view?usp=sharing",
  },
  {
    num: "07",
    name: "Impact Report",
    url: "https://drive.google.com/file/d/1jH5pIWpQpqMm7e9nyCB2dUDxv4yJEUbJ/view?usp=drive_link",
  },
  {
    num: "08",
    name: "Pulang Pisau PRESERVE Brand Kit",
    url: "https://drive.google.com/drive/folders/1IGDUGIgSrwkXPit7WXiCc8NZ2Gfb0o5W?usp=drive_link",
  },
] as const;

const LOGO_ASSETS = [
  {
    name: "CarbonEthics Primary Logo - Navy",
    surface: "Light / White (#FFFFFF, #FAF9F9, #EAF6FD)",
    url: "https://drive.google.com/file/d/1E1CtK3rOFnCH1Fp8QszIXmAGCIY_3V8f/view?usp=drive_link",
    usage: "Default primary horizontal lockup for light backgrounds, decks, documents, and web headers.",
  },
  {
    name: "CarbonEthics Primary Logo - White",
    surface: "Primary Navy (#0A3E6D) or high-contrast dark photography",
    url: "https://drive.google.com/file/d/1Phh3tGEB_q-optm8pQ1Zh4jauGcZgxbK/view?usp=drive_link",
    usage: "Inverted primary horizontal lockup for dark navy sidebars, footers, covers, and dark overlays.",
  },
  {
    name: "CarbonEthics Vertical Logo - Navy",
    surface: "Light / White backgrounds",
    url: "https://drive.google.com/file/d/1-IETG-jApMZ-Rk_MrrfUZgk_j2wjvB9z/view?usp=drive_link",
    usage: "Stacked vertical format for center-aligned layouts, portrait banners, stories, and merchandise.",
  },
  {
    name: "CarbonEthics Vertical Logo - White",
    surface: "Primary Navy (#0A3E6D) or dark photography",
    url: "https://drive.google.com/file/d/1YDIwII7a2XN8rwMu6_JwR02ZQcfxIS7H/view?usp=drive_link",
    usage: "Inverted stacked vertical lockup for dark surfaces and vertical visual covers.",
  },
  {
    name: "CarbonEthics Logomark - Navy",
    surface: "Light / White backgrounds",
    url: "https://drive.google.com/file/d/1YhQpiHCB9yddULNhG8JJM3ZTGjFU-QHP/view?usp=drive_link",
    usage: "Standalone symbol for avatars, app icons, favicons, callout cards, and compact marks.",
  },
  {
    name: "CarbonEthics Logomark - White",
    surface: "Primary Navy (#0A3E6D) or dark surfaces",
    url: "https://drive.google.com/file/d/1AGLl_c6bEO9IpIjxUGdPJESWzDGqCYfj/view?usp=drive_link",
    usage: "Inverted standalone symbol for dark surfaces, watermarks, and dark-theme product icons.",
  },
] as const;

const MAIN_SWATCH_HIGHLIGHTS = [
  { role: "Primary Navy (Hero / CTA / Anchor)", hex: "#0A3E6D", textPairing: "#FDFDFD (White)" },
  { role: "Frost Blue 400 (Main Accent / Table Headers)", hex: "#BCDEED", textPairing: "#0A3E6D (Navy) or #2A2728" },
  { role: "Dark Frost 800 (Sidebar Hover / Secondary Headings)", hex: "#587185", textPairing: "#FDFDFD (White)" },
  { role: "Sands 400 (Warm Accent / Badge Highlight)", hex: "#E6D29E", textPairing: "#2A2728 or #0A3E6D" },
  { role: "Dark Sands 800 (Warm Editorial Text)", hex: "#806D48", textPairing: "#FDFDFD (White)" },
  { role: "White (Default Canvas / Inverted Text)", hex: "#FDFDFD", textPairing: "#2A2728 or #0A3E6D" },
  { role: "Ink Black (Primary Headings & Body Ink)", hex: "#2A2728", textPairing: "#FDFDFD (White)" },
  { role: "Base Gray 300 (Hairline Borders & Dividers)", hex: "#E0E0E0", textPairing: "#2A2728" },
] as const;

export function buildBrandMarkdown(): string {
  const colorRows = COLOR_TOKENS.map(
    (c) =>
      `| \`${c.token}\` | ${c.category} | ${c.name} | \`${c.hex}\` | \`${hexToRgb(c.hex)}\` | \`${c.textColor || "#2A2728"}\` | ${c.usage} |`
  ).join("\n");

  const mainPaletteRows = MAIN_SWATCH_HIGHLIGHTS.map(
    (m) => `| ${m.role} | \`${m.hex}\` | \`${hexToRgb(m.hex)}\` | ${m.textPairing} |`
  ).join("\n");

  const typoRows = TYPOGRAPHY_TOKENS.map(
    (t) =>
      `| \`${t.token}\` | \`.${t.className}\` | ${t.size} | ${pxToPt(t.size)} | ${t.weight} (${t.weightName}) | ${t.lineHeight} | ${t.letterSpacing} | ${t.usage} |`
  ).join("\n");

  const spacingRows = SPACING_TOKENS.map(
    (s) =>
      `| \`${s.token}\` | ${s.px}px | ${s.rem} | ${pxToPt(s.px)} | ${s.usage} |`
  ).join("\n");

  const radiusRows = RADIUS_TOKENS.map(
    (r) => `| \`${r.token}\` | ${r.value} | ${pxToPt(r.value)} | ${r.usage} |`
  ).join("\n");

  const readyLinksRows = READY_TO_USE_RESOURCES.map(
    (r) => `| ${r.num} | ${r.name} | ${r.url} |`
  ).join("\n");

  const logoRows = LOGO_ASSETS.map(
    (l) => `| ${l.name} | ${l.surface} | ${l.usage} | ${l.url} |`
  ).join("\n");

  return `---
name: carbonethics-brand-guidelines
description: Complete CarbonEthics Brand Guidelines, Verbal Identity, Visual Tokens, Component Code, SVGs, Animations, Asset Links, and Non-Code Recreation Specs (PowerPoint, Canva, Word, PDF, Figma).
official_website: ${OFFICIAL_LINKS.website}
contact: ${OFFICIAL_LINKS.emailPlain}
---

# CarbonEthics Brand Guidelines — Complete Reference & AI Skill

> **Purpose:** This single file is the authoritative, complete CarbonEthics brand system. Use it to build web apps/UI components in code **and** to produce on-brand presentations (PowerPoint, Google Slides), designs (Canva, Figma), documents (Word), and publications (PDF) with identical consistency.

---

## 0. Quick Compliance Checklist (Do's & Don'ts)

### Always Do
- Write the brand name strictly as **CarbonEthics** (one word, capital C and E) or **CE**.
- Use the exact tagline verbatim without rewording: **"Your climate solution in blue carbon and beyond."**
- Use **Public Sans** as the primary font (or **Arial** as the approved fallback in Office/Word/PowerPoint when Public Sans is unavailable).
- Use **left alignment** as the default and **sentence case or title case** for headings and labels.
- Anchor visual hierarchy on **Primary Navy (\`#0A3E6D\`)**, crisp **White (\`#FDFDFD\` / \`#FFFFFF\`)**, **Ink Black (\`#2A2728\`)**, and **Frost Blue (\`#BCDEED\` / \`#EAF6FD\`)**.
- Keep layouts **simplistic, editorial, and free of AI slop**: use \`2px\` solid Navy (\`#0A3E6D\`) top section dividers, \`1px\` hairline borders (\`#D6DCE2\` / \`#E0E0E0\`), \`#BCDEED\` Frost Blue table/token headers with \`#0A3E6D\` text, and zero heavy drop shadows (shadows reserved only for floating modals).
- Keep sidebar and section navigation **text-only (zero decorative icons)**, with Dark Frost 800 (\`#587185\`) hover on Navy sidebars.
- Keep Copy & Download action icons **borderless and background-free** (\`16px\`, \`#0A3E6D\` on light, \`#FFFFFF\` on dark), except the \`36px\` white circular download badge at the bottom-right of Founder portraits.
- Use **4px increments** for spacing and card corner radiuses (\`4px\` to \`80px\`).
- Keep card hierarchy focused on **one topic per card** with a required title.
- Ground every claim in verified, measurable impact and evidence rather than vague superlatives.

### Never Do
- Never write "Carbon Ethics", "carbonethics", "Carbonethics", or "CARBON ETHICS".
- Never use **ALL CAPS** styling on headings, sub-headlines, labels, buttons, or table headers.
- Never use justified text alignment as default.
- Never add decorative icons to sidebar navigation items, section titles, or callout boxes, and never put rounded borders/backgrounds around inline copy icons.
- Never shift arrow icons horizontally on button hover; keep arrows stationary inside their circular badge while the background slides left-to-right.
- Never use greenwashing language, unverifiable superlatives, buzzwords (*game-changer, unlock, leverage, robust, crucial, powerful*), fear/doom framing, or saviour/charity-only framing of CE.
- Never use casual phrasing in formal government or carbon buyer contexts.
- Never use "offset" casually where it reads as a buy-your-way-out shortcut; prefer *"high-integrity carbon credits"* or *"carbon solutions"*, and use *"offset"* only where technically accurate.
- Never apply the leaf-shaped \`80px\` diagonal corner radius more than **once per page**, and only for rows of **exactly 3 Image cards**.
- Never use unbranded purple/neon gradients, heavy glassmorphism everywhere, drop-shadowed stretched logos, or standalone unanchored sub-brand logos.

---

## 1. Introduction & Ready-to-Use Official Links

### Preface
**Lead statement:**
Our brand is more than how we look. It's how we communicate and express our purpose or values. Rooted in our commitment to nature, the environment, and the communities we work alongside, the CarbonEthics identity helps us tell a consistent story about our impact and our role in shaping a better future for people and planet.

**Context & usage:**
These guidelines are the shared foundation for everything we deliver under the CarbonEthics name: how we look, feel, and sound across different touchpoints. More than a collection of rules, they are a practical reference for anyone creating, communicating, or representing CarbonEthics.

Consistency gives our brand recognition; integrity gives it meaning. But remember, this is not a limitation. Use these guidelines to make informed creative decisions, explore possibilities, and bring CarbonEthics to life with confidence!

### Official Channels
- **Website:** ${OFFICIAL_LINKS.website}
- **LinkedIn:** ${OFFICIAL_LINKS.linkedin}
- **Instagram:** ${OFFICIAL_LINKS.instagram}
- **Email:** ${OFFICIAL_LINKS.emailPlain}

### Ready-to-Use Materials (Google Drive Links)
| No | Resource | Official Link |
|---|---|---|
${readyLinksRows}

---

## 2. Brand Foundation

### About CarbonEthics
CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, with deep roots in the blue carbon ecosystem. We bring together ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions, developing high-quality nature-based projects that restore the climate balance while improving the livelihoods of local communities and supporting biodiversity.

### Boiler Plate
> **Usage rule:** For consistency, use one of the three approved descriptions below rather than writing a new one each time. Pick the length that fits the space.

- **Short (One line):**
  CarbonEthics is a tech-enabled ecosystem restoration company developing high-integrity, nature-based carbon projects, pioneering in blue carbon.
- **Medium (Two to three sentences):**
  CarbonEthics is a tech-enabled ecosystem restoration company specializing in carbon project development, with deep roots in blue carbon. We bring together ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions that restore the climate balance while improving the livelihoods of local communities and supporting biodiversity.
- **Long (Full Paragraph):**
  CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem. We bridge ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions. CarbonEthics develops high-quality nature-based projects to restore the climate balance while improving the livelihood of local communities and supporting biodiversity. Founded in May 2019, we started as a not-for-profit organization and now also operate a social enterprise arm, partnering with businesses and institutions to accelerate the race to net zero.

### Glossary
- **Brand name:**
  - **Approved:** \`CarbonEthics\`, \`CE\`
  - **Do not write:** \`Carbon Ethics\`, \`carbonethics\`, \`Carbonethics\`, \`CARBON ETHICS\`
  - If you see the name written incorrectly, correct it.
- **Preferred terms:**
  Blue carbon; nature-based solutions; ecosystem restoration; high-integrity carbon projects; carbon credits; carbon buyers; local communities; livelihoods; biodiversity; net zero; MRV; additionality; permanence.
- **Use with care:**
  "Offset" can read as a buy-your-way-out shortcut, so prefer "high-integrity carbon credits" or "carbon solutions," and use "offset" only where technically accurate. Describe impact in verified, specific terms rather than vague superlatives.
- **Avoid:**
  - Greenwashing language and unverifiable superlatives;
  - Buzzwords such as *game-changer*, *unlock*, *leverage*, *robust*, *crucial*, and *powerful*;
  - Fear or doom framing;
  - Saviour or charity-only framing of CE;
  - Casual phrasing in formal government or buyer contexts.
- **Spelling and style:**
  Keep terminology consistent across English and Bahasa Indonesia, and keep the brand name in its correct form in both languages.

---

## 3. Brand Voice

CarbonEthics communicates through three paired qualities. They describe as the brand voice rather than serving as slogans. Together, these qualities give CarbonEthics the personality of a **trusted, optimistic expert**: someone who understands the science, cares about people and nature, and believes meaningful action is within reach.

1. **Expert and reachable.**
   We hold deep climate and ecosystem knowledge, and we make it understandable. We explain rather than impress, and we keep jargon to a minimum.
2. **Concise and empathetic.**
   We get to the point while keeping sight of the human and emotional weight of climate issues. We respect people's time and their feelings.
3. **Mindful and positive.**
   We acknowledge the urgency and complexity of the climate crisis while leaning toward what is constructive and possible. We motivate through hope rather than fear.

---

## 4. Key Narratives

### Vision, Mission & Tagline
- **Our vision:** To provide Climate Solutions that regenerate lives.
- **Our mission:** Catalyze nature-based economies by 2030, where thriving communities and ecosystems prove that environmental healing is the foundation of lasting wealth.
- **Our tagline (exact form — never reword):** Your climate solution in blue carbon and beyond.
- **How to apply:** Everything we communicate traces back to these statements. The vision sets our purpose, the mission sets the 2030 goal we are working toward, and the tagline captures our distinct space: a partner rooted in blue carbon, with expertise that reaches beyond it. When you write or speak for CarbonEthics, you are helping make this vision and mission legible to the people we want to reach. Use the tagline in its exact form, "Your climate solution in blue carbon and beyond," without rewording.

### Founders & Origin Story
- **Founders:**
  - **Bimo Soewadji** — Chief Executive Officer
  - **Jessica Novia** — Chief Product Officer
  - **Innandya Kusumawardhani** — Chief Operation Officer
  - **Official Founder Portraits Folder:** ${OFFICIAL_LINKS.foundersFolder}
- **Story:**
  CarbonEthics was founded in May 2019 by Bimo Soewadji, Jessica Novia, and Innandya Kusumawardhani. The three first met at the One Young World Summit 2018 in the Netherlands, where they represented their respective organizations and connected over a shared commitment to addressing one of the world's most pressing challenges: climate change. That shared purpose became the foundation of CarbonEthics.

  Since then, CarbonEthics has grown into a leading ecosystem restoration company, partnering with businesses, institutions, and communities to develop high-quality nature-based climate projects across Indonesia. Through science-based restoration and long-term stewardship, we restore ecosystems, empower local communities, and support biodiversity, creating lasting value for people, nature, and the climate.

### Master Narrative & Message Pillars
- **Master narrative:**
  CarbonEthics exists to provide climate solutions that regenerate lives. The climate challenge is urgent, and one of the most effective and overlooked responses lies in nature itself, especially in blue carbon ecosystems like mangroves and seagrass that store carbon, protect coastlines, and sustain communities. CarbonEthics is a tech-enabled ecosystem restoration company that develops high-integrity, nature-based carbon projects, with deep roots in blue carbon and a community-first approach. We bring together restoration science, climate finance, and regulatory expertise so that organizations can act on climate with confidence, communities can build lasting livelihoods, and ecosystems can recover. This is our story in one line: your climate solution in blue carbon and beyond, working toward nature-based economies by 2030 where environmental healing is the foundation of lasting wealth.
- **Editorial governance rule:**
  Every message we publish should ladder up to this narrative. If a piece of content does not connect to it, question whether we should be saying it. Four pillars carry the narrative, most communication should reinforce at least one of them.

1. **Pillar 1 — High-integrity blue carbon.**
   We are specialists in blue carbon, and our projects are built to high standards of quality, verification, and transparency. This is what sets us apart from generalist or low-quality offerings.
2. **Pillar 2 — Community at the core.**
   Restoration works when the people who steward the land and sea are genuine partners. Our projects regenerate livelihoods alongside ecosystems, and communities are central to both the work and the impact.
3. **Pillar 3 — Science, technology, and credibility.**
   We combine restoration science, technology, MRV, and regulatory expertise to make our impact measurable and trustworthy. We can show our work.
4. **Pillar 4 — Climate action that builds lasting value.**
   Acting on climate through nature is not a cost with nothing in return. It restores ecosystems, strengthens communities, and supports a nature-based economy, the foundation of lasting wealth in our mission.

---

## 5. Logo System

- **Master Logo Folder:** ${OFFICIAL_LINKS.logoFolder}

| Official Logo Name | Recommended Surface | Usage | Direct Download Link |
|---|---|---|---|
${logoRows}

### Logo Usage Rules
- Always maintain aspect ratio; never stretch, skew, rotate, or apply unapproved colors/drop shadows.
- Always pair **Navy logos** on white/light backgrounds and **White logos** on Primary Navy (\`#0A3E6D\`) or dark, uncluttered imagery.
- Ensure generous clear space around the logo equivalent to the height/width of the logomark leaf element.

---

## 6. Color System (HEX + RGB)

### Primary / Main Brand Palette
| Role | HEX | RGB (PowerPoint / Word / Canva) | Recommended Text Pairing |
|---|---|---|---|
${mainPaletteRows}

### Complete Extended Color Scales (All Design Tokens)
| Token | Category | Name | HEX | RGB | Paired Text | Usage |
|---|---|---|---|---|---|---|
${colorRows}

### CSS Custom Properties (\`:root\`)
\`\`\`css
:root {
  --color-navy-900: #0A3E6D;
  --color-white: #FDFDFD;
  --color-black: #2A2728;
  --color-frost-100: #F4FBFC;
  --color-frost-200: #EAF6FD;
  --color-frost-300: #D9F1F8;
  --color-frost-400: #BCDEED;
  --color-frost-500: #9DC1D5;
  --color-frost-600: #83A9BF;
  --color-frost-700: #6E8FA6;
  --color-frost-800: #587185;
  --color-frost-900: #495F72;
  --color-sand-100: #FDF8E5;
  --color-sand-200: #FAF3D4;
  --color-sand-300: #F6E8BD;
  --color-sand-400: #E6D29E;
  --color-sand-500: #CDB582;
  --color-sand-600: #BAA16B;
  --color-sand-700: #A18858;
  --color-sand-800: #806D48;
  --color-sand-900: #675A44;
  --color-gray-50: #FAF9F9;
  --color-gray-100: #F5F5F5;
  --color-gray-300: #E0E0E0;
  --color-gray-500: #949494;
  --color-gray-700: #403B3C;
  --color-turquoise-100: #E5FCFA;
  --color-turquoise-300: #BAF6ED;
  --color-turquoise-500: #5EB7A9;
  --color-turquoise-700: #3F8074;
  --color-coral-100: #FDEAEC;
  --color-coral-300: #FBC9C9;
  --color-coral-500: #BC787A;
  --color-coral-700: #825050;
}
\`\`\`

---

## 7. Typography System (\`px\` + \`pt\`)

- **Primary Typeface:** **Public Sans** (Weights: 300 Light, 400 Regular, 500 Medium, 600 SemiBold, 700 Bold)
- **Download Font Folder:** ${OFFICIAL_LINKS.fontFolder}

### Mandatory Typography Rules
1. **Font fallback:** If the primary typeface (\`Public Sans\`) is unavailable, use **Arial** as the alternative.
2. **Text alignment:** Left alignment as the default, avoid justified text. Centre and right alignment may be used occasionally, depending on the design intention.
3. **Capitalisation:** Avoid using all caps. Use sentence case or title case to maintain readability and a consistent brand expression.

### 16 Strict Typography Tokens
| Token | CSS Class | Web Size (\`px\`) | Slide/Print (\`pt\`) | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|---|---|
${typoRows}

---

## 8. Imageries & Curated Photo Library

- **CarbonEthics Image Assets (Curated Photos):** https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S
- **Photography Direction:** Prioritize authentic, un-staged photography of real people, restored blue carbon ecosystems, coastal mangrove nurseries, community livelihoods, biodiversity, and field monitoring across Indonesia rather than generic stock visuals.

---

## 9. Brand Architecture

### Organizational Ecosystem Principle
All initiatives and digital products operate under the **CarbonEthics master brand** as extensions rather than independent standalone logos. Each initiative or digital product is identified through a typographic lockup alongside the CarbonEthics logo, preserving the strength and recognition of the master brand.

### Logo Grid Construction Rules
1. **Vertical Lockup:**
   - The divider line matches the width of the CarbonEthics logotype.
   - The divider line uses the same stroke weight as the "Organization Ecosystem" logotype.
   - The maximum width of the project name extends one "C" width beyond the CarbonEthics logotype on each side.
   - The Organization Ecosystem name uses a letter spacing value of \`50\` (\`0.05em\`).
   - Always presented in **Title Case**.
2. **Horizontal Lockup:**
   - The divider line matches the width of the "E" in the CarbonEthics logotype.
   - The divider line uses the same stroke weight as the Organization Ecosystem name.
   - The maximum width of the Organization Ecosystem name must not exceed the width of the CarbonEthics logo.
   - Letter spacing value of \`50\` (\`0.05em\`), always in **Title Case**.
3. **Stacked Lockup:**
   - The divider line matches the height of the Organization Ecosystem name.
   - The divider line uses the same stroke weight as the Organization Ecosystem name.
   - The leading between the two lines of the Organization Ecosystem name is \`1/2\` of the CarbonEthics logotype height.
   - Letter spacing value of \`50\` (\`0.05em\`), always in **Title Case**.

### Official Initiatives & Digital Products
- **Carbon Policy Lab (Initiative Project):** Research and advisory unit supporting businesses, policymakers, and advocates on climate policy, legal compliance enhancement, and carbon regulatory studies.
- **Falcon (Digital Product — DMRV):** CarbonEthics' aerial-perspective DMRV monitoring platform built around 4 core capabilities:
  1. *Sharp vision* — Detecting and documenting landscape changes with high-resolution aerial data.
  2. *Precision* — Generating consistent, measurable evidence for monitoring credibility.
  3. *Speed* — Frequent, responsive monitoring closer to real time.
  4. *Clarity* — Turning spatial and environmental data into clear evidence for reporting and verification.
- **Digital Monitoring Dashboard (Digital Product):** Live view of planting and monitoring data from CSR sites bridging field activities with clients for transparent progress tracking and report downloads.
- **Internal Dashboard (Digital Product):** Centralizes internal workflows and operational information across CarbonEthics teams as a single source of truth.
- **Petani App (Digital Product):** Mobile app supporting CSR mangrove farmers in collecting and submitting field planting data that feeds into the Digital Monitoring Dashboard.

---

## 10. UI Elements — Code, SVGs, Animations & Visual Recipes

### 10.1 Buttons & Interactive Links

#### Dimensions & Archetypes (Exact Project Specs)
- **ArrowButton Dimensions:** Standard \`pl-5 pr-4 py-3\` (\`~48–52px\` height), Border Radius \`17px\` (compact \`h-[44px]\` with \`16px\` radius), Typography \`Public Sans 15–16px SemiBold\` (compact \`14px\`), \`28px × 28px\` circular arrow badge (\`18px\` SVG arrow, \`stroke-width: 2\`).
- **4 Button Variants (\`ArrowButton\`):**
  1. **\`navy\` / \`frost\` (Primary Solid):** Fill \`#0A3E6D\`, Border \`1px #0A3E6D\`, Text \`#FFFFFF\`. Hover sweeps White \`#FFFFFF\` fill left-to-right via GPU \`scaleX(0 -> 1)\` from \`origin-left\` with hidden rest visibility (\`300ms cubic-bezier(0.22,1,0.36,1)\`) and flips text to \`#0A3E6D\`. Arrow circle flips from White circle + Navy arrow to Navy circle + White arrow (arrow stays stationary).
  2. **\`outline\` (On Dark):** Transparent fill, Border \`1px #FFFFFF\`, Text \`#FFFFFF\`. Hover slides White \`#FFFFFF\` fill left-to-right and flips text to \`#0A3E6D\`.
  3. **\`secondary\` (On Light):** Fill \`#FFFFFF\`, Border \`transparent\` (or \`1px #0A3E6D\` when outlined), Text \`#0A3E6D\`. Hover slides Navy \`#0A3E6D\` fill left-to-right and flips text to \`#FFFFFF\`.
  4. **Text Button (Inline Links):** Text \`#0A3E6D\`, with either \`underline-fill-link\` (1px bottom line expands upward to 100% fill on hover, flipping text white) or \`underline-appear-link\` (0% -> 100% left-to-right 1px underline on hover).

#### Form Inputs & Dropdown States (\`38px\` Height, \`8px\` Radius)
- **Geometry:** Height \`38px\`, Padding \`8px 16px\`, Radius \`8px\`, Input text \`14px Medium\` (\`type.body3.medium\`), Label above \`12px Regular\` (\`type.label.regular\`, \`#403B3C\`).
- **5 Strict States:**
  - **Default:** \`border: 1px solid #E0E0E0\`, \`bg: #FDFDFD\`, \`text: #2A2728\`
  - **Active / Focus:** \`border: 2px solid #0A3E6D\`, \`bg: #FDFDFD\`, label \`#0A3E6D\`
  - **Disabled:** \`border: 1px solid #E0E0E0\`, \`bg: #E0E0E0\`, \`text: #706E6B\`
  - **Success:** \`border: 1px solid #5EB7A9\`, \`text: #5EB7A9\`
  - **Error:** \`border: 1px solid #BC787A\`, \`text: #BC787A\`

#### Inline SVG Assets (Copy-Paste Ready)
\`\`\`html
<!-- Right Arrow SVG (inside 28px ArrowButton circle or 32px index circle) -->
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12h14M12 5l7 7-7 7" />
</svg>

<!-- Up Arrow SVG -->
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 19V5M5 12l7-7 7 7" />
</svg>

<!-- Down Arrow SVG -->
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 5v14M19 12l-7 7-7-7" />
</svg>

<!-- Verified Checkmark SVG (Outline Feature Cards) -->
<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#5EB7A9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
  <path d="M20 6 9 17l-5-5" />
</svg>

<!-- Close (X) SVG (Modals) -->
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <path d="M18 6 6 18M6 6l12 12" />
</svg>
\`\`\`

#### GPU-Composited Sliding Button Code (Exact \`ArrowButton\` HTML / Tailwind CSS)
\`\`\`html
<!-- Primary Navy ArrowButton (GPU-composited left-to-right slide, stationary arrow) -->
<button
  type="button"
  class="group relative isolate overflow-hidden inline-flex items-center justify-between gap-2 pl-5 pr-4 py-3 rounded-[17px] border border-[#0A3E6D] bg-[#0A3E6D] text-white text-[15px] md:text-[16px] font-semibold transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#0A3E6D]"
>
  <span
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 bg-white origin-left scale-x-0 invisible group-hover:scale-x-100 group-hover:visible [transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_300ms] group-hover:[transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0ms]"
  ></span>
  <span class="relative z-10 flex items-center gap-2 w-full justify-between">
    <span>Explore Projects</span>
    <span class="w-7 h-7 rounded-full bg-white group-hover:bg-[#0A3E6D] flex items-center justify-center shrink-0 transition-colors duration-300">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="stroke-[#0A3E6D] group-hover:stroke-white transition-colors duration-300">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </span>
  </span>
</button>
\`\`\`

#### Text Link Hover Animations CSS
\`\`\`css
/* Upward fill link (light background) */
.underline-fill-link {
  color: #0A3E6D;
  background-image: linear-gradient(#0A3E6D 0% 100%);
  background-position: 0 100%;
  background-repeat: no-repeat;
  background-size: 100% 1px;
  border-radius: 3px 3px 0 0;
  padding: 0 4px 1px;
  text-decoration: none;
  transition: background-size 0.25s cubic-bezier(0.25, 1, 0.5, 1), color 0.2s;
}
.underline-fill-link:hover {
  color: #FDFDFD;
  background-size: 100% 100%;
}

/* Sliding underline link (no underline at rest) */
.underline-appear-link {
  background-image: linear-gradient(currentColor, currentColor);
  background-position: 0 100%;
  background-repeat: no-repeat;
  background-size: 0% 1px;
  padding-bottom: 2px;
  text-decoration: none;
  transition: background-size 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.underline-appear-link:hover {
  background-size: 100% 1px;
}
\`\`\`

#### PowerPoint / Canva / Figma Button Recreation Guide
- **Shape:** Rounded Rectangle, height \`52px\` (\`0.54 in\` on 16:9 slides), corner radius \`20px\` (\`15pt\`).
- **Primary Style:** Solid Fill \`#0A3E6D\` (\`RGB 10, 62, 109\`), No Shadow, Font \`Public Sans SemiBold\` (or \`Arial Bold\`) \`13.5pt–14pt\` White \`#FDFDFD\`.
- **Arrow Badge (optional):** Right-aligned Circle \`28px × 28px\` in White \`#FFFFFF\` with centered right arrow in Navy \`#0A3E6D\` (stroke \`2pt\`).
- **Secondary White Style:** Solid Fill \`#FFFFFF\`, Border \`1.5pt\` Solid \`#0A3E6D\`, Text \`#0A3E6D\`, Arrow Circle \`#0A3E6D\` with White arrow.

---

### 10.2 Cards (Image, Outline, Usage & Specifications)

#### Card Rules & Specifications
- **One Topic Per Card:** Never mix unrelated topics in a single card. Every card requires a Title; media, supporting subtitle, body, and footer CTA are optional.
- **Corner Radius Rule:** Scale in **4px increments** from \`4px\` up to \`80px\` (standard cards \`8px–16px\`, signature large cards up to \`80px\`).
- **Leaf-Shaped Radius Rule (Strict):** Apply alternating diagonal leaf-shaped radius (**Card 1 & 3:** top-right + bottom-left rounded \`52px–80px\`, top-left + bottom-right \`0px\`; **Card 2:** top-left + bottom-right rounded \`52px–80px\`, top-right + bottom-left \`0px\`) **ONLY** for rows of **exactly 3 Image cards** highlighting high-value content, and **maximum ONCE per page**.
- **Spacing Rule:** Outer card padding in \`4px\` increments (\`16px\`, \`24px\`, \`32px\`), internal gaps in \`4px\` increments (\`8px\`, \`12px\`, \`16px\`), grid gutter \`20px\`.

#### Card Archetypes & Code Templates
\`\`\`html
<!-- 1. Image Container Card (overlapping content frame) -->
<article class="bg-[#FDFDFD] rounded-[12px] overflow-hidden flex flex-col">
  <div class="w-full h-[155px] bg-[#0A3E6D] overflow-hidden">
    <img src="..." alt="..." class="w-full h-full object-cover" />
  </div>
  <div class="bg-[#FDFDFD] border border-[#E0E0E0] rounded-[12px] p-4 -mt-4 relative z-10 flex flex-col gap-2">
    <h4 class="text-[15px] font-medium leading-[20px] text-[#2A2728]">Card Title</h4>
    <span class="text-[11px] font-normal text-[#0A3E6D]">Supported Text</span>
    <p class="text-[12px] font-light leading-[16px] text-[#403B3C]">Concise scannable description.</p>
    <a href="#" class="inline-flex items-center gap-1.5 pt-1 text-[12px] font-bold text-[#0A3E6D]">
      <span>View details</span>
      <span class="w-4 h-4 rounded-full bg-[#0A3E6D] text-white inline-flex items-center justify-center">→</span>
    </a>
  </div>
</article>

<!-- 2. Outline Feature List Card -->
<article class="bg-[#FDFDFD] border border-[#E0E0E0] rounded-[14px] p-5 flex flex-col gap-3.5">
  <div class="w-6 h-6 rounded-full border border-[#0A3E6D] text-[#0A3E6D] text-[11px] flex items-center justify-center">01</div>
  <h4 class="text-[15px] font-medium text-[#0A3E6D]">Card Title</h4>
  <p class="text-[12px] font-light text-[#403B3C]">Concise card body copy.</p>
  <hr class="border-[#E0E0E0]" />
  <ul class="flex flex-col gap-1.5">
    <li class="flex items-center gap-2 text-[11px] text-[#2A2728]">
      <span class="w-3.5 h-3.5 rounded-full bg-[#E5FCFA] text-[#5EB7A9] inline-flex items-center justify-center">✓</span>
      <span>Verified feature point</span>
    </li>
  </ul>
</article>

<!-- 3. Leaf-Shaped Overlay Card (use ONLY in 3-card row, max 1x per page; Card 1 & 3 use tr+bl, Card 2 uses tl+br) -->
<article class="relative h-[315px] rounded-tr-[52px] rounded-bl-[52px] rounded-tl-none rounded-br-none overflow-hidden bg-[#E9F6FE]">
  <img src="..." alt="..." class="w-full h-full object-cover" />
  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 flex flex-col justify-between text-white">
    <div>
      <h4 class="text-[20px] font-normal text-[#FDFDFD]">Card Title</h4>
      <p class="text-[12px] font-light text-[#FDFDFD]">Short summary overlay.</p>
    </div>
    <span class="text-[13px] font-bold">CTA Button →</span>
  </div>
</article>

<!-- 4. Frosted Blur Card (over photography) -->
<div class="bg-white/20 backdrop-blur-md border border-white/60 rounded-[10px] p-4 text-[#FDFDFD]">
  <span class="text-[11px]">Card Subtitle</span>
  <h4 class="text-[20px] font-medium">Card Title</h4>
  <span class="text-[11px]">Supporting Text</span>
</div>
\`\`\`

#### PowerPoint / Canva / Slides Card Recreation Guide
- **Image Container Card:** Place photo rectangle on top (rounded top corners \`12px\`); overlap a White \`#FDFDFD\` rounded rectangle (\`12px\` radius, \`1pt\` \`#E0E0E0\` border) slightly upward over the bottom \`16px\` of the photo. Keep internal padding \`16–20px\`.
- **Outline Card:** White rectangle (\`#FDFDFD\`), \`1pt\` border \`#E0E0E0\`, \`12–14px\` corner radius, no heavy drop shadow. Optional \`24px\` Navy outline circle badge (\`01\`) at top-left, \`1pt #E0E0E0\` horizontal rule, and \`#E5FCFA\` circle bullets with \`#5EB7A9\` checkmarks.
- **Leaf Card (3-up Hero only):** Use a 2-opposite-corners rounded shape (\`52–64px\` / \`39–48pt\`) alternating across the 3 cards (Card 1 & 3: top-right + bottom-left rounded; Card 2: top-left + bottom-right rounded) with a dark bottom gradient overlay for crisp \`#FDFDFD\` white text legibility.

#### Editorial Section & Numbered Index Pattern (Matching This Project)
- **Section Top Divider:** Every major section starts with a \`2px\` solid Navy (\`#0A3E6D\`) top border + \`20px\` top padding, followed by a clean title in \`#0A3E6D\` (no decorative icons, no ALL CAPS).
- **Numbered Index / Pillar Pattern:** Large muted tabular watermark numerals (\`01\`–\`08\`) at \`7%\` Navy (\`#0A3E6D\`) on light cards or \`11%\` White on Navy cards, paired with crisp \`1px\` \`#D6DCE2\` dividers and Navy hover inversion (\`bg-[#0A3E6D]\` + white text). In PowerPoint/Slides, place \`01\`–\`04\` at \`48–72pt\` Bold in \`#E8EEF4\` behind clean left-aligned text without shadows.

---

### 10.3 Modals (Navy & White Variants)

#### Variants & Usage
- **Backdrop Overlay:** \`rgba(64, 59, 60, 0.60)\` with \`backdrop-filter: blur(6px)\`.
- **Modal Surface:** Border radius \`16px\`, soft elevation shadow \`0 10px 12px -2px rgba(16, 24, 40, 0.08)\`.
- **Navy Variant (\`#0A3E6D\`):** High-emphasis brand dialogs (e.g., *Keep in Touch*, *Action Feedback* confirmations) with white header text \`#FDFDFD\`, circular white icon badges, and white/outline action buttons.
- **White Variant (\`#FFFFFF\`):** Structured multi-step dialogs (e.g., *Task Completion* / Checkout flows) with \`#2A2728\` header, \`#0A3E6D\` primary CTA, and subtle \`#F8FAFC\` / \`#EAF6FD\` summary pane.
- **When to Use:**
  - *Task Completion:* Critical tasks requiring completion or explicit dismissal before returning to the workflow.
  - *Action Feedback:* Immediate system feedback confirming success, reporting errors, or displaying important status updates.

#### Reference Modal Code (HTML / Tailwind CSS)
\`\`\`html
<div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(64,59,60,0.6)] backdrop-blur-[6px]">
  <div class="w-full max-w-[540px] bg-white rounded-[16px] border border-[#E0E0E0] shadow-xl overflow-hidden">
    <div class="px-6 py-5 border-b border-[#E0E0E0] flex items-center justify-between">
      <h3 class="text-[20px] font-semibold text-[#0A3E6D]">Modal Title</h3>
      <button type="button" aria-label="Close" class="p-1 text-[#403B3C] hover:text-[#0A3E6D]">✕</button>
    </div>
    <div class="p-6 text-[15px] leading-[1.68] text-[#2A2728]">
      Modal content and form or confirmation details.
    </div>
  </div>
</div>
\`\`\`

---

### 10.4 Spacing & Corner Radius Scales

#### 13 Spacing Increments (8pt / 4px Grid)
| Token | Pixels (\`px\`) | Rem | Slide/Print (\`pt\`) | Usage |
|---|---|---|---|---|
${spacingRows}

#### 6 Corner Radius Tokens
| Token | Value (\`px\`) | Slide/Print (\`pt\`) | Usage |
|---|---|---|---|
${radiusRows}

---

## 11. Non-Code Translation Cheat Sheet (PowerPoint, Google Slides, Canva, Word, PDF)

| Element | PowerPoint / Google Slides (16:9) | Canva / Figma | Word / PDF Documents |
|---|---|---|---|
| **Canvas Background** | Pure White \`#FFFFFF\` or Primary Navy \`#0A3E6D\` (for covers/dividers) | \`#FFFFFF\` / \`#FAF9F9\` / \`#0A3E6D\` | Pure White \`#FFFFFF\` |
| **Font Family** | \`Public Sans\` (install from Drive link) or fallback \`Arial\` | \`Public Sans\` (built-in on Canva & Google Fonts) | \`Public Sans\` or \`Arial\` fallback |
| **Slide / Page Title** | \`26–32pt\` Bold, \`#0A3E6D\` or \`#2A2728\`, Sentence/Title Case | \`34–48px\` Bold, \`#2A2728\` | \`20–24pt\` Bold, \`#0A3E6D\` |
| **Section Rule** | \`1.5pt–2pt\` Solid Navy \`#0A3E6D\` top divider line | \`2px\` Navy \`#0A3E6D\` line | \`1.5pt\` Navy \`#0A3E6D\` rule |
| **Body Copy** | \`11.5–13.5pt\` Regular, \`#2A2728\`, Left-aligned, 1.4–1.6 line spacing | \`15–16px\` Regular, \`#2A2728\` | \`10.5–11.5pt\` Regular, \`#2A2728\`, Left-aligned |
| **Tables** | Header fill \`#0A3E6D\` (White bold text) OR Frost \`#BCDEED\` (Navy bold text); alternating White \`#FFFFFF\` & Frost \`#EAF6FD\` rows | Same Navy/Frost alternating row table system | Same alternating White & Frost \`#EAF6FD\` rows, \`0.75pt #D6DCE2\` borders |
| **Highlight Callouts** | Fill Frost \`#BCDEED\` (\`RGB 188, 222, 237\`) or \`#EAF6FD\` with Navy \`#0A3E6D\` text | Rounded \`12px\` fill \`#BCDEED\` / \`#EAF6FD\` | Shaded box \`#EAF6FD\` or \`#BCDEED\`, Navy text |
| **Footer Pattern** | \`CarbonEthics\` + vertical divider + \`Document Title\` (left, Navy \`9–10pt\`) + Page Number (right) | Logo Navy + \`www.carbonethics.co\` | \`CarbonEthics\` + vertical divider + \`Document Title\` + page number |
`;
}

export function buildBrandPlainText(): string {
  const md = buildBrandMarkdown();
  const codeBlocks: string[] = [];

  const withPlaceholders = md
    .replace(/^---[\s\S]*?---\n+/, "")
    .replace(/```[a-z]*\n([\s\S]*?)```/g, (_, code: string) => {
      const indented = code
        .trimEnd()
        .split("\n")
        .map((line) => `    ${line}`)
        .join("\n");
      const token = `__CE_CODE_BLOCK_${codeBlocks.length}__`;
      codeBlocks.push(`--- CODE START ---\n${indented}\n--- CODE END ---`);
      return token;
    });

  let plain = withPlaceholders
    .replace(/^# (.+)$/gm, (_, title: string) => `${title}\n${"=".repeat(title.length)}`)
    .replace(/^## (.+)$/gm, (_, title: string) => `\n${title}\n${"-".repeat(title.length)}`)
    .replace(/^### (.+)$/gm, "\n[$1]")
    .replace(/^#### (.+)$/gm, "\n$1:")
    .replace(/^\|[-:\s|]+\|$/gm, "")
    .replace(/^\|(.+)\|$/gm, (_, row: string) =>
      row
        .split("|")
        .map((cell) => cell.trim())
        .join("  |  ")
    )
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^> /gm, "NOTE: ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  codeBlocks.forEach((block, index) => {
    plain = plain.replace(`__CE_CODE_BLOCK_${index}__`, block);
  });

  return plain;
}

export function downloadTextFile(
  filename: string,
  content: string,
  mimeType = "text/plain;charset=utf-8"
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
