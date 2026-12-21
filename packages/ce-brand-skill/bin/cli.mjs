#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline/promises";

const SKILL_NAME = "carbonethics-brand-guidelines";
const DEFAULT_BASE_URL =
  "https://raw.githubusercontent.com/Joshuacarbonethics/brand-guidelines-carbonethics/main/public/skills";

const AGENT_TARGETS = {
  agents: { label: "Universal / Antigravity / Codex", rel: path.join(".agents", "skills") },
  claude: { label: "Claude Code", rel: path.join(".claude", "skills") },
  cursor: { label: "Cursor", rel: path.join(".cursor", "skills") },
  github: { label: "VS Code GitHub Copilot", rel: path.join(".github", "skills") },
};

function printHelp() {
  console.log(`
CarbonEthics Brand Guidelines Skill Installer & Syncer

Usage:
  npx @carbonethics/brand-skill [options]

Options:
  --agent <name>      Target agent: agents, claude, cursor, github, or all
  -g, --global        Install into user home directory instead of current workspace
  --dir <path>        Install directly into a custom skills parent directory
  --sync              Check remote version and update only if a newer version exists
  --check             Check if local installed skill is up to date (exit 2 if outdated)
  -f, --force         Overwrite local files even when already up to date
  -y, --yes           Skip interactive prompt (uses detected folders or .agents/skills)
  --base-url <url>    Override live skills base URL (or set CE_BRAND_SKILL_BASE_URL)
  -h, --help          Show this help message
`.trim());
}

function parseArgs(argv) {
  const opts = {
    agent: null,
    global: false,
    dir: null,
    sync: false,
    check: false,
    force: false,
    yes: false,
    baseUrl: process.env.CE_BRAND_SKILL_BASE_URL || DEFAULT_BASE_URL,
    help: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") opts.help = true;
    else if (arg === "-g" || arg === "--global") opts.global = true;
    else if (arg === "--sync") opts.sync = true;
    else if (arg === "--check") opts.check = true;
    else if (arg === "-f" || arg === "--force") opts.force = true;
    else if (arg === "-y" || arg === "--yes") opts.yes = true;
    else if (arg === "--agent" && argv[i + 1]) {
      opts.agent = argv[++i].toLowerCase();
    } else if (arg.startsWith("--agent=")) {
      opts.agent = arg.slice("--agent=".length).toLowerCase();
    } else if (arg === "--dir" && argv[i + 1]) {
      opts.dir = argv[++i];
    } else if (arg.startsWith("--dir=")) {
      opts.dir = arg.slice("--dir=".length);
    } else if (arg === "--base-url" && argv[i + 1]) {
      opts.baseUrl = argv[++i];
    } else if (arg.startsWith("--base-url=")) {
      opts.baseUrl = arg.slice("--base-url=".length);
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  opts.baseUrl = opts.baseUrl.replace(/\/+$/, "");
  return opts;
}

function detectInstalledOrExistingRoots(rootDir) {
  const installed = [];
  const existingParent = [];

  for (const [key, target] of Object.entries(AGENT_TARGETS)) {
    const skillsParent = path.join(rootDir, target.rel);
    const skillDir = path.join(skillsParent, SKILL_NAME);
    if (fs.existsSync(path.join(skillDir, "SKILL.md"))) {
      installed.push(key);
    } else if (fs.existsSync(path.dirname(skillsParent))) {
      existingParent.push(key);
    }
  }

  return { installed, existingParent };
}

async function resolveTargetDirs(opts) {
  if (opts.dir) {
    return [path.resolve(opts.dir, SKILL_NAME)];
  }

  const rootDir = opts.global ? os.homedir() : process.cwd();

  if (opts.agent) {
    if (opts.agent === "all") {
      return Object.values(AGENT_TARGETS).map((t) =>
        path.join(rootDir, t.rel, SKILL_NAME)
      );
    }
    const chosen = AGENT_TARGETS[opts.agent];
    if (!chosen) {
      throw new Error(
        `Invalid --agent "${opts.agent}". Expected one of: ${Object.keys(AGENT_TARGETS).join(", ")}, all.`
      );
    }
    return [path.join(rootDir, chosen.rel, SKILL_NAME)];
  }

  const { installed, existingParent } = detectInstalledOrExistingRoots(rootDir);

  if (opts.sync || opts.check) {
    if (installed.length > 0) {
      return installed.map((k) => path.join(rootDir, AGENT_TARGETS[k].rel, SKILL_NAME));
    }
    return [path.join(rootDir, AGENT_TARGETS.agents.rel, SKILL_NAME)];
  }

  if (opts.yes || !process.stdin.isTTY) {
    const keys = installed.length > 0 ? installed : existingParent.length > 0 ? existingParent : ["agents"];
    return keys.map((k) => path.join(rootDir, AGENT_TARGETS[k].rel, SKILL_NAME));
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    console.log(`\nInstall ${SKILL_NAME} into (${opts.global ? "Global ~" : "Project"}):`);
    const entries = Object.entries(AGENT_TARGETS);
    entries.forEach(([key, target], idx) => {
      const marker = installed.includes(key) ? " [installed]" : "";
      console.log(`  ${idx + 1}. ${target.rel} (${target.label})${marker}`);
    });
    console.log(`  ${entries.length + 1}. All of the above`);

    const answer = (await rl.question("\nChoose target [1]: ")).trim();
    if (!answer || answer === "1") {
      return [path.join(rootDir, AGENT_TARGETS.agents.rel, SKILL_NAME)];
    }
    const num = Number(answer);
    if (num >= 1 && num <= entries.length) {
      const [, target] = entries[num - 1];
      return [path.join(rootDir, target.rel, SKILL_NAME)];
    }
    if (num === entries.length + 1) {
      return entries.map(([, target]) => path.join(rootDir, target.rel, SKILL_NAME));
    }
    throw new Error(`Invalid selection: ${answer}`);
  } finally {
    rl.close();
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

function readLocalManifest(skillDir) {
  const manifestPath = path.join(skillDir, "references", "version.json");
  if (!fs.existsSync(manifestPath)) return null;
  try {
    return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  } catch {
    return null;
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  const targetDirs = await resolveTargetDirs(opts);

  console.log(`Checking latest CarbonEthics Brand Guidelines from:\n  ${opts.baseUrl}`);
  const remoteManifest = JSON.parse(await fetchText(`${opts.baseUrl}/version.json`));

  if (opts.check) {
    let outdated = false;
    for (const skillDir of targetDirs) {
      const local = readLocalManifest(skillDir);
      if (local?.sha256 === remoteManifest.sha256) {
        console.log(`Up to date: ${skillDir} (${remoteManifest.version})`);
      } else {
        outdated = true;
        console.log(
          `Update available: ${skillDir} (${local?.version || "not installed"} -> ${remoteManifest.version})`
        );
      }
    }
    if (outdated) process.exitCode = 2;
    return;
  }

  const needsDownload =
    opts.force ||
    targetDirs.some((dir) => readLocalManifest(dir)?.sha256 !== remoteManifest.sha256);

  if (!needsDownload) {
    console.log(
      `Already up to date (${remoteManifest.version}, updated ${remoteManifest.updatedAt}).`
    );
    return;
  }

  const [skillMd, referenceMd, syncMjs] = await Promise.all([
    fetchText(`${opts.baseUrl}/SKILL.md`),
    fetchText(`${opts.baseUrl}/reference.md`),
    fetchText(`${opts.baseUrl}/sync.mjs`),
  ]);

  const manifestJson = JSON.stringify(remoteManifest, null, 2) + "\n";

  for (const skillDir of targetDirs) {
    const local = readLocalManifest(skillDir);
    if (!opts.force && local?.sha256 === remoteManifest.sha256) {
      console.log(`Skipped (up to date): ${skillDir}`);
      continue;
    }

    fs.mkdirSync(path.join(skillDir, "references"), { recursive: true });
    fs.mkdirSync(path.join(skillDir, "scripts"), { recursive: true });

    fs.writeFileSync(path.join(skillDir, "SKILL.md"), skillMd, "utf8");
    fs.writeFileSync(path.join(skillDir, "references", "brand-guidelines.md"), referenceMd, "utf8");
    fs.writeFileSync(path.join(skillDir, "references", "version.json"), manifestJson, "utf8");
    fs.writeFileSync(path.join(skillDir, "scripts", "sync.mjs"), syncMjs, "utf8");

    console.log(`Installed ${SKILL_NAME} (${remoteManifest.version}) -> ${skillDir}`);
  }

  console.log("\nDone! Run with --sync anytime (or `node scripts/sync.mjs` inside the skill folder) to refresh your offline snapshot.");
}

main().catch((err) => {
  console.error(`Error: ${err.message}`);
  process.exitCode = 1;
});
