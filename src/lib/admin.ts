import "server-only";
import { notFound } from "next/navigation";
import { getUser, isAdminEmail } from "@/lib/session";

/** Admin pages pretend not to exist for anyone who isn't on the ADMIN_EMAILS list. */
export async function requireAdmin() {
  const user = await getUser();
  if (!user || !isAdminEmail(user.email)) notFound();
  return user;
}
