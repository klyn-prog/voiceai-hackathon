"use server";

import { redirect } from "next/navigation";
import { hashPassword, verifyPassword } from "@/lib/crypto";
import { ensureDemoAccount } from "@/lib/demo";
import { env } from "@/lib/env";
import { firstError, type FormState } from "@/lib/forms";
import { endSession, startSession, unlockParentArea } from "@/lib/session";
import { store } from "@/lib/store";
import { emailSchema, passwordSchema } from "@/lib/validation";

const MAX_LOGIN_FAILURES = 5;
const LOGIN_LOCK_MINUTES = 15;
// Compared against when the email doesn't exist, so a wrong email takes as long as a wrong password.
const DUMMY_HASH = hashPassword("not-a-real-password");

export async function signUp(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = emailSchema.safeParse(formData.get("email"));
  if (!email.success) return { error: firstError(email.error) };
  const password = passwordSchema.safeParse(formData.get("password"));
  if (!password.success) return { error: firstError(password.error) };
  if (formData.get("confirm") !== password.data) return { error: "The two passwords don't match." };

  const s = store();
  if (s.findParentByEmail(email.data)) {
    return { error: "There's already an account with that email. Please log in instead." };
  }
  const id = s.createParent(email.data, hashPassword(password.data));
  await startSession(id);
  await unlockParentArea(id);
  redirect("/start");
}

export async function logIn(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = emailSchema.safeParse(formData.get("email"));
  if (!email.success) return { error: firstError(email.error) };
  const password = String(formData.get("password") ?? "");

  const s = store();
  const lockedUntil = s.loginLockedUntil(email.data);
  if (lockedUntil) {
    const mins = Math.ceil((lockedUntil - Date.now()) / 60_000);
    return { error: `Too many wrong tries. Please wait ${mins} minute${mins === 1 ? "" : "s"} and try again.` };
  }

  const parent = s.findParentByEmail(email.data);
  const ok = verifyPassword(password, parent?.password_hash ?? DUMMY_HASH) && Boolean(parent);
  if (!ok || !parent) {
    s.recordLoginFailure(email.data, MAX_LOGIN_FAILURES, LOGIN_LOCK_MINUTES);
    return { error: "That email and password don't match. Please try again." };
  }

  s.clearLoginFailures(email.data);
  await startSession(parent.id);
  // They just typed their password, so the parent area starts unlocked.
  await unlockParentArea(parent.id);
  redirect("/start");
}

/** Logs straight in to the demo family, with no email or password. Only works when DEMO_LOGIN=true. */
export async function demoLogin() {
  if (!env.demoLogin()) redirect("/login");
  const id = ensureDemoAccount(store());
  await startSession(id);
  redirect("/play");
}

export async function signOut() {
  await endSession();
  redirect("/");
}
