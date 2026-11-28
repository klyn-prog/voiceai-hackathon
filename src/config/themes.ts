// Exam themes used to tag photos and Story Cards, and for the theme map.
// Each theme owns one bold colour (with a text colour that passes AA contrast)
// and an illustration in src/components/art/theme-art.tsx.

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
  blurb: string;
  /** Used by the Story Vault to suggest a chat: "Tell me about …" */
  storyPrompt: string;
  /** Solid block colour for this theme's cards, tiles and progress bars. */
  color: string;
  /** Text colour that reads clearly on `color`. */
  ink: "#ffffff" | "#161a3a";
};

const WHITE = "#ffffff" as const;
const INK = "#161a3a" as const;

export const THEMES: ExamTheme[] = [
  { id: "food", label: "Food", blurb: "Hawker food, cooking, healthy eating", storyPrompt: "a favourite meal and who you shared it with", color: "#f8b648", ink: INK },
  { id: "community", label: "Community", blurb: "Neighbours, volunteering, events", storyPrompt: "something you did with your neighbours", color: "#b2412a", ink: WHITE },
  { id: "environment", label: "Environment", blurb: "Nature, recycling, saving resources", storyPrompt: "a time you helped look after nature", color: "#5cc8a5", ink: INK },
  { id: "kindness", label: "Kindness", blurb: "Helping others, being thoughtful", storyPrompt: "a time you helped someone", color: "#c93f72", ink: WHITE },
  { id: "technology", label: "Technology", blurb: "Gadgets, the internet, screen time", storyPrompt: "a time technology helped you or your family", color: "#4a2c43", ink: WHITE },
  { id: "sports", label: "Sports & CCA", blurb: "Games, teamwork, practice", storyPrompt: "a time you worked as a team in sports or CCA", color: "#2563d9", ink: WHITE },
  { id: "responsibility", label: "Responsibility", blurb: "Doing your part, owning mistakes", storyPrompt: "a time you made a mistake and fixed it", color: "#22385f", ink: WHITE },
  { id: "family", label: "Family", blurb: "Home life, traditions, celebrations", storyPrompt: "a special day with your family", color: "#2e7d32", ink: WHITE },
  { id: "school", label: "School life", blurb: "Lessons, friends, school events", storyPrompt: "a school event you remember", color: "#0f6e6a", ink: WHITE },
  { id: "travel", label: "Travel & places", blurb: "Holidays, outings, getting around", storyPrompt: "a trip or outing you enjoyed", color: "#d9c3a5", ink: INK },
];

export const themeById = (id: ThemeId) => THEMES.find((t) => t.id === id)!;
