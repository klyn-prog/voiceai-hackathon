// ChitChamp settings. Change numbers here; no other code needs to change.

export const appConfig = {
  name: "ChitChamp",
  tagline: "Practise PSLE Oral with a friendly AI examiner",

  /** Bump this when the consent wording changes, so parents are asked again. */
  consentVersion: "2026-11-v1",

  maxChildrenPerParent: 4,

  pin: {
    length: 4,
    maxFailedAttempts: 5,
    lockMinutes: 15,
    /** How long the parent area stays unlocked after entering the PIN. */
    unlockMinutes: 15,
  },

  // Used from Phase 3 onwards.
  drill: {
    prepSeconds: 5 * 60,
    amberWarningSeconds: 60,
    minExchanges: 3,
    maxExchanges: 5,
  },

  limits: {
    voiceMinutesPerChildPerDay: 15,
    dailyBudgetSgd: 5,
  },
} as const;
