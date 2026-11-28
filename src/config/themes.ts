// Exam themes used to tag photos and Story Cards, and for the theme coverage map.
// Add a theme here and it appears everywhere (it gets a placeholder picture automatically).

export type ThemeId =
  | "kindness"
  | "responsibility"
  | "environment"
  | "technology"
  | "community"
  | "family"
  | "school"
  | "food"
  | "sports"
  | "travel";

export type ExamTheme = {
  id: ThemeId;
  label: string;
  emoji: string;
  blurb: string;
  /** Used by the Story Vault to suggest a chat: "Tell me about …" */
  storyPrompt: string;
};

export const THEMES: ExamTheme[] = [
  { id: "kindness", label: "Kindness", emoji: "🤝", blurb: "Helping others, being thoughtful", storyPrompt: "a time you helped someone" },
  { id: "responsibility", label: "Responsibility", emoji: "🧭", blurb: "Doing your part, owning mistakes", storyPrompt: "a time you made a mistake and fixed it" },
  { id: "environment", label: "Environment", emoji: "🌿", blurb: "Nature, recycling, saving resources", storyPrompt: "a time you helped look after nature" },
  { id: "technology", label: "Technology", emoji: "💡", blurb: "Gadgets, the internet, screen time", storyPrompt: "a time technology helped you or your family" },
  { id: "community", label: "Community", emoji: "🏘️", blurb: "Neighbours, volunteering, events", storyPrompt: "something you did with your neighbours" },
  { id: "family", label: "Family", emoji: "🏠", blurb: "Home life, traditions, celebrations", storyPrompt: "a special day with your family" },
  { id: "school", label: "School life", emoji: "🎒", blurb: "Lessons, friends, school events", storyPrompt: "a school event you remember" },
  { id: "food", label: "Food", emoji: "🍜", blurb: "Hawker food, cooking, healthy eating", storyPrompt: "a favourite meal and who you shared it with" },
  { id: "sports", label: "Sports & CCA", emoji: "🏸", blurb: "Games, teamwork, practice", storyPrompt: "a time you worked as a team in sports or CCA" },
  { id: "travel", label: "Travel & places", emoji: "🧳", blurb: "Holidays, outings, getting around", storyPrompt: "a trip or outing you enjoyed" },
];

export const themeById = (id: ThemeId) => THEMES.find((t) => t.id === id)!;
