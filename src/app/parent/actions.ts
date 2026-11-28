"use server";

import { redirect } from "next/navigation";
import { appConfig } from "@/config/app";
import { hashPin, verifyPin } from "@/lib/crypto";
import { env } from "@/lib/env";
import { firstError, type FormState } from "@/lib/forms";
import {
  endSession,
  enterChildMode,
  leaveChildMode,
  lockParentArea,
  requireParentUnlocked,
  requireSetupComplete,
  requireUser,
  unlockParentArea,
} from "@/lib/session";
import { store } from "@/lib/store";
import { avatarSchema, inviteCodeSchema, levelSchema, nicknameSchema, pinSchema } from "@/lib/validation";

const CONSENT_ITEMS = ["guardian", "voice", "ai", "privacy"] as const;

export async function giveConsent(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  for (const item of CONSENT_ITEMS) {
    if (formData.get(item) !== "on") return { error: "Please tick all four boxes to continue." };
  }

  const s = store();
  const isNew = !s.hasEverConsented(user.id);
  let invite: string | null = null;
  if (isNew && env.inviteCodesRequired()) {
    const code = inviteCodeSchema.safeParse(formData.get("invite"));
    if (!code.success) return { error: "Please enter your invite code." };
    invite = code.data;
  }

  const ok = s.transaction(() => {
    if (invite && !s.redeemInvite(invite)) return false;
    s.recordConsent(user.id, appConfig.consentVersion, Object.fromEntries(CONSENT_ITEMS.map((i) => [i, true])));
    return true;
  });
  if (!ok) return { error: "That invite code isn't valid or has already been used." };
  redirect("/start");
}

export async function setPin(_prev: FormState, formData: FormData): Promise<FormState> {
  const account = await requireParentUnlocked();
  if (!account.hasConsented) redirect("/parent/consent");

  const pin = pinSchema.safeParse(formData.get("pin"));
  if (!pin.success) return { error: firstError(pin.error) };
  if (formData.get("confirm") !== pin.data) return { error: "The two PINs don't match. Please try again." };

  store().setPinHash(account.user.id, hashPin(pin.data));
  await unlockParentArea(account.user.id);
  redirect(formData.get("from") === "settings" ? "/parent?saved=pin" : "/start");
}

export async function unlockWithPin(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const s = store();
  const secret = s.getPinState(user.id);
  if (!secret?.pin_hash) redirect("/start");

  if (secret.locked_until && secret.locked_until > Date.now()) {
    const mins = Math.ceil((secret.locked_until - Date.now()) / 60_000);
    return { error: `Too many tries. Please wait ${mins} minute${mins === 1 ? "" : "s"}, or log out and log in again.` };
  }

  if (verifyPin(String(formData.get("pin") ?? ""), secret.pin_hash)) {
    s.setPinAttempts(user.id, 0, null);
    await unlockParentArea(user.id);
    redirect("/parent");
  }

  const attempts = secret.failed_attempts + 1;
  const lock = attempts >= appConfig.pin.maxFailedAttempts;
  s.setPinAttempts(user.id, lock ? 0 : attempts, lock ? Date.now() + appConfig.pin.lockMinutes * 60_000 : null);
  if (lock) return { error: `Too many tries. The parent area is locked for ${appConfig.pin.lockMinutes} minutes.` };
  const left = appConfig.pin.maxFailedAttempts - attempts;
  return { error: `That PIN isn't right. ${left} ${left === 1 ? "try" : "tries"} left.` };
}

export async function addChild(_prev: FormState, formData: FormData): Promise<FormState> {
  const account = await requireParentUnlocked();
  if (!account.hasConsented) redirect("/parent/consent");
  if (account.children.length >= appConfig.maxChildrenPerParent) {
    return { error: `You can add up to ${appConfig.maxChildrenPerParent} children.` };
  }
  const nickname = nicknameSchema.safeParse(formData.get("nickname"));
  if (!nickname.success) return { error: firstError(nickname.error) };
  const level = levelSchema.safeParse(formData.get("level"));
  if (!level.success) return { error: firstError(level.error) };
  const avatar = avatarSchema.safeParse(formData.get("avatar") ?? "coral");

  store().addChild(account.user.id, {
    nickname: nickname.data,
    level: level.data,
    avatar: avatar.success ? avatar.data : "coral",
  });
  redirect(account.hasPin ? "/parent?saved=child" : "/start");
}

/** Really deletes the child and (through the database's cascade rules) everything linked to them. */
export async function deleteChild(_prev: FormState, formData: FormData): Promise<FormState> {
  const account = await requireParentUnlocked();
  if (formData.get("confirm") !== "on") return { error: "Please tick the box to confirm." };
  const childId = String(formData.get("childId") ?? "");
  if (!store().deleteChild(account.user.id, childId)) {
    return { error: "We couldn't delete that profile. Please try again." };
  }
  await leaveChildMode();
  redirect("/parent?saved=deleted");
}

/** Deletes the parent. The database cascade removes every child and all their data. */
export async function deleteAccount(_prev: FormState, formData: FormData): Promise<FormState> {
  const account = await requireParentUnlocked();
  if (String(formData.get("confirm") ?? "").trim().toUpperCase() !== "DELETE") {
    return { error: "Please type DELETE to confirm." };
  }
  if (!store().deleteParent(account.user.id)) return { error: "We couldn't delete your account. Please try again." };
  await endSession();
  redirect("/goodbye");
}

export async function chooseChild(formData: FormData) {
  const account = await requireSetupComplete();
  const childId = String(formData.get("childId") ?? "");
  if (!account.children.some((c) => c.id === childId)) redirect("/play");
  await enterChildMode(account.user.id, childId);
  redirect("/home");
}

export async function switchPlayer() {
  await leaveChildMode();
  redirect("/play");
}

export async function leaveParentArea() {
  await lockParentArea();
  redirect("/play");
}
