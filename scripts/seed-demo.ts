// Creates (or re-creates) a ready-to-use demo parent account for testing:
// consent already given, a parent PIN set, and two children (Mei, P5 and Jun, P6).
// Usage:  npm run seed-demo
// The login details are written to data/demo-account.txt (never uploaded to GitHub).
import { randomBytes, randomInt } from "node:crypto";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { appConfig } from "../src/config/app";
import { openDatabase } from "../src/lib/db";
import { hashPassword, hashPin } from "../src/lib/crypto";
import { makeStore } from "../src/lib/store";
import { pinSchema } from "../src/lib/validation";

const EMAIL = "demo.parent@example.com";

const store = makeStore(openDatabase());

const existing = store.findParentByEmail(EMAIL);
if (existing) store.deleteParent(existing.id);

const password = `demo-${randomBytes(6).toString("base64url")}`;
let pin: string;
do {
  pin = String(randomInt(0, 10_000)).padStart(appConfig.pin.length, "0");
} while (!pinSchema.safeParse(pin).success);

const id = store.createParent(EMAIL, hashPassword(password));
store.recordConsent(id, appConfig.consentVersion, { guardian: true, voice: true, ai: true, privacy: true });
store.setPinHash(id, hashPin(pin));
store.addChild(id, { nickname: "Mei", level: "P5", avatar: "teal" });
store.addChild(id, { nickname: "Jun", level: "P6", avatar: "sun" });

const file = path.join(process.cwd(), "data", "demo-account.txt");
writeFileSync(
  file,
  `ChitChamp demo account (for testing only)

Email:       ${EMAIL}
Password:    ${password}
Parent PIN:  ${pin}
Children:    Mei (P5), Jun (P6)

Run "npm run seed-demo" again any time to reset it to fresh.
`,
  { mode: 0o600 },
);
console.log(`Demo account ready. Login details saved to ${file}`);
