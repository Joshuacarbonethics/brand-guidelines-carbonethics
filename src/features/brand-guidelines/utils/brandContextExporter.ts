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
  emailPlain: "hello@carbonethics.co",
  logoFolder:
    "https://drive.google.com/drive/folders/18B23mJYCYEgZIF2ZMPpCvDKLJvk0NTdV?usp=drive_link",
  fontFolder:
    "https://drive.google.com/drive/folders/1o2Q10wz_EZnIFWhVMpoih7LRs46KElBf",
  imageriesFolder:
    "https://drive.google.com/drive/folders/19a1uGHN8N3zUf3LkFTdBBxV9rLYoOc9S",
  iconographyFolder:
    "https://drive.google.com/drive/folders/1Ua_F49iJzYtDSKla8Y-tX8wje3G3049X",
} as const;

const LOGO_ASSETS = [
  {
    name: "CarbonEthics Primary Logo - Navy",
    surface: "Pure White (#FFFFFF / #FDFDFD)",
    url: "https://drive.google.com/file/d/1E1CtK3rOFnCH1Fp8QszIXmAGCIY_3V8f/view?usp=drive_link",
    usage: "Default horizontal lockup for light surfaces, decks, documents, and headers.",
  },
  {
    name: "CarbonEthics Primary Logo - White",
    surface: "Primary Navy (#0A3E6D) or high-contrast dark imagery",
    url: "https://drive.google.com/file/d/1Phh3tGEB_q-optm8pQ1Zh4jauGcZgxbK/view?usp=drive_link",
    usage: "Inverted horizontal lockup for dark navy backgrounds, footers, covers, and dark overlays.",
  },
  {
    name: "CarbonEthics Vertical Logo - Navy",
    surface: "Pure White (#FFFFFF / #FDFDFD)",
    url: "https://drive.google.com/file/d/1-IETG-jApMZ-Rk_MrrfUZgk_j2wjvB9z/view?usp=drive_link",
    usage: "Stacked vertical lockup for center-aligned layouts, portrait banners, stories, and merchandise.",
  },
  {
    name: "CarbonEthics Vertical Logo - White",
    surface: "Primary Navy (#0A3E6D) or dark imagery",
    url: "https://drive.google.com/file/d/1YDIwII7a2XN8rwMu6_JwR02ZQcfxIS7H/view?usp=drive_link",
    usage: "Inverted stacked vertical lockup for dark backgrounds and portrait covers.",
  },
  {
    name: "CarbonEthics Logomark - Navy",
    surface: "Pure White (#FFFFFF / #FDFDFD)",
    url: "https://drive.google.com/file/d/1YhQpiHCB9yddULNhG8JJM3ZTGjFU-QHP/view?usp=drive_link",
    usage: "Standalone symbol for avatars, app icons, favicons, callout cards, and compact marks.",
  },
  {
    name: "CarbonEthics Logomark - White",
    surface: "Primary Navy (#0A3E6D) or dark surfaces",
    url: "https://drive.google.com/file/d/1AGLl_c6bEO9IpIjxUGdPJESWzDGqCYfj/view?usp=drive_link",
    usage: "Inverted standalone symbol for dark surfaces, watermarks, and dark-theme icons.",
  },
] as const;

const CORE_BRAND_PALETTE = [
  {
    priority: "Primary Majority (Dominant)",
    role: "White / Ink Black (#FDFDFD / #2A2728)",
    hex: "#FDFDFD",
    rgb: "RGB(253, 253, 253)",
    rule: "Clean pure/crisp White canvas paired with high-contrast Ink Black (#2A2728) body copy—forms the majority of every layout.",
  },
  {
    priority: "Primary Majority (Brand Anchor)",
    role: "Primary Navy (color.navy.900)",
    hex: "#0A3E6D",
    rgb: "RGB(10, 62, 109)",
    rule: "Dominant brand color alongside White for heroes, CTAs, dark sections, headings, and key visual anchors (paired strictly with crisp White text).",
  },
  {
    priority: "Supporting High-Contrast Accent",
    role: "Dark Frost 800 (color.frost.800)",
    hex: "#587185",
    rgb: "RGB(88, 113, 133)",
    rule: "Primary Frost Blue tone for high contrast—always use bold 800 instead of washed pastel Frost 100/200 surfaces; pairs cleanly with White text or White canvas.",
  },
  {
    priority: "Supporting Warm High-Contrast Accent",
    role: "Dark Sands 800 (color.sand.800)",
    hex: "#806D48",
    rgb: "RGB(128, 109, 72)",
    rule: "Primary Sands warm tone for strong editorial contrast against White backgrounds or carrying crisp White text.",
  },
] as const;

export function buildBrandMarkdown(): string {
  const colorRows = COLOR_TOKENS.map(
    (c) =>
      `| \`${c.token}\` | ${c.category} | ${c.name} | \`${c.hex}\` | \`${hexToRgb(c.hex)}\` | \`${c.textColor || "#2A2728"}\` | ${c.usage} |`
  ).join("\n");

  const corePaletteRows = CORE_BRAND_PALETTE.map(
    (m) => `| ${m.priority} | ${m.role} | \`${m.hex}\` | \`${m.rgb}\` | ${m.rule} |`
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

  const logoRows = LOGO_ASSETS.map(
    (l) => `| ${l.name} | ${l.surface} | ${l.usage} | ${l.url} |`
  ).join("\n");

  return `---
name: carbonethics-brand-guidelines
description: Strict CarbonEthics Brand Guidelines covering verbal copywriting & glossary, official Logo & Imageries Google Drive links, high-contrast color discipline (White, Primary Navy, Ink Black, Dark Frost 800, Dark Sands 800), typography, brand architecture, and reusable UI Elements including the 3-card Leaf expand/shrink animation.
official_website: ${OFFICIAL_LINKS.website}
contact: ${OFFICIAL_LINKS.emailPlain}
---

# CarbonEthics Brand Guidelines — Skill & Reference

> **How to use this skill:** Sections 1–8 define **CarbonEthics copywriting, principles, downloadable official logo & image Google Drive links, high-contrast color discipline, and typography**. Section 9 defines **reusable UI Elements** (Buttons, Cards including the 3-Card Leaf Expand/Shrink animation, Modals, Spacing & Radius)—adapt card/button text to your content while preserving the exact CarbonEthics component structure and strict visual discipline.

---

## Core Compliance & Anti-AI-Slop Rules

### Always Do
- Write the brand name strictly as **CarbonEthics** (one word, capital C and E) or **CE**.
- Use the tagline verbatim without rewording: **"Your climate solution in blue carbon and beyond."**
- Enforce **bold, high contrast** across every layout—**White (\`#FDFDFD\` / \`#FFFFFF\`)** and **Primary Navy (\`#0A3E6D\`)** form the clear majority, supported by **Ink Black (\`#2A2728\`)**, **Dark Frost 800 (\`#587185\`)**, and **Dark Sands 800 (\`#806D48\`)**.
- Whenever placing a CarbonEthics logo, **ALWAYS provide/reference and download from the official Logo Google Drive links in Section 4**—never invent or approximate a logo.
- Whenever using photography/imagery, **ALWAYS source images from the official Imageries Google Drive link in Section 7**—never use generic stock photography.
- Use **Public Sans** (downloadable in Section 6), with **Arial** as fallback when unavailable.
- Default to **left alignment** and **sentence case or title case**.
- Keep UI cards focused on **one topic per card** with a clean **Card Title** and zero clutter.

### Never Do (Strict Anti-AI-Slop Rules)
- **Never put eyebrow tags, pills, or category labels directly above titles/headings** (e.g., never stack small badge chips like \`01 / FEATURE\` or \`ECOSYSTEM\` above a heading).
- **Never place floating tags, status pills, or badges over photographs or card images** (let real CarbonEthics imagery remain clean and unobstructed).
- **Never use low-contrast subtle/washed backgrounds** such as **Frost Blue 100 (\`#F4FBFC\`)** or pale pastel boxes paired with low-contrast ink—every container and text pairing must be crisp and high-contrast.
- **Never include Founders profiles, individual founder names, or founder portrait photos** in external materials (Founder data is strictly internal to CarbonEthics).
- Never write "Carbon Ethics", "carbonethics", "Carbonethics", or "CARBON ETHICS".
- Never use **ALL CAPS** on headings, labels, buttons, or body copy.
- Never use justified text alignment as default.
- Never add decorative icons beside headings/nav links, purple/neon gradients, heavy glassmorphism everywhere, or unnecessary drop shadows.
- Never use greenwashing, unverifiable superlatives, buzzwords (*game-changer, unlock, leverage, robust, crucial, powerful*), fear/doom framing, or saviour/charity-only framing of CE, and never misuse "offset" where *"high-integrity carbon credits"* or *"carbon solutions"* is more accurate.
- Never use the leaf-shaped diagonal card corners more than **once per page**, and only on a row of **exactly 3 Image cards**.

---

## 1. Brand Foundation (Copywriting & Glossary)

### About CarbonEthics
CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, with deep roots in the blue carbon ecosystem. We bring together ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions, developing high-quality nature-based projects that restore the climate balance while improving the livelihoods of local communities and supporting biodiversity.

### Boiler Plate (English)
> Choose the approved description length that fits your space rather than inventing a new one each time.

- **Short:**
  CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem
- **Mid:**
  CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem. We bridge ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions that restore the climate balance while improving the livelihoods of local communities and supporting biodiversity.
- **Long:**
  CarbonEthics is a tech-enabled Ecosystem Restoration Company specializing in carbon project development, pioneering in the blue carbon ecosystem. We bridge ecosystem restoration, climate finance, and regulatory expertise to create high-integrity, scalable carbon solutions.

  CarbonEthics is developing high-quality nature-based projects to restore the climate balance while improving the livelihood of local communities and supporting biodiversity. Our mission is to provide Climate Solutions that catalyze nature-based economies, where thriving communities and ecosystems prove that environmental healing is the foundation of lasting wealth.

### Boiler Plate (Bahasa Indonesia)
- **Short:**
  CarbonEthics adalah perusahaan restorasi ekosistem berbasis teknologi yang memiliki spesialisasi dalam pengembangan proyek karbon dan menjadi pelopor dalam pengembangan ekosistem karbon biru.
- **Mid:**
  CarbonEthics adalah perusahaan restorasi ekosistem berbasis teknologi yang memiliki spesialisasi dalam pengembangan proyek karbon dan menjadi pelopor dalam pengembangan ekosistem karbon biru. CarbonEthics menjembatani restorasi ekosistem, pembiayaan iklim, dan keahlian regulasi untuk menghadirkan solusi karbon yang berintegritas tinggi dan dapat dikembangkan dalam skala luas, sekaligus mendukung pemulihan keseimbangan iklim, meningkatkan kesejahteraan masyarakat lokal, dan melestarikan keanekaragaman hayati.
- **Long:**
  CarbonEthics adalah perusahaan restorasi ekosistem berbasis teknologi yang memiliki spesialisasi dalam pengembangan proyek karbon dan menjadi pelopor dalam pengembangan ekosistem karbon biru. CarbonEthics menjembatani restorasi ekosistem, pembiayaan iklim, dan keahlian regulasi untuk menghadirkan solusi karbon yang berintegritas tinggi dan dapat dikembangkan dalam skala luas.

  CarbonEthics mengembangkan proyek-proyek berbasis alam (*nature-based projects*) berkualitas tinggi untuk mendukung pemulihan keseimbangan iklim, meningkatkan kesejahteraan masyarakat lokal, dan melestarikan keanekaragaman hayati. Melalui misinya, CarbonEthics menghadirkan solusi iklim yang mendorong berkembangnya ekonomi berbasis alam, di mana masyarakat dan ekosistem yang sejahtera menjadi bukti bahwa pemulihan lingkungan merupakan fondasi kemakmuran jangka panjang.

### Glossary & Verbal Rules
- **Brand name:**
  - **Approved:** \`CarbonEthics\`, \`CE\`
  - **Do not write:** \`Carbon Ethics\`, \`carbonethics\`, \`Carbonethics\`, \`CARBON ETHICS\` (always correct if written wrongly).
- **Preferred terms:** Keep terminology consistent across English and Bahasa Indonesia, preserving \`CarbonEthics\` / \`CE\` in the correct form in both languages: Blue carbon; nature-based solutions; ecosystem restoration; high-integrity carbon projects; carbon credits; carbon buyers; local communities; livelihoods; biodiversity; net zero; MRV; additionality; permanence.
- **Use with care:** "Offset" can sound like a buy-your-way-out shortcut—prefer *"high-integrity carbon credits"* or *"carbon solutions"*, and use *"offset"* only where technically accurate. State impact in verified, specific terms.
- **Avoid:** Greenwashing and unverifiable superlatives; buzzwords (*game-changer, unlock, leverage, robust, crucial, powerful*); fear/doom framing; saviour or charity-only framing of CE; casual phrasing in formal government or buyer contexts.

---

## 2. Brand Voice

CarbonEthics' 3-quality Brand Voice mark expresses the personality of a **trusted, optimistic expert**—grounded in science, caring about people and nature, and focused on constructive action:

1. **Expert and reachable** — Explain climate and ecosystem science clearly with minimal jargon.
2. **Concise and empathetic** — Get to the point while respecting people's time and the human reality of climate issues.
3. **Mindful and positive** — Acknowledge urgency without fear-mongering; motivate through credible hope.

---

## 3. Key Narratives (Identity, Story & Pillars)

### Vision, Mission & Tagline
- **Our vision:** To provide Climate Solutions that regenerate lives.
- **Our mission:** Catalyze nature-based economies by 2030, where thriving communities and ecosystems prove that environmental healing is the foundation of lasting wealth.
- **Our tagline (exact form — never reword):** Your climate solution in blue carbon and beyond.
- **Principle:** Everything we communicate traces back to these statements. The vision defines our purpose, the mission sets the 2030 goal, and the tagline defines our unique space (rooted in blue carbon, reaching beyond it).

### Company Origin Story
CarbonEthics was founded in May 2019 in Indonesia after a shared commitment to climate action formed at the One Young World Summit 2018 in the Netherlands. Since then, CarbonEthics has grown into an ecosystem restoration company partnering with businesses, institutions, and communities to develop high-quality nature-based climate projects across Indonesia—restoring ecosystems, empowering local communities, and supporting biodiversity through science-based restoration and long-term stewardship. *(Note: Individual founder profiles are internal only and omitted from this skill.)*

### Master Narrative & Message Pillars
- **Master narrative:**
  CarbonEthics exists to provide climate solutions that regenerate lives. The climate challenge is urgent, and one of the most effective and overlooked responses lies in nature itself, especially in blue carbon ecosystems like mangroves and seagrass that store carbon, protect coastlines, and sustain communities. CarbonEthics is a tech-enabled ecosystem restoration company that develops high-integrity, nature-based carbon projects, with deep roots in blue carbon and a community-first approach. We bring together restoration science, climate finance, and regulatory expertise so that organizations can act on climate with confidence, communities can build lasting livelihoods, and ecosystems can recover. This is our story in one line: your climate solution in blue carbon and beyond, working toward nature-based economies by 2030 where environmental healing is the foundation of lasting wealth.
- **Governance principle:** Every message published should ladder up to this Master Narrative and reinforce at least one of the 4 pillars below:
  1. **Pillar 1 — High-integrity blue carbon:** Specialists in blue carbon built to high standards of quality, verification, and transparency—setting CE apart from generalist or low-quality offerings.
  2. **Pillar 2 — Community at the core:** Local stewards are genuine partners; projects regenerate livelihoods alongside ecosystems.
  3. **Pillar 3 — Science, technology, and credibility:** Restoration science, technology, MRV, and regulatory expertise make impact measurable and trustworthy.
  4. **Pillar 4 — Climate action that builds lasting value:** Climate action through nature is not a sunken cost—it restores ecosystems, strengthens communities, and builds a nature-based economy.

---

## 4. Logo & Mandatory Asset Links

> **Mandatory Directive:** Whenever any output uses a CarbonEthics logo (websites, decks, documents, code, or design specs), **ALWAYS include and download from the official Google Drive links below** for each matching variant. Never recreate a custom SVG logo from memory or omit the Drive source links.

- **Master Logo Folder (All Variants):** ${OFFICIAL_LINKS.logoFolder}

| Official Logo Name | Recommended Surface | When to Use | Direct Google Drive Download Link |
|---|---|---|---|
${logoRows}

### Logo Usage Rules
- Always maintain aspect ratio; never stretch, skew, rotate, or add drop shadows.
- Pair **Navy logos** on White backgrounds and **White logos** on Primary Navy (\`#0A3E6D\`) or dark imagery.
- Keep generous clear space around the logo (at least the height/width of the logomark leaf).

---

## 5. Color System (High-Contrast Majority Discipline + All Tokens)

### High-Contrast Brand Color Mindset (Mandatory)
- **Majority Palette (Use for ~90% of any design):** Pure/crisp **White (\`#FDFDFD\`)**, **Ink Black (\`#2A2728\`)**, and **Primary Navy (\`#0A3E6D\`)**.
- **Primary Supporting Accents (High Contrast Only):** **Dark Frost 800 (\`#587185\`)** and **Dark Sands 800 (\`#806D48\`)**.
- **Strictly Avoid Low-Contrast Subtle Surfaces:** Do **NOT** use pale washed-out tints like **Frost Blue 100 (\`#F4FBFC\`)**, faded Frost 200, or light-grey-on-light-tint combinations as major section/card backgrounds—keep contrast decisive and sharp.

| Priority | Primary Color Role | HEX | RGB (PowerPoint / Word / Canva) | Usage & Contrast Rule |
|---|---|---|---|---|
${corePaletteRows}

### Complete Color Scales (Full Reference Table)
> Even when referencing light/mid stops in technical tokens below, verify strong contrast with Ink Black (\`#2A2728\`) or Primary Navy (\`#0A3E6D\`), and prefer **White, Primary Navy, Ink Black, Dark Frost 800, and Dark Sands 800** for primary UI and slides.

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

## 6. Typography System

- **Primary Font:** **Public Sans** (300 Light, 400 Regular, 500 Medium, 600 SemiBold, 700 Bold)
- **Download Font (Google Drive):** ${OFFICIAL_LINKS.fontFolder}

### Mandatory Font Usage Rules
1. **Font fallback:** If \`Public Sans\` is unavailable, use **Arial** as the approved fallback.
2. **Text alignment:** Left-aligned by default; avoid justified text. Center or right alignment may be used intentionally in specific components.
3. **Capitalisation:** Avoid \`ALL CAPS\`. Always use sentence case or title case.

### 16 Typography Types & Tokens
| Token | CSS Class | Web Size (\`px\`) | Slide/Print (\`pt\`) | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|---|---|
${typoRows}

---

## 7. Imageries (Mandatory Curated Photo Source)

> **Mandatory Directive:** Whenever any deliverable needs photography (hero photos, card thumbnails, brochures, decks, or web UI), **ALWAYS source and reference real photographs directly from the official CarbonEthics Image Assets Google Drive link below**—never invent external image URLs or use generic stock photos.

- **CarbonEthics Image Assets (Curated Photos Google Drive):** ${OFFICIAL_LINKS.imageriesFolder}
- **CarbonEthics Iconography (Google Drive):** ${OFFICIAL_LINKS.iconographyFolder}
- **Visual Direction:** Use authentic, un-staged photographs of coastal communities, mangrove nurseries, restored blue carbon ecosystems, field monitoring, and local livelihoods across Indonesia. **Never overlay category chips, badges, or tags on top of photos.**

---

## 8. Brand Architecture (Overview)

- **Core Principle:** Initiatives and digital products are extensions of the **CarbonEthics master brand**—they pair typographically with the CarbonEthics logo (Title Case) rather than forming independent standalone brands.
- **Official Ecosystem Initiatives & Digital Products:**
  - **Carbon Policy Lab** — Climate policy research and regulatory advisory unit.
  - **Falcon** — Aerial-perspective DMRV monitoring platform (*Sharp vision, Precision, Speed, Clarity*).
  - **Digital Monitoring Dashboard** — Client portal for transparent CSR planting data, geotags, and downloadable reports.
  - **Petani App** — Mobile field app enabling coastal farmers to record and submit planting data.
  - **Rumah Karbon Biru (RKB)** — Integrated coastal community hub uniting mangrove conservation, waste management, education, and local livelihood initiatives.

---

## 9. UI Elements (Component Styles, Interactions & Reusable Code)

> **Note:** Example titles and copy inside buttons and cards show **component shape, hierarchy, and interaction**. Always replace placeholder copy with context-appropriate text, keep **no eyebrow tags above titles**, **no tags over images**, and enforce **high-contrast Navy/White/Dark Frost 800/Dark Sands 800** colors.

### 9.1 Buttons (4 Variants)

1. **Primary Button:** Solid Navy (\`#0A3E6D\`) fill with crisp White text; sweeps smoothly left-to-right into a White fill with Navy text on hover. Supports **Arrow** (with circular badge) or **No Arrow**.
2. **Secondary Button:** Crisp White (\`#FFFFFF\`) fill with Navy (\`#0A3E6D\`) text for light backgrounds; sweeps smoothly left-to-right into a Navy fill with White text on hover. Supports **Arrow** or **No Arrow**.
3. **Outline Button:** Transparent fill with White outline & White text for Navy/dark backgrounds; sweeps left-to-right into solid White with Navy text on hover. Supports **Arrow** or **No Arrow**.
4. **Text Button (Link):** Inline Navy (\`#0A3E6D\`) link with optional right arrow:
   - **With underline at rest (\`underline-fill-link\`):** Bottom underline fills upward to a Navy highlight block with white text on hover.
   - **Clean at rest (\`underline-appear-link\`):** Underline slides smoothly left-to-right on hover.

\`\`\`html
<!-- Primary / Secondary / Outline Button Archetype -->
<button
  type="button"
  class="group relative isolate overflow-hidden inline-flex items-center justify-between gap-2 pl-5 pr-4 py-3 rounded-[17px] border border-[#0A3E6D] bg-[#0A3E6D] text-white text-[15px] font-semibold transition-colors duration-300 hover:text-[#0A3E6D]"
>
  <span
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 bg-white origin-left scale-x-0 invisible group-hover:scale-x-100 group-hover:visible [transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_300ms] group-hover:[transition:scale_300ms_cubic-bezier(0.22,1,0.36,1),visibility_0s_linear_0ms]"
  ></span>
  <span class="relative z-10 flex items-center gap-2">
    <span>Action Label</span>
    <span class="w-7 h-7 rounded-full bg-white group-hover:bg-[#0A3E6D] flex items-center justify-center shrink-0 transition-colors duration-300">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="stroke-[#0A3E6D] group-hover:stroke-white transition-colors duration-300">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    </span>
  </span>
</button>
\`\`\`

\`\`\`css
/* Text Button: upward fill & sliding underline */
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
.underline-fill-link:hover { color: #FDFDFD; background-size: 100% 100%; }

.underline-appear-link {
  background-image: linear-gradient(currentColor, currentColor);
  background-position: 0 100%;
  background-repeat: no-repeat;
  background-size: 0% 1px;
  padding-bottom: 2px;
  text-decoration: none;
  transition: background-size 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.underline-appear-link:hover { background-size: 100% 1px; }
\`\`\`

---

### 9.2 Cards (Image & Outline Archetypes + Key 3-Leaf Expand/Shrink Interaction)

- **Core Card Rules:** One topic per card; **Card Title is required** (support text, body copy, media, and bold CTA are optional); spacing and radiuses strictly follow **4px increments**; **never place eyebrow tags above titles or badges over photos**.

#### A. Image Cards (3 Types: Left / Middle / Right)
1. **Left — Container Card:** Photograph (from Imageries Drive) sits cleanly at top; an overlapping crisp White card (\`#FDFDFD\`, \`#E0E0E0\` outline) sits below with **Card Title** (\`#2A2728\`), optional **Support Text** (\`#0A3E6D\`), short body copy, and optional bold **CTA Button** with circular right arrow.
2. **Middle — Interactive 3-Card Leaf Row (Signature CarbonEthics Motion — Key Pattern):**
   Used on a **row of 3 Image cards** (max **1× per page**), featuring alternating diagonal leaf corners (**Card 1 & 3:** top-right + bottom-left rounded; **Card 2:** top-left + bottom-right rounded):
   - **At rest:** Card 1 is wider (\`flex-grow: 1.6\`), Cards 2 & 3 sit at \`flex-grow: 1\`, each showing full-bleed photo with dark bottom/top scrim, white Title, and white CTA.
   - **On hovering 1 card:** The **hovered card smoothly expands (\`flex-grow: 3.4\`)** while its image shrinks left to \`42%\` width, revealing a clean right-hand content panel (\`58%\` width) with Title, crisp high-contrast dark body copy, verified feature checkmarks, and Navy CTA. Simultaneously, the **2 non-hovered sibling cards smoothly shrink (\`flex-grow: 0.55\`)**, darken slightly, and rotate their Title vertically (\`writing-mode: vertical-rl\`) in the narrow strip!
3. **Right — Featured Card:** Clean white bordered card with **Card Title** and concise body copy at top, plus a supporting visual/device mockup anchored flush to the bottom border.

#### Signature 3-Card Leaf Expand/Shrink Row Code (React / Tailwind TSX)
\`\`\`tsx
// Core CarbonEthics interaction: hovering 1 leaf card expands it (flexGrow 3.4) while siblings shrink (flexGrow 0.55)
const LEAF_RADII = [
  "rounded-tr-[52px] rounded-bl-[52px] rounded-tl-none rounded-br-none", // Card 1 (left)
  "rounded-tl-[52px] rounded-br-[52px] rounded-tr-none rounded-bl-none", // Card 2 (middle)
  "rounded-tr-[52px] rounded-bl-[52px] rounded-tl-none rounded-br-none", // Card 3 (right)
];

<div
  className="flex items-stretch gap-4 w-full h-[345px]"
  onMouseLeave={() => setHoveredIndex(null)}
>
  {cards.map((item, index) => {
    const isHovered = hoveredIndex === index;
    const isMinimized = hoveredIndex !== null && !isHovered;
    const flexGrow = hoveredIndex === null ? (index === 0 ? 1.6 : 1) : isHovered ? 3.4 : 0.55;

    return (
      <div
        key={item.title}
        onMouseEnter={() => setHoveredIndex(index)}
        className={\`relative cursor-pointer bg-white border border-[#E0E0E0] overflow-hidden min-w-0 h-full \${LEAF_RADII[index]}\`}
        style={{
          flexGrow,
          flexBasis: 0,
          transition: "flex-grow 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Photo Layer (full width at rest -> shrinks to 42% on hover) */}
        <div
          className={\`absolute left-0 top-0 h-full overflow-hidden bg-[#0A3E6D] \${LEAF_RADII[index]} transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] z-10 \${isHovered ? "w-[42%]" : "w-full"}\`}
        >
          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-transparent" />

          {/* Resting Overlay Copy */}
          <div className={\`absolute inset-0 p-6 flex flex-col justify-start z-20 transition-opacity duration-300 \${hoveredIndex !== null ? "opacity-0" : "opacity-100"}\`}>
            <h4 className="text-[18px] font-medium text-white max-w-[180px]">{item.title}</h4>
            <span className="mt-3 text-[13px] font-bold text-white inline-flex items-center gap-1.5">{item.cta} →</span>
          </div>
        </div>

        {/* Shrunk Sibling Vertical Title */}
        <div className={\`absolute inset-0 z-30 flex items-center justify-center pointer-events-none transition-opacity duration-500 \${isMinimized ? "opacity-100" : "opacity-0"}\`}>
          <h4 className="text-white text-[15px] font-semibold tracking-wide drop-shadow" style={{ writingMode: "vertical-rl" }}>
            {item.title}
          </h4>
        </div>

        {/* Expanded Right Content Panel (high-contrast white background + Ink Black / Navy text) */}
        <div className={\`absolute right-0 inset-y-0 w-[58%] bg-white p-6 flex flex-col justify-between transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] \${isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"}\`}>
          <div className="flex flex-col gap-2">
            <h4 className="text-[17px] font-semibold text-[#0A3E6D]">{item.title}</h4>
            <p className="text-[13px] leading-[19px] text-[#2A2728]">{item.description}</p>
          </div>
          <ul className="flex flex-col gap-2">
            {item.points.map((point) => (
              <li key={point} className="flex items-center gap-2 text-[12px] font-medium text-[#0A3E6D]">
                <span className="w-4 h-4 rounded-full bg-[#0A3E6D] text-white inline-flex items-center justify-center text-[10px]">✓</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <span className="text-[13px] font-bold text-[#0A3E6D]">{item.cta} →</span>
        </div>
      </div>
    );
  })}
</div>
\`\`\`

#### B. Outline Cards (Text-First Cards, 3 Sub-Types)
1. **Feature List Card:** Crisp white outlined card featuring optional numbered circle (\`01\`), **Card Title**, concise body copy, horizontal divider line, and verified checkmark bullet points.
2. **Callout Card:** Minimal white outlined card pairing the CarbonEthics logomark (from Section 4 Drive link) with a prominent standalone **Card Title**.
3. **Blur Card:** Frosted high-contrast dark-navy glass card (\`bg-[#0A3E6D]/80 backdrop-blur-md\`) over photography, displaying clean white subtitle, **Card Title**, and supporting line.

#### C. Container, Featured & Outline Cards (HTML / Tailwind CSS)
\`\`\`html
<!-- Image Card (Left): Container (image top, crisp overlapping white panel below) -->
<article class="bg-[#FDFDFD] rounded-[12px] overflow-hidden flex flex-col">
  <div class="w-full h-[155px] bg-[#0A3E6D] overflow-hidden">
    <img src="..." alt="..." class="w-full h-full object-cover" />
  </div>
  <div class="bg-[#FDFDFD] border border-[#E0E0E0] rounded-[12px] p-4 -mt-4 relative z-10 flex flex-col gap-2">
    <h4 class="text-[15px] font-medium text-[#2A2728]">Card Title</h4>
    <span class="text-[11px] font-medium text-[#587185]">Support Text</span>
    <p class="text-[12px] leading-[17px] text-[#2A2728]">Concise card body copy.</p>
    <a href="#" class="inline-flex items-center gap-1.5 pt-1 text-[12px] font-bold text-[#0A3E6D]">
      <span>CTA Button</span>
      <span class="w-4 h-4 rounded-full bg-[#0A3E6D] text-white inline-flex items-center justify-center">→</span>
    </a>
  </div>
</article>

<!-- Image Card (Right): Featured Visual Below -->
<article class="bg-[#FDFDFD] border border-[#E0E0E0] rounded-[10px] pt-4 px-4 pb-0 flex flex-col justify-between overflow-hidden">
  <div class="flex flex-col gap-1">
    <h4 class="text-[15px] font-medium text-[#0A3E6D]">Card Title</h4>
    <p class="text-[12px] text-[#2A2728]">Concise description above the anchored visual.</p>
  </div>
  <img src="..." alt="..." class="mt-4 w-full object-contain object-bottom" />
</article>

<!-- Outline Card: Feature List (high-contrast white card, divider, checkmark points) -->
<article class="bg-[#FDFDFD] border border-[#E0E0E0] rounded-[14px] p-5 flex flex-col gap-3.5">
  <div class="w-6 h-6 rounded-full border border-[#0A3E6D] text-[#0A3E6D] text-[11px] flex items-center justify-center">01</div>
  <h4 class="text-[15px] font-medium text-[#0A3E6D]">Card Title</h4>
  <p class="text-[12px] text-[#2A2728]">Concise card body copy.</p>
  <hr class="border-[#E0E0E0]" />
  <ul class="flex flex-col gap-1.5">
    <li class="flex items-center gap-2 text-[11.5px] text-[#2A2728]">
      <span class="w-4 h-4 rounded-full bg-[#0A3E6D] text-white inline-flex items-center justify-center text-[10px]">✓</span>
      <span>Feature point text</span>
    </li>
  </ul>
</article>

<!-- Outline Card: Callout & Blur -->
<article class="bg-[#FDFDFD] border border-[#E0E0E0] rounded-[12px] p-6 flex flex-col gap-3">
  <img src="..." alt="CarbonEthics Logomark" class="w-8 h-8 object-contain" />
  <h4 class="text-[18px] font-medium text-[#0A3E6D]">Card Title</h4>
</article>

<div class="bg-[#0A3E6D]/80 backdrop-blur-md border border-white/40 rounded-[10px] p-4 text-[#FDFDFD]">
  <span class="text-[11px] text-white/90">Card Subtitle</span>
  <h4 class="text-[20px] font-medium">Card Title</h4>
  <span class="text-[11px] text-white/90">Supporting Text</span>
</div>
\`\`\`

---

### 9.3 Modals (Navy & White Variants)

- **Backdrop:** Blurred dark scrim (\`rgba(64, 59, 60, 0.50–0.60)\` + \`backdrop-blur-[6px]\`).
- **Navy Variant:** Solid Navy \`#0A3E6D\` branded header frame paired with rounded white form container below.
- **White Variant:** Crisp White \`#FDFDFD\` dialog container (\`16px\` corner radius, \`#E0E0E0\` dividers, \`#0A3E6D\` primary CTA).
- **When to use:** *Task Completion* (critical multi-step workflows) and *Action Feedback* (success confirmations or status updates).

---

### 9.4 Spacing & Corner Radius Scales

#### 13 Spacing Increments (4px Grid)
| Token | Pixels (\`px\`) | Rem | Slide/Print (\`pt\`) | Usage |
|---|---|---|---|---|
${spacingRows}

#### 6 Corner Radius Tokens
| Token | Value (\`px\`) | Slide/Print (\`pt\`) | Usage |
|---|---|---|---|
${radiusRows}

---

## 10. Non-Code Translation Guide (PowerPoint, Google Slides, Canva, Word, PDF)

| Element | PowerPoint / Google Slides (16:9) | Canva / Figma | Word / PDF |
|---|---|---|---|
| **Color & Contrast Rule** | Majority **White (\`#FDFDFD\`)** & **Primary Navy (\`#0A3E6D\`)** + **Ink Black (\`#2A2728\`)**, accented strictly with high-contrast **Dark Frost 800 (\`#587185\`)** & **Dark Sands 800 (\`#806D48\`)**. Never use washed pastel backgrounds with weak text. | Same crisp high-contrast palette | Pure White canvas, Navy \`#0A3E6D\` headers, Ink Black \`#2A2728\` text |
| **Font Family** | **Public Sans** (from Section 6 Drive link) or **Arial** fallback | **Public Sans** | **Public Sans** or **Arial** fallback |
| **Typography & Anti-Slop** | Hero/Section Title \`24–33pt\`; Card Title \`15–18pt\`; Body \`10.5–13.5pt\` (Left-aligned, no ALL CAPS, **never place eyebrow tags above titles**) | Same scale & zero eyebrow-tag clutter | Title \`20–24pt\` Bold \`#0A3E6D\`; Body \`10.5–11.5pt\` \`#2A2728\` |
| **Buttons & Cards** | Rounded rectangle buttons (Primary = Solid \`#0A3E6D\` + white text; Secondary = White + Navy); Image Container & Outline Feature cards matching Section 9; **never put tags/badges over photos** | Interactive web embeds can apply the 3-Leaf Expand/Shrink pattern from Section 9.2 | Crisp \`1pt #E0E0E0\` White callout/feature frames; no heavy drop shadows |
| **Mandatory Logo & Photo Sources** | **Always download and insert real logos from Section 4 Drive links and photos from Section 7 Drive link** | Same official Google Drive links | Navy logo on White pages, White logo on Navy covers |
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
