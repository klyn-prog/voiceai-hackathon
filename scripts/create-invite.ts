// Creates an invite code from the terminal (the same as the button on /admin).
// Usage:  npm run create-invite -- 3 "Tan family"     (3 uses, optional note)
import { openDatabase } from "../src/lib/db";
import { randomInviteCode } from "../src/lib/crypto";
import { makeStore } from "../src/lib/store";

const uses = Number(process.argv[2] ?? 1);
if (!Number.isInteger(uses) || uses < 1 || uses > 500) {
  console.error("Uses must be a whole number from 1 to 500.");
  process.exit(1);
}
const note = process.argv[3]?.slice(0, 80) ?? null;
const code = randomInviteCode();
makeStore(openDatabase()).createInvite(code, note, uses);
console.log(`Invite code: ${code}  (${uses} use${uses === 1 ? "" : "s"})`);
