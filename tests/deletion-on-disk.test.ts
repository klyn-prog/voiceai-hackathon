import { readFileSync, rmSync, mkdtempSync, existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { expect, it } from "vitest";
import { openDatabase } from "@/lib/db";
import { makeStore } from "@/lib/store";
it("leaves no trace on disk", () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "cc-"));
  const file = path.join(dir, "t.db");
  const s = makeStore(openDatabase(file));
  const id = s.createParent("secret.parent@example.com", "h");
  s.addChild(id, { nickname: "Zephyrine", level: "P5", avatar: "coral" });
  s.deleteParent(id);
  for (const f of [file, file + "-wal"]) if (existsSync(f)) {
    const bytes = readFileSync(f).toString("latin1");
    expect(bytes.includes("secret.parent")).toBe(false);
    expect(bytes.includes("Zephyrine")).toBe(false);
  }
  rmSync(dir, { recursive: true });
});
