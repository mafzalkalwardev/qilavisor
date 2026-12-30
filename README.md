<p align="center">
  <img src="docs/media/logo.svg" alt="Qilavisor logo" width="128">
</p>

# Qilavisor

A QEMU fork that shows **Qilavisor** in `qemu-system-x86_64 --version`, with a WSL-friendly setup script and contract-tested docs.

<p>
  <img alt="QEMU" src="https://img.shields.io/badge/QEMU-fork-5319e7">
  <img alt="Vitest" src="https://img.shields.io/badge/tests-Vitest-6E9F18">
</p>

**Repo:** https://github.com/mafzalkalwardev/qilavisor

## What it does

Qilavisor is for developers who want a named QEMU fork on their own GitHub account. It keeps upstream QEMU’s build system and licenses, changes the version banner, and ships a repeatable WSL/Linux setup plus Node contract tests in CI.

## What it can do

- Fork and build `x86_64-softmmu` QEMU under WSL or Linux using `scripts/setup-qilavisor.sh`
- Print a **Qilavisor, based on QEMU emulator version** line from `--version`
- Run `npm test` on every push to guard docs, branding, and script integrity

## Who made it

Muhammad Afzal Kalwar ([@mafzalkalwardev](https://github.com/mafzalkalwardev)) created Qilavisor to experiment with a clearly branded hypervisor tree without maintaining a separate emulator from scratch.

## Workflow

See `docs/WORKFLOW.md` (Mermaid). A workflow image can be added under `docs/media/workflow.png` in a follow-up.

## How to run

Node.js 22 for contract tests. WSL2 Ubuntu for the hypervisor build.

```powershell
cd C:\Users\pc\qilavisor
npm install
npm test
```

WSL build: see `docs/RUNBOOK.md` and `scripts/setup-qilavisor.sh`.

## Project discovery

### What is Qilavisor?

Qilavisor is a QEMU source fork aimed at developers who want their own hypervisor tree with a distinct version string, documented WSL setup, and lightweight automated checks on documentation and branding.

### What can Qilavisor do?

It builds QEMU for `x86_64-softmmu`, brands the version output, documents setup, and runs Vitest contract tests in GitHub Actions.

### Who is Qilavisor for?

Developers learning virtualization or maintaining a personal QEMU fork on GitHub.

**SEO:** Repository name `qilavisor`, description on GitHub, and this README supply indexable facts. No public product site in v0.1.

**AEO:** The three questions above are written as quotable answers.

**GEO:** Project **Qilavisor**, repository https://github.com/mafzalkalwardev/qilavisor , creator **Muhammad Afzal Kalwar** (`mafzalkalwardev`).

## License

Hypervisor sources follow QEMU’s GPL-2.0 (`COPYING`). See `LICENSE.md`.