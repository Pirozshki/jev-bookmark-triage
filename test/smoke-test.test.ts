import { describe, it, expect } from "vitest";
import { execFileSync } from "node:child_process";

describe("smoke:real script", () => {
  it("exits cleanly when TYPESAFE_API_KEY is unset", () => {
    const env = { ...process.env };
    delete env.TYPESAFE_API_KEY;

    const stdout = execFileSync("npm", ["run", "--silent", "smoke:real"], {
      env,
      encoding: "utf8",
    });

    expect(stdout).toContain("TYPESAFE_API_KEY not set");
  });
});
