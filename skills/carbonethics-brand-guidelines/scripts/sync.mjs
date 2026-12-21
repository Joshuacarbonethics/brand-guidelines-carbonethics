#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SKILL_ROOT = path.resolve(__dirname, "..");
const LOCAL_VERSION_PATH = path.join(SKILL_ROOT, "references", "version.json");
const LOCAL_REF_PATH = path.join(SKILL_ROOT, "references", "brand-guidelines.md");
const LOCAL_SKILL_PATH = path.join(SKILL_ROOT, "SKILL.md");

const DEFAULT_BASE_URL = "https://raw.githubusercontent.com/Joshuacarbonethics/brand-guidelines-carbonethics/main/public/skills";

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
    throw new Error(`HTTP ${res.status} fetching ${url}`);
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
  ).replace(/\/+$/, "");

  const remoteManifestText = await fetchText(`${baseUrl}/version.json`);
  const remoteManifest = JSON.parse(remoteManifestText);

  if (
    !force &&
    localManifest?.sha256 &&
    localManifest.sha256 === remoteManifest.sha256
  ) {
    console.log(
      `Up to date (${remoteManifest.version}, updated ${remoteManifest.updatedAt}).`
    );
    return;
  }

  if (checkOnly) {
    console.log(
      `Update available: ${localManifest?.version || "none"} -> ${remoteManifest.version}`
    );
    process.exitCode = 2;
    return;
  }

  const [remoteSkillMd, remoteRefMd] = await Promise.all([
    fetchText(`${baseUrl}/SKILL.md`),
    fetchText(`${baseUrl}/reference.md`),
  ]);

  fs.mkdirSync(path.join(SKILL_ROOT, "references"), { recursive: true });
  fs.writeFileSync(LOCAL_SKILL_PATH, remoteSkillMd, "utf8");
  fs.writeFileSync(LOCAL_REF_PATH, remoteRefMd, "utf8");
  fs.writeFileSync(LOCAL_VERSION_PATH, JSON.stringify(remoteManifest, null, 2) + "\n", "utf8");

  console.log(
    `Synced CarbonEthics Brand Guidelines skill to ${remoteManifest.version} (${remoteManifest.updatedAt}).`
  );
}

main().catch((err) => {
  console.error(`Failed to sync CarbonEthics Brand Guidelines: ${err.message}`);
  console.error("Falling back to local snapshot at references/brand-guidelines.md.");
  process.exitCode = 1;
});
