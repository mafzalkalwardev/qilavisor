# Run

## Requirements

- Windows 11 with **WSL2** and an Ubuntu distro, or native Linux
- ~10 GB disk for a full QEMU tree and build
- `gh` authenticated to GitHub (`gh auth status`)

## Setup

```bash
# In WSL as root or a sudo user:
export DEBIAN_FRONTEND=noninteractive
bash scripts/setup-qilavisor.sh
```

The script installs build deps, ensures the fork is present, checks out `qilavisor-dev`, applies branding, configures for `x86_64-softmmu`, builds, and pushes when git changes exist.

On Windows, clone is at `/mnt/c/Users/pc/qilavisor` when the repo lives on the C: drive.

## Develop

- Product branch: `qilavisor-dev`
- Upstream: `upstream` remote → `qemu/qemu`
- Contract tests on Windows (no compile):

```powershell
cd C:\Users\pc\qilavisor
npm install
npm test
```

## Test

- `npm test` — Vitest contract tests
- WSL: `make check` or targeted QEMU tests when you change hypervisor code (heavy; not in CI v0.1)

## Build

WSL from repo root after `./configure --target-list=x86_64-softmmu`:

```bash
make -j"$(nproc)"
./build/qemu-system-x86_64 --version
```

Expect a line starting with `Qilavisor, based on QEMU emulator version`.

## Deploy

v0.1 has no hosted service. Deploy the binary to machines you control, or package with your own pipeline.

## Environment

No `.env` for QEMU. For fork setup, `GH_TOKEN` or `gh auth login` is required in WSL when pushing.