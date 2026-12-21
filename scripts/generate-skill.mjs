import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SKILL_NAME = "carbonethics-brand-guidelines";
const PUBLIC_REPO_SLUG = "Joshuacarbonethics/brand-guidelines-carbonethics";
const DEFAULT_BASE_URL = `https://raw.githubusercontent.com/${PUBLIC_REPO_SLUG}/main/public/skills`;
const BASE_URL = (process.env.CE_BRAND_SKILL_BASE_URL || DEFAULT_BASE_URL).replace(/\/+$/, "");

const SKILLS_DIR = path.join(ROOT, "skills", SKILL_NAME);
const PUBLIC_SKILLS_DIR = path.join(ROOT, "public", "skills");

function loadTsModule(filePath, customRequire = () => {
  throw new Error(`Unexpected import inside ${filePath}`);
}) {
  const source = fs.readFileSync(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    fileName: filePath,
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2020,
      esModuleInterop: true,
    },
  });

  const mod = { exports: {} };
  const fn = new Function("require", "module", "exports", outputText);
  fn(customRequire, mod, mod.exports);
  return mod.exports;
}

function loadExporter() {
  const designTokensPath = path.join(ROOT, "src", "config", "designTokens.ts");
  const exporterPath = path.join(
    ROOT,
    "src",
    "features",
    "brand-guidelines",
    "utils",
    "brandContextExporter.ts"
  );

  const designTokens = loadTsModule(designTokensPath);
  const exporter = loadTsModule(exporterPath, (specifier) => {
    if (specifier === "@/config/designTokens") {
      return designTokens;
    }
    throw new Error(`Unsupported import "${specifier}" in brandContextExporter.ts`);
  });

  return exporter;
}

function sha256(content) {
  return crypto.createHash("sha256").update(content, "utf8").digest("hex");
}

function readExistingManifest(filePath) {
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch {
    return null;
  }
}

function buildSyncScript() {
  return `#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, "..");
const LOCAL_VERSION_PATH = path.join(SKILL_ROOT, "references", "version.json");
const LOCAL_REF_PATH = path.join(SKILL_ROOT, "references", "brand-guidelines.md");
const LOCAL_SKILL_PATH = path.join(SKILL_ROOT, "SKILL.md");

const DEFAULT_BASE_URL = "${BASE_URL}";

function readLocalManifest() {
  if (!fs.existsSync(LOCAL_VERSION_PATH)) return null;
  try {
    return JSON.parse(fs.readFileSync(LOCAL_VERSION_PATH, "utf8"));
  } catch {
    return null;
  }
}

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { "Cache-Control": "no-cache" },
  });
  if (!res.ok) {
    throw new Error(\`HTTP \${res.status} fetching \${url}\`);
  }
  return res.text();
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const checkOnly = args.has("--check");
  const force = args.has("--force");

  const localManifest = readLocalManifest();
  const baseUrl = (
    process.env.CE_BRAND_SKILL_BASE_URL ||
    localManifest?.baseUrl ||
    DEFAULT_BASE_URL
  ).replace(/\\/+$/, "");

  const remoteManifestText = await fetchText(\`\${baseUrl}/version.json\`);
  const remoteManifest = JSON.parse(remoteManifestText);

  if (
    !force &&
    localManifest?.sha256 &&
    localManifest.sha256 === remoteManifest.sha256
  ) {
    console.log(
      \`Up to date (\${remoteManifest.version}, updated \${remoteManifest.updatedAt}).\`
    );
    return;
  }

  if (checkOnly) {
    console.log(
      \`Update available: \${localManifest?.version || "none"} -> \${remoteManifest.version}\`
    );
    process.exitCode = 2;
    return;
  }

  const [remoteSkillMd, remoteRefMd] = await Promise.all([
    fetchText(\`\${baseUrl}/SKILL.md\`),
    fetchText(\`\${baseUrl}/reference.md\`),
  ]);

  fs.mkdirSync(path.join(SKILL_ROOT, "references"), { recursive: true });
  fs.writeFileSync(LOCAL_SKILL_PATH, remoteSkillMd, "utf8");
  fs.writeFileSync(LOCAL_REF_PATH, remoteRefMd, "utf8");
  fs.writeFileSync(LOCAL_VERSION_PATH, JSON.stringify(remoteManifest, null, 2) + "\\n", "utf8");

  console.log(
    \`Synced CarbonEthics Brand Guidelines skill to \${remoteManifest.version} (\${remoteManifest.updatedAt}).\`
  );
}

main().catch((err) => {
  console.error(\`Failed to sync CarbonEthics Brand Guidelines: \${err.message}\`);
  console.error("Falling back to local snapshot at references/brand-guidelines.md.");
  process.exitCode = 1;
});
`;
}

function buildThinPointerSkill(manifest) {
  return `---
name: ${SKILL_NAME}
description: Official CarbonEthics Brand Guidelines (copywriting, glossary, downloadable Google Drive links for logos, fonts, imageries, and iconography, high-contrast color palette, typography, brand architecture, and UI Elements including the 3-card leaf expand/shrink animation). Use whenever designing, writing, reviewing, or building CarbonEthics websites, UI components, decks, or documents.
---

# CarbonEthics Brand Guidelines

This skill uses a **live-sync thin pointer** backed by the official CarbonEthics Brand Guidelines repository so you always reference the latest version instead of stale rules.

- **Installed Snapshot Version:** \`${manifest.version}\`
- **Last Updated:** \`${manifest.updatedAt}\`
- **Live Manifest URL:** \`${manifest.files.version}\`
- **Live Full Reference URL:** \`${manifest.files.reference}\`
- **Local Offline Fallback:** \`references/brand-guidelines.md\`

## Step 1 — Always Load the Latest Guidelines

1. **When network access is available**, fetch \`${manifest.files.version}\` first.
   - If the remote \`sha256\` differs from \`references/version.json\`, fetch and follow \`${manifest.files.reference}\` (and when running in a shell with write access, optionally refresh the local snapshot with \`node scripts/sync.mjs\`).
   - If remote \`sha256\` matches local \`references/version.json\`, read \`references/brand-guidelines.md\` directly.
2. **If offline or network requests are unavailable**, read the bundled local snapshot \`references/brand-guidelines.md\`.
3. Follow the full guidelines before producing any CarbonEthics copy, design, UI code, slide deck, or document.

## Step 2 — Non-Negotiable Core Rules (Quick Check)

- **Brand name:** Always **CarbonEthics** (one word, capital C and E) or **CE**. Never \`Carbon Ethics\`, \`carbonethics\`, \`Carbonethics\`, or \`CARBON ETHICS\`.
- **Tagline (verbatim):** *"Your climate solution in blue carbon and beyond."*
- **High-contrast palette:** Majority **White (\`#FDFDFD\` / \`#FFFFFF\`)** and **Primary Navy (\`#0A3E6D\`)**, supported by **Ink Black (\`#2A2728\`)**, **Dark Frost 800 (\`#587185\`)**, and **Dark Sands 800 (\`#806D48\`)**. Avoid pale washed-out backgrounds like Frost Blue 100 (\`#F4FBFC\`).
- **Official Drive assets only:** Always provide and reference the official Google Drive links inside \`references/brand-guidelines.md\` for **Logos**, **Public Sans font**, **Imageries (Curated Photos)**, and **Iconography**.
- **Anti-AI-slop rules:** Never put eyebrow tags/pills above headings, never overlay badges/tags on photos, never use \`ALL CAPS\`, and never include individual Founder profiles/names in external deliverables.
- **Signature motion:** Interactive 3-Card Leaf Row expands the hovered card (\`flex-grow: 3.4\`) and shrinks siblings (\`flex-grow: 0.55\`) with vertical titles (max 1× per page).

## Updating This Skill Manually

- **Option A (\`npx skills\`):** \`npx skills add ${PUBLIC_REPO_SLUG}\` (or \`node scripts/sync.mjs\` inside this skill folder)
- **Option B (npm CLI):** \`npx @carbonethics/brand-skill --sync\` (check only with \`--check\`)
`;
}

function writeIfChanged(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const existing = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : null;
  if (existing === content) return false;
  fs.writeFileSync(filePath, content, "utf8");
  return true;
}

function main() {
  const exporter = loadExporter();
  const referenceMd = exporter.buildBrandMarkdown().trimEnd() + "\n";
  const plainText = exporter.buildBrandPlainText().trimEnd() + "\n";
  const fullHash = sha256(referenceMd);
  const shortVersion = `sha-${fullHash.slice(0, 12)}`;

  const existingManifest = readExistingManifest(path.join(PUBLIC_SKILLS_DIR, "version.json"));
  const isUnchanged =
    existingManifest &&
    existingManifest.sha256 === fullHash &&
    existingManifest.baseUrl === BASE_URL;

  const updatedAt = isUnchanged
    ? existingManifest.updatedAt
    : new Date().toISOString();

  const manifest = {
    skillName: SKILL_NAME,
    version: shortVersion,
    sha256: fullHash,
    updatedAt,
    baseUrl: BASE_URL,
    publicRepo: `https://github.com/${PUBLIC_REPO_SLUG}`,
    files: {
      skill: `${BASE_URL}/SKILL.md`,
      reference: `${BASE_URL}/reference.md`,
      plainText: `${BASE_URL}/brand-guidelines.txt`,
      sync: `${BASE_URL}/sync.mjs`,
      version: `${BASE_URL}/version.json`,
    },
  };

  const manifestJson = JSON.stringify(manifest, null, 2) + "\n";
  const skillMd = buildThinPointerSkill(manifest);
  const syncScript = buildSyncScript();

  const outputs = [
    // Option A: Standard Agent Skills repo directory (`npx skills add ...`)
    [path.join(SKILLS_DIR, "SKILL.md"), skillMd],
    [path.join(SKILLS_DIR, "references", "brand-guidelines.md"), referenceMd],
    [path.join(SKILLS_DIR, "references", "version.json"), manifestJson],
    [path.join(SKILLS_DIR, "scripts", "sync.mjs"), syncScript],
    // Live public HTTP + raw.githubusercontent.com directory (Option B + thin pointer live fetch)
    [path.join(PUBLIC_SKILLS_DIR, "SKILL.md"), skillMd],
    [path.join(PUBLIC_SKILLS_DIR, "reference.md"), referenceMd],
    [path.join(PUBLIC_SKILLS_DIR, "brand-guidelines.txt"), plainText],
    [path.join(PUBLIC_SKILLS_DIR, "sync.mjs"), syncScript],
    [path.join(PUBLIC_SKILLS_DIR, "version.json"), manifestJson],
  ];

  let changedCount = 0;
  for (const [targetPath, content] of outputs) {
    if (writeIfChanged(targetPath, content)) {
      changedCount += 1;
    }
  }

  console.log(
    `Generated ${SKILL_NAME} (${shortVersion}) -> ${outputs.length} files (${changedCount} updated).`
  );
  console.log(`Live base URL: ${BASE_URL}`);
}

main();
