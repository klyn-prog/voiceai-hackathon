export type FormState = { error?: string; ok?: string } | null;

/** First error message from a zod safeParse failure. */
export function firstError(error: { issues: { message: string }[] }): string {
  return error.issues[0]?.message ?? "Something wasn't right. Please check and try again.";
}
