# Architecture

Qilavisor is a **QEMU source tree** with a small branding layer and launch-project automation.

## Runtime

- **Build:** Meson + Ninja (via `./configure` and `make`) on Linux or WSL2.
- **Binary:** `build/qemu-system-x86_64` (x86_64-softmmu target in v0.1).
- **Version banner:** `version()` in `system/vl.c`.

## Automation (Node)

- `package.json` — Vitest contract tests only; does not compile QEMU on Windows.
- `tests/` — Asserts docs, script integrity, and the branding string in `system/vl.c`.
- `.github/workflows/test.yml` — Runs `npm test` on Ubuntu.

## Data

No application database. QEMU disk images and VMs are operator-managed outside this repo.

## Tests

- **CI:** `npm test` (Vitest).
- **Manual:** WSL build per `docs/RUNBOOK.md`, then `./build/qemu-system-x86_64 --version`.