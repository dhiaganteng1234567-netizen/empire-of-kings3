export const PROJECT = {
  name: "EMPIRE OF KINGS",
  slogan: "Rewrite the Course of History.",
  version: "0.0.1" as const,
  multiplayerEnabled: false
} as const;

export const SCENARIOS = [
  {
    id: "ww1",
    title: "WORLD WAR I",
    subtitle: "The Great War",
    date: "28 July 1914",
    year: 1914,
    period: "1914 — 1918",
    description:
      "A world transformed by a continental crisis, shifting alliances, political upheaval and a conflict of unprecedented scale.",
    location: "GLOBAL THEATRE",
    accent: "gold"
  },
  {
    id: "ww2",
    title: "WORLD WAR II",
    subtitle: "The Second World War",
    date: "1 September 1939",
    year: 1939,
    period: "1939 — 1945",
    description:
      "A global conflict that reshaped nations, international relations, economies and the modern world order.",
    location: "GLOBAL THEATRE",
    accent: "burgundy"
  }
] as const;

export type ScenarioSelection =
  (typeof SCENARIOS)[number];

export type ScenarioId =
  ScenarioSelection["id"];
