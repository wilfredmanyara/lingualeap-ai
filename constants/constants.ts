import { Language, Proficiency } from "@/types";

export const LANGUAGES: Language[] = [
  { code: "es", name: "Spanish", pro: false },
  { code: "fr", name: "French", pro: false },
  { code: "de", name: "German", pro: false },
  { code: "it", name: "Italian", pro: true },
  { code: "pt", name: "Portuguese", pro: true },
  { code: "ja", name: "Japanese", pro: true },
  { code: "ko", name: "Korean", pro: true },
  { code: "zh", name: "Mandarin Chinese", pro: true },
];

export const PROFICIENCY_LEVELS: Proficiency[] = [
  Proficiency.Beginner,
  Proficiency.Intermediate,
  Proficiency.Advanced,
  Proficiency.Fluent,
];
