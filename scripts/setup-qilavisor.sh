#!/usr/bin/env bash
# Install deps, configure, build, and optionally push Qilavisor branding.
# Run on Ubuntu/Debian or WSL2 from anywhere; resolves repo root from this file.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

sudo apt update
sudo apt install -y git gh build-essential ninja-build python3-venv \
  pkg-config libglib2.0-dev libpixman-1-dev libfdt-dev flex bison

gh auth status >/dev/null 2>&1 || gh auth login
gh auth setup-git

git config --global user.name >/dev/null 2>&1 || {
  read -rp "Git name: " n
  git config --global user.name "$n"
}
git config --global user.email >/dev/null 2>&1 || {
  read -rp "Git email: " e
  git config --global user.email "$e"
}

git checkout qilavisor-dev 2>/dev/null || git checkout -b qilavisor-dev

if ! grep -q 'Qilavisor, based on' system/vl.c; then
  sed -i 's/"QEMU emulator version "/"Qilavisor, based on QEMU emulator version "/' system/vl.c
  grep -q 'Qilavisor, based on' system/vl.c || { echo "Version text not found"; exit 1; }
fi

./configure --target-list=x86_64-softmmu
make -j"$(nproc)"
./build/qemu-system-x86_64 --version

git add system/vl.c QILAVISOR.md
git diff --cached --quiet || git commit -m "Add Qilavisor name and notes"
git push -u origin qilavisor-dev