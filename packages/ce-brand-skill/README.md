# CarbonEthics Brand Guidelines Skill (`@carbonethics/brand-skill`)

Installs and keeps up to date the official **CarbonEthics Brand Guidelines** agent skill (`carbonethics-brand-guidelines`) across VS Code, Antigravity, Claude Code, Cursor, and GitHub Copilot.

Both **Option A (`npx skills`)** and **Option B (this npm CLI)** install the exact same folder layout and share the same live public source (currently bridged through the public repo `Joshuacarbonethics/brand-guidelines-carbonethics` while `CarbonEthics/ce_brand_guideline` remains private):

```text
<skills-folder>/carbonethics-brand-guidelines/
  ├── SKILL.md                        # Thin pointer + live-sync instructions + core rules
  ├── references/
  │   ├── brand-guidelines.md         # Full offline snapshot from buildBrandMarkdown()
  │   └── version.json                # SHA-256 content hash & updatedAt manifest
  └── scripts/
      └── sync.mjs                    # Zero-dependency updater script
```

## Option A — `npx skills` (No npm publish required)

```bash
npx skills add Joshuacarbonethics/brand-guidelines-carbonethics
```

## Option B — Custom npm CLI (`@carbonethics/brand-skill`)

### Run locally from this repo
```bash
node packages/ce-brand-skill/bin/cli.mjs
node packages/ce-brand-skill/bin/cli.mjs --yes --agent agents
node packages/ce-brand-skill/bin/cli.mjs --sync
node packages/ce-brand-skill/bin/cli.mjs --check
```

### Run via `npx` once published to npm
```bash
npx @carbonethics/brand-skill
npx @carbonethics/brand-skill --global
npx @carbonethics/brand-skill --agent all --yes
npx @carbonethics/brand-skill --sync
```

### Publishing to npm (One-Time Setup)
```bash
cd packages/ce-brand-skill
npm login
npm publish --access public
```
*(If you do not own the `@carbonethics` npm org scope, change `"name"` in `package.json` to your own scope such as `"@joshuacarbonethics/brand-skill"` or an unscoped name like `"carbonethics-brand-skill"` before publishing.)*

Because the CLI downloads `SKILL.md`, `reference.md`, `sync.mjs`, and `version.json` live at runtime, **you do NOT need to republish the npm package** when brand guidelines content changes.

## Automatic Updates (Zero Manual Skill Editing)

1. Edit `src/config/designTokens.ts` or `src/features/brand-guidelines/utils/brandContextExporter.ts`.
2. Every `npm run build` (`prebuild`) and every push to `main` (`.github/workflows/sync-skill.yml`) automatically runs `scripts/generate-skill.mjs`, updating `skills/` and `public/skills/` plus `version.json` (SHA-256 hash).
3. Installed skills use a **thin pointer `SKILL.md`**: agents with network access check `version.json` and read the latest `reference.md` automatically, falling back to the local snapshot when offline.

## Switching to a Custom Domain Later

When the web app is deployed on a permanent domain (e.g., `https://brand.carbonethics.co`), either:
- Set `CE_BRAND_SKILL_BASE_URL=https://brand.carbonethics.co/skills` when building or running the CLI, or
- Update `DEFAULT_BASE_URL` in `scripts/generate-skill.mjs` and `packages/ce-brand-skill/bin/cli.mjs`, then run `npm run generate:skill`.
