// An examiner "persona" is just settings. Add a new file in this folder (e.g. brisk.ts)
// to add an examiner — no other code changes needed.

export type ExaminerState = "idle" | "listening" | "thinking" | "speaking";

export type PersonaArt =
  /** Built-in placeholder drawing (SVG), with colours you can change. */
  | { kind: "svg"; palette: { cardigan: string; cardiganDark: string; skin: string; hair: string; glasses: string } }
  /** Later: an animated Rive file from an illustrator, with one animation state per ExaminerState. */
  | { kind: "rive"; src: string; stateMachine: string };

export type Persona = {
  id: string;
  name: string;
  /** Short line shown to the child before the conversation. */
  intro: string;
  /** Inworld voice ID (filled in during Phase 3 after designing the voice). */
  voiceId: string;
  /** Instructions for the AI examiner (finalised in Phase 3). */
  systemPrompt: string;
  /** Separate, friendlier instructions for the Story Vault interviewer. */
  storyChatPrompt: string;
  turnTaking: {
    /** How long a pause (ms) counts as "the child has finished speaking". */
    endOfTurnSilenceMs: number;
    /** Soft listening sounds like "mm-hm" — used sparingly. */
    backchannels: string[];
    backchannelChance: number;
  };
  art: PersonaArt;
  /** Locked personas (e.g. a future "boss" examiner) stay hidden until unlocked. */
  unlockedByDefault: boolean;
};
