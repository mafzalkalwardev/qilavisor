# Workflow

```mermaid
flowchart LR
  dev[Developer]
  wsl[WSL Ubuntu]
  meson[configure and make]
  bin[qemu-system-x86_64]
  ver[version banner]
  ci[GitHub Actions npm test]
  dev --> wsl
  dev --> ci
  wsl --> meson
  meson --> bin
  bin --> ver
```