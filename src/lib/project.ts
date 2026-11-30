export const PROJECT = {
  name: "EMPIRE OF KINGS",
  slogan: "Rewrite the Course of History.",
  version: "0.0.1",

  developmentStage: 1,

  developmentMode: "offline-single-player",

  multiplayerEnabled: false,

  primaryStorage: "indexeddb",

  framework: "nextjs",

  temporaryScenarioFamilies: [
    {
      id: "world-war-i",
      title: "WORLD WAR I",
      shortTitle: "WWI",
      status: "planned"
    },
    {
      id: "world-war-ii",
      title: "WORLD WAR II",
      shortTitle: "WWII",
      status: "planned"
    }
  ]
} as const;

export type ScenarioFamilyId =
  typeof PROJECT.temporaryScenarioFamilies[number]["id"];
