// Resets the demo family (Mei, P5 and Jun, P6) to a fresh state.
// Usage:  npm run seed-demo
// To use it, set DEMO_LOGIN=true in .env.local and tap "Try the demo" on the login page.
import { openDatabase } from "../src/lib/db";
import { DEMO_PIN, ensureDemoAccount } from "../src/lib/demo";
import { makeStore } from "../src/lib/store";

ensureDemoAccount(makeStore(openDatabase()), { fresh: true });
console.log(`Demo family reset. Tap "Try the demo" on the login page. Parent PIN: ${DEMO_PIN}`);
