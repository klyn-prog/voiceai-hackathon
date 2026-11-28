import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { appConfig } from "@/config/app";
import { newSessionToken, sha256, sign, unsign } from "@/lib/crypto";
import { env } from "@/lib/env";
import { store, type Child } from "@/lib/store";

export type { Child };

export const SESSION_COOKIE = "cc_session";
const CHILD_COOKIE = "cc_child";
const PARENT_COOKIE = "cc_parent";
const SESSION_DAYS = 30;

const cookieBase = {
  httpOnly: true,
  // Only "secure" (https-only) when we're served over https. A local Wi-Fi link is plain http.
  secure: env.cookieSecure(),
  sameSite: "lax" as const,
  path: "/",
};

export type CurrentUser = { id: string; email: string };

// ---------- Login sessions ----------

export async function startSession(parentId: string) {
  const token = newSessionToken();
  store().createSession(sha256(token), parentId, SESSION_DAYS);
  (await cookies()).set(SESSION_COOKIE, token, { ...cookieBase, maxAge: SESSION_DAYS * 86_400 });
}

export async function endSession() {
  const store_ = store();
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) store_.deleteSession(sha256(token));
  await clearAllAppCookies();
}

/** The logged-in parent, checked against the database. Null if logged out. */
export async function getUser(): Promise<CurrentUser | null> {
  // Database reads must happen when the page is requested, never ahead of time.
  await connection();
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = store().findSession(sha256(token));
  return session ? { id: session.parent_id, email: session.email } : null;
}

export async function requireUser(): Promise<CurrentUser> {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}

// ---------- Account & setup steps ----------

export type Account = {
  user: CurrentUser;
  hasConsented: boolean;
  hasPin: boolean;
  children: Child[];
};

export async function getAccount(): Promise<Account> {
  const user = await requireUser();
  const s = store();
  const parent = s.findParentById(user.id);
  return {
    user,
    hasConsented: parent?.consent_version === appConfig.consentVersion,
    hasPin: Boolean(s.getPinState(user.id)?.pin_hash),
    children: s.listChildren(user.id),
  };
}

/** Where a logged-in parent should go next, based on how far through setup they are. */
export function nextSetupStep(account: Account): string | null {
  if (!account.hasConsented) return "/parent/consent";
  if (!account.hasPin) return "/parent/pin";
  if (account.children.length === 0) return "/parent/children/new";
  return null;
}

export async function requireSetupComplete(): Promise<Account> {
  const account = await getAccount();
  const step = nextSetupStep(account);
  if (step) redirect(step);
  return account;
}

// ---------- Parent area unlock (PIN) ----------

export async function unlockParentArea(userId: string) {
  const expires = Date.now() + appConfig.pin.unlockMinutes * 60_000;
  (await cookies()).set(PARENT_COOKIE, sign(env.appSecret(), [userId, String(expires)]), {
    ...cookieBase,
    maxAge: appConfig.pin.unlockMinutes * 60,
  });
}

export async function lockParentArea() {
  (await cookies()).delete(PARENT_COOKIE);
}

export async function isParentAreaUnlocked(userId: string): Promise<boolean> {
  const parts = unsign(env.appSecret(), (await cookies()).get(PARENT_COOKIE)?.value, 2);
  if (!parts) return false;
  const [id, expires] = parts;
  return id === userId && Number(expires) > Date.now();
}

/** Use at the top of every parent-area page and action. */
export async function requireParentUnlocked(): Promise<Account> {
  const account = await getAccount();
  if (!(await isParentAreaUnlocked(account.user.id))) {
    // First-time setup doesn't need the PIN (there isn't one yet).
    if (!account.hasPin) return account;
    redirect("/parent/unlock");
  }
  return account;
}

// ---------- Child mode ----------

export async function enterChildMode(userId: string, childId: string) {
  (await cookies()).set(CHILD_COOKIE, sign(env.appSecret(), [userId, childId]), {
    ...cookieBase,
    maxAge: 60 * 60 * 24 * 180,
  });
  await lockParentArea();
}

export async function leaveChildMode() {
  (await cookies()).delete(CHILD_COOKIE);
}

/** The child currently practising. Re-checks that the child belongs to this parent. */
export async function getActiveChild(): Promise<{ account: Account; child: Child } | null> {
  const account = await requireSetupComplete();
  const parts = unsign(env.appSecret(), (await cookies()).get(CHILD_COOKIE)?.value, 2);
  if (!parts || parts[0] !== account.user.id) return null;
  const child = account.children.find((c) => c.id === parts[1]);
  return child ? { account, child } : null;
}

export async function clearAllAppCookies() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  jar.delete(CHILD_COOKIE);
  jar.delete(PARENT_COOKIE);
}

export function isAdminEmail(email: string | null | undefined): boolean {
  return Boolean(email) && env.adminEmails().includes(email!.toLowerCase());
}
