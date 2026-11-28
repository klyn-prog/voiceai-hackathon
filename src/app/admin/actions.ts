"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin";
import { randomInviteCode } from "@/lib/crypto";
import type { FormState } from "@/lib/forms";
import { store } from "@/lib/store";

export async function createInvite(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const maxUses = z.coerce.number().int().min(1).max(500).safeParse(formData.get("maxUses"));
  if (!maxUses.success) return { error: "Uses must be a number between 1 and 500." };
  const note = String(formData.get("note") ?? "").trim().slice(0, 80) || null;
  const code = randomInviteCode();
  store().createInvite(code, note, maxUses.data);
  refresh();
  return { ok: `New code: ${code}` };
}

export async function setInviteActive(formData: FormData) {
  await requireAdmin();
  const code = String(formData.get("code") ?? "");
  const active = formData.get("active") === "true";
  store().setInviteActive(code, active);
  refresh();
}
