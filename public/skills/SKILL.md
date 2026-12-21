---
name: carbonethics-brand-guidelines
description: Official CarbonEthics Brand Guidelines (copywriting, glossary, downloadable Google Drive links for logos, fonts, imageries, and iconography, high-contrast color palette, typography, brand architecture, and UI Elements including the 3-card leaf expand/shrink animation). Use whenever designing, writing, reviewing, or building CarbonEthics websites, UI components, decks, or documents.
---

# CarbonEthics Brand Guidelines

This skill uses a **live-sync thin pointer** backed by the official CarbonEthics Brand Guidelines repository so you always reference the latest version instead of stale rules.

- **Installed Snapshot Version:** `sha-28e6bf03e6db`
- **Last Updated:** `2026-12-21T04:44:21.063Z`
- **Live Manifest URL:** `https://raw.githubusercontent.com/Joshuacarbonethics/brand-guidelines-carbonethics/main/public/skills/version.json`
- **Live Full Reference URL:** `https://raw.githubusercontent.com/Joshuacarbonethics/brand-guidelines-carbonethics/main/public/skills/reference.md`
- **Local Offline Fallback:** `references/brand-guidelines.md`

## Step 1 — Always Load the Latest Guidelines

1. **When network access is available**, fetch `https://raw.githubusercontent.com/Joshuacarbonethics/brand-guidelines-carbonethics/main/public/skills/version.json` first.
   - If the remote `sha256` differs from `references/version.json`, fetch and follow `https://raw.githubusercontent.com/Joshuacarbonethics/brand-guidelines-carbonethics/main/public/skills/reference.md` (and when running in a shell with write access, optionally refresh the local snapshot with `node scripts/sync.mjs`).
   - If remote `sha256` matches local `references/version.json`, read `references/brand-guidelines.md` directly.
2. **If offline or network requests are unavailable**, read the bundled local snapshot `references/brand-guidelines.md`.
3. Follow the full guidelines before producing any CarbonEthics copy, design, UI code, slide deck, or document.

## Step 2 — Non-Negotiable Core Rules (Quick Check)

- **Brand name:** Always **CarbonEthics** (one word, capital C and E) or **CE**. Never `Carbon Ethics`, `carbonethics`, `Carbonethics`, or `CARBON ETHICS`.
- **Tagline (verbatim):** *"Your climate solution in blue carbon and beyond."*
- **High-contrast palette:** Majority **White (`#FDFDFD` / `#FFFFFF`)** and **Primary Navy (`#0A3E6D`)**, supported by **Ink Black (`#2A2728`)**, **Dark Frost 800 (`#587185`)**, and **Dark Sands 800 (`#806D48`)**. Avoid pale washed-out backgrounds like Frost Blue 100 (`#F4FBFC`).
- **Official Drive assets only:** Always provide and reference the official Google Drive links inside `references/brand-guidelines.md` for **Logos**, **Public Sans font**, **Imageries (Curated Photos)**, and **Iconography**.
- **Anti-AI-slop rules:** Never put eyebrow tags/pills above headings, never overlay badges/tags on photos, never use `ALL CAPS`, and never include individual Founder profiles/names in external deliverables.
- **Signature motion:** Interactive 3-Card Leaf Row expands the hovered card (`flex-grow: 3.4`) and shrinks siblings (`flex-grow: 0.55`) with vertical titles (max 1× per page).

## Updating This Skill Manually

- **Option A (`npx skills`):** `npx skills add Joshuacarbonethics/brand-guidelines-carbonethics` (or `node scripts/sync.mjs` inside this skill folder)
- **Option B (npm CLI):** `npx @carbonethics/brand-skill --sync` (check only with `--check`)
