import type { Persona } from "./types";
import { warm } from "./warm";

/** All examiners. To add one: create its file, then add it to this list. */
export const PERSONAS: Persona[] = [warm];

export const DEFAULT_PERSONA_ID = "warm";

export function getPersona(id: string = DEFAULT_PERSONA_ID): Persona {
  return PERSONAS.find((p) => p.id === id) ?? warm;
}

export type { ExaminerState, Persona } from "./types";
