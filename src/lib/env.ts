import "server-only";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing setting ${name} in .env.local. See README.md → "Settings and secret keys".`);
  return value;
}

export const env = {
  appSecret: () => {
    const s = required("APP_SECRET");
    if (s.length < 32) throw new Error("APP_SECRET must be at least 32 characters.");
    return s;
  },
  /** Set COOKIE_SECURE=true once the app is served over https. */
  cookieSecure: () => process.env.COOKIE_SECURE === "true",
  /** Shows a "Try the demo" button that skips login. For local testing and judges only. */
  demoLogin: () => process.env.DEMO_LOGIN === "true",
  inviteCodesRequired: () => process.env.INVITE_CODES_REQUIRED === "true",
  /** Inworld "Realtime-only" API key (Base64 credential). Server only, never sent to the browser. */
  inworldApiKey: () => process.env.INWORLD_API_KEY?.trim() || null,
  /** Mrs Lim's designed voice ID. Falls back to Inworld's built-in "Olivia". */
  inworldVoice: () => process.env.INWORLD_VOICE_ID?.trim() || "Olivia",
  /** Optional: which LLM Inworld uses for the examiner. Empty = Inworld's default. */
  inworldModel: () => process.env.INWORLD_LLM_MODEL?.trim() || null,
  adminEmails: () =>
    (process.env.ADMIN_EMAILS ?? "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean),
};
