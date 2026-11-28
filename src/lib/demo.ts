import "server-only";
import { randomBytes } from "node:crypto";
import { appConfig } from "@/config/app";
import { hashPassword, hashPin } from "@/lib/crypto";
import type { Store } from "@/lib/store";

// A ready-made demo family for trying ChitChamp without signing up.
// Only reachable when DEMO_LOGIN=true in .env.local.

export const DEMO_EMAIL = "demo.parent@example.com";
/** Shown on screen in demo mode, so testers can open the parent area. */
export const DEMO_PIN = "2468";

/** Creates the demo family if it doesn't exist (or `fresh` = start over). Returns its id. */
export function ensureDemoAccount(store: Store, { fresh = false } = {}): string {
  const existing = store.findParentByEmail(DEMO_EMAIL);
  if (existing && !fresh) {
    // Make sure it is fully set up even if someone deleted the children.
    if (store.listChildren(existing.id).length === 0) addDemoChildren(store, existing.id);
    store.setPinHash(existing.id, hashPin(DEMO_PIN));
    return existing.id;
  }
  if (existing) store.deleteParent(existing.id);

  // Nobody logs in to the demo with a password, so it gets a random one.
  const id = store.createParent(DEMO_EMAIL, hashPassword(randomBytes(24).toString("base64url")));
  store.recordConsent(id, appConfig.consentVersion, { guardian: true, voice: true, ai: true, privacy: true });
  store.setPinHash(id, hashPin(DEMO_PIN));
  addDemoChildren(store, id);
  return id;
}

function addDemoChildren(store: Store, id: string) {
  store.addChild(id, { nickname: "Mei", level: "P5", avatar: "teal" });
  store.addChild(id, { nickname: "Jun", level: "P6", avatar: "sun" });
}
