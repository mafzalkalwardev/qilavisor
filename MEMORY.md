# Memory

## Decisions

- 2026-12-29 — Project name qilavisor — QEMU fork with a distinct version banner.
- 2026-12-29 — Repo root on disk is `C:\Users\pc\qilavisor` (not only `Projects/`) because `gh repo fork --clone` landed there during setup.
- 2026-12-29 — License — retain QEMU GPL-2.0 (`COPYING`); `LICENSE.md` points readers there.
- 2026-12-29 — Launch-project type `cli` — primary artifact is `qemu-system-x86_64`; no web UI in v0.1.

## Stack

- QEMU / Meson / GCC — upstream hypervisor build (WSL2 or Linux).
- Node 22 + Vitest — contract tests for docs, scripts, and branding strings.
- GitHub Actions — `npm ci` + `npm test` on push.

## Paid later

- Windows MSVC QEMU build farm — not required for WSL-first workflow.
- Custom domain or GitHub Pages site — v0.1 is repo + runbook only.