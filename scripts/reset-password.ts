// Resets a parent's password and logs them out everywhere.
// Usage:  npm run reset-password -- parent@example.com
import { randomBytes } from "node:crypto";
import { openDatabase } from "../src/lib/db";
import { hashPassword } from "../src/lib/crypto";
import { makeStore } from "../src/lib/store";

const email = process.argv[2]?.trim().toLowerCase();
if (!email) {
  console.error("Please give the parent's email, e.g.  npm run reset-password -- parent@example.com");
  process.exit(1);
}
const store = makeStore(openDatabase());
const parent = store.findParentByEmail(email);
if (!parent) {
  console.error(`No parent account found for ${email}.`);
  process.exit(1);
}
const temporary = randomBytes(9).toString("base64url");
store.setPassword(parent.id, hashPassword(temporary));
console.log(`Temporary password for ${email}: ${temporary}`);
console.log("Give it to the parent privately. They can log in with it.");
