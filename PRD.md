# PRD — qilavisor

## Problem

You want a personal QEMU fork with a clear name and version banner, without reimplementing the hypervisor. Setting up the fork, build deps, and first branding change should be repeatable on Linux or WSL2.

## Users

- You, building and experimenting on a laptop with WSL2
- Future contributors who need a short path from clone to `qemu-system-x86_64 --version`

## Stories

- As a developer, I want a forked repo on my GitHub account, so that I can push branding and experiments without touching upstream QEMU directly.
- As a developer, I want `qemu-system-x86_64 --version` to say Qilavisor, so that I can tell my build apart from stock QEMU.
- As a developer, I want a documented WSL/Linux setup script, so that I can rebuild after a clean machine.
- As a maintainer, I want contract tests on docs and branding, so that CI catches accidental regressions before merge.

## Non-goals

- Replacing QEMU’s build system with Node or Cargo
- Shipping Windows-native MSVC builds in v0.1
- Competing with upstream QEMU feature parity
- npm publish of Qilavisor as a package

## Success

- Public GitHub repo `mafzalkalwardev/qilavisor` with description and topics
- Branch `qilavisor-dev` holds branding + launch docs
- `npm test` passes in CI (contract tests)
- WSL build documented; binary prints Qilavisor in `--version` when built

## Constraints

Free tools only unless listed under Paid later in `MEMORY.md`. Keep QEMU `COPYING` and upstream licenses intact.

## Acceptance criteria

- [ ] `system/vl.c` prints `Qilavisor, based on QEMU emulator version` in `version()`
- [ ] `QILAVISOR.md`, `docs/RUNBOOK.md`, and `PRD.md` exist and match this product
- [ ] `npm test` passes locally and in GitHub Actions
- [ ] `scripts/setup-qilavisor.sh` has no path typos and completes on a fresh WSL Ubuntu as root
- [ ] Issues from vertical slices exist with `ready-for-agent` / `ready-for-human` labels where appropriate