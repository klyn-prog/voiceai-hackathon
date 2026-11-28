import type { Persona } from "./types";

export const warm: Persona = {
  id: "warm",
  name: "Mrs Lim",
  intro: "Hello! I'm Mrs Lim. Take your time — there are no wrong answers, I just want to hear your ideas.",
  voiceId: "TODO-phase-3",
  systemPrompt: "TODO-phase-3: warm, encouraging PSLE oral examiner. Adaptive follow-ups. Never asks for personal details.",
  storyChatPrompt: "TODO-phase-4: friendly interviewer helping the child recall real experiences. Never invents details.",
  turnTaking: {
    endOfTurnSilenceMs: 1200,
    backchannels: ["Mm-hm.", "I see.", "Okay."],
    backchannelChance: 0.2,
  },
  art: {
    kind: "svg",
    palette: {
      cardigan: "#f26b4f",
      cardiganDark: "#c94f37",
      skin: "#c98e6b",
      hair: "#2b2220",
      glasses: "#3a2f2b",
    },
  },
  unlockedByDefault: true,
};
