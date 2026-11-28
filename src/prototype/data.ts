// FAKE DATA for the Phase 2 clickable prototype. Nothing here is real or saved.
import type { StoryCardData } from "@/components/ds/story-card";
import type { SceneId } from "@/components/art/sg-scenes";
import type { ThemeId } from "@/config/themes";

export const fakeChild = {
  nickname: "Mei",
  level: 4,
  xp: 340,
  xpForNext: 500,
  streakDays: 5,
  minutesToday: 6,
  minutesLimit: 15,
};

export const fakePhoto: { scene: SceneId; title: string; themes: ThemeId[]; firstQuestion: string } = {
  scene: "voiddeck",
  title: "A void deck at an HDB block",
  themes: ["community", "kindness"],
  firstQuestion: "Tell me what you think is happening in this photo.",
};

export const fakeCards: StoryCardData[] = [
  {
    id: "c1",
    title: "Helping Auntie with her groceries",
    summary: "I saw an elderly neighbour struggling with heavy bags at the lift, so I helped her carry them home.",
    themes: ["kindness", "community"],
    rarity: "epic",
    details: {
      who: "Me and an elderly neighbour",
      what: "Carried her grocery bags up to her flat",
      where: "At the lift lobby of my block",
      feelings: "Nervous to offer at first, then really happy",
      lesson: "Small acts of kindness make a big difference",
    },
  },
  {
    id: "c2",
    title: "The broken class plant",
    summary: "I forgot to water our class plant during the holidays. I owned up and we started a watering roster.",
    themes: ["responsibility", "school"],
    rarity: "legendary",
    details: {
      who: "Me, my form teacher and classmates",
      what: "Admitted my mistake and suggested a roster",
      where: "In my classroom",
      feelings: "Guilty, then relieved and proud",
      lesson: "Owning up to mistakes helps fix them",
    },
  },
  {
    id: "c3",
    title: "Beach clean-up at East Coast",
    summary: "My family joined a beach clean-up. We picked up lots of plastic straws and bottle caps.",
    themes: ["environment", "family"],
    rarity: "rare",
    details: {
      who: "My family and other volunteers",
      what: "Picked up rubbish on the beach",
      where: "East Coast Park",
      feelings: "Surprised by how much plastic there was",
      lesson: "Everyone can help protect nature",
    },
  },
  {
    id: "c4",
    title: "Learning chicken rice from Grandma",
    summary: "Grandma taught me how to make chicken rice for Chinese New Year reunion dinner.",
    themes: ["family", "food"],
    rarity: "common",
    details: {
      who: "Me and my grandma",
      what: "Cooked chicken rice together",
      where: "Grandma's kitchen",
      feelings: "Excited and a little clumsy",
      lesson: "Family traditions are worth learning",
    },
  },
];

export const fakeNewCard: StoryCardData = {
  id: "c5",
  title: "Teaching Grandpa video calls",
  summary: "I showed my grandpa how to video call my cousins in Malaysia. He laughed when he saw them.",
  themes: ["technology", "family"],
  rarity: "rare",
  details: {
    who: "Me and my grandpa",
    what: "Taught him to make video calls on his phone",
    where: "At home in the living room",
    feelings: "Patient, then proud when it worked",
    lesson: "Technology can bring families closer",
  },
};

export type TranscriptLine = {
  speaker: "examiner" | "child";
  text: string;
  /** Strong and weak moments are labelled with words, not just colour. */
  mark?: { kind: "strong" | "tip"; note: string };
};

export const fakeTranscript: TranscriptLine[] = [
  { speaker: "examiner", text: "Tell me what you think is happening in this photo." },
  {
    speaker: "child",
    text: "I think the residents are having a gathering at the void deck because there are tables with food and some people are chatting happily.",
    mark: { kind: "strong", note: "You described the photo AND gave a reason." },
  },
  { speaker: "examiner", text: "Why do you think events like this are important?" },
  {
    speaker: "child",
    text: "Because neighbours can get to know each other. It is good.",
    mark: { kind: "tip", note: "Add an example: “For example, in my block…”" },
  },
  { speaker: "examiner", text: "Has anything like this happened in your neighbourhood?" },
  {
    speaker: "child",
    text: "Yes! Last year my block had a mid-autumn festival and my family brought lanterns. I met an auntie who lives on my floor and now we always say hello.",
    mark: { kind: "strong", note: "Great personal example with details and a result." },
  },
  { speaker: "examiner", text: "What would you do to help more neighbours join in?" },
  { speaker: "child", text: "Maybe put up posters in the lift and invite the elderly residents personally." },
];

export const fakeFeedback = {
  overall: 4 as const,
  strengths: [
    "You gave clear reasons using “because”.",
    "Your mid-autumn festival story made your answer come alive.",
  ],
  improve: {
    title: "Back up every opinion with an example",
    tip: "When you say something is good or important, add “For example…” and a short story or fact.",
  },
  skills: [
    { label: "Answering the question", stars: 4 as const },
    { label: "Giving reasons", stars: 4 as const },
    { label: "Using a personal example", stars: 5 as const },
    { label: "Vocabulary & sentence variety", stars: 3 as const },
    { label: "Fluency", stars: 4 as const },
  ],
  storySuggestion: {
    cardId: "c1",
    when: "When Mrs Lim asked why community events matter",
    text: "You could have used your story about helping Auntie with her groceries here!",
  },
  xpEarned: [
    { label: "Gave a reason", xp: 10 },
    { label: "Used a personal example", xp: 15 },
    { label: "Answered in full sentences", xp: 10 },
    { label: "Finished the session", xp: 5 },
  ],
};

export const coveredThemes: ThemeId[] = ["kindness", "community", "responsibility", "school", "environment", "family", "food"];

/** How practised each theme is (0–100), for the Progress screen. */
export const fakeThemeProgress: Partial<Record<ThemeId, number>> = {
  food: 60,
  community: 55,
  environment: 35,
  kindness: 80,
  technology: 10,
  sports: 20,
};
