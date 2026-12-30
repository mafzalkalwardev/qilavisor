# Contributing

- Read `PRD.md` and `AGENTS.md`.
- Branch from `qilavisor-dev` for product changes; `master` tracks upstream QEMU.
- Conventional commits (`docs:`, `feat:`, `fix:`, `chore:`).
- `npm test` passes before a pull request.
- Hypervisor changes must build in WSL/Linux per `docs/RUNBOOK.md` when they touch C sources.