import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function read(rel: string): string {
  return readFileSync(path.join(root, rel), "utf8");
}

describe("qilavisor launch contract", () => {
  it("ships required launch-project docs", () => {
    for (const file of [
      "PRD.md",
      "AGENTS.md",
      "MEMORY.md",
      "SKILLS.md",
      "LICENSE.md",
      "SECURITY.md",
      "CONTRIBUTING.md",
      "CHANGELOG.md",
      "QILAVISOR.md",
      "PROJECT_STATUS.md",
      "docs/RUNBOOK.md",
      "docs/ARCHITECTURE.md",
      "docs/WORKFLOW.md",
    ]) {
      expect(existsSync(path.join(root, file)), file).toBe(true);
    }
  });

  it("brands the version banner in system/vl.c", () => {
    const vl = read("system/vl.c");
    expect(vl).toContain("Qilavisor, based on QEMU emulator version");
  });

  it("setup script resolves repo root and does not typo the directory name", () => {
    const script = read("scripts/setup-qilavisor.sh");
    expect(script).toContain('ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"');
    expect(script).not.toMatch(/cd qilaviso/);
  });

  it("documents GPL rather than MIT for hypervisor sources", () => {
    expect(read("LICENSE.md")).toMatch(/GPL|COPYING/i);
  });
});