import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function collectSourceFiles(dir: string): string[] {
  const entries = readdirSync(dir);
  const files: string[] = [];
  for (const entry of entries) {
    if (entry === "node_modules" || entry === ".next") continue;
    const full = path.join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      files.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx|mjs|js|jsx)$/.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

describe("eslint-disable for no-explicit-any", () => {
  it("must not appear in source; use invalid-sdk-response helper instead", () => {
    const offenders = collectSourceFiles(root).flatMap((file) => {
      const text = readFileSync(file, "utf8");
      if (/eslint-disable(?:-next-line)?[^\n]*@typescript-eslint\/no-explicit-any/.test(text)) {
        return [path.relative(root, file)];
      }
      return [];
    });

    expect(offenders).toEqual([]);
  });
});
