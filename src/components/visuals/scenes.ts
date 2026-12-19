import type { SceneId } from "@/content/types";

/** Scenes that also have a portrait crop at /images/<id>-tall.jpg */
export const TALL_SCENES: readonly SceneId[] = ["showroom", "loading-dock", "store-entrance"];

/** Muted stand-in tones, used only while a rendered picture is missing. [ground, floor, line] */
export const SCENE_TONES: Record<SceneId, [string, string, string]> = {
  showroom: ["#1d2a44", "#2b3d63", "#5488ff"],
  "loading-dock": ["#1a2236", "#2a3550", "#a9b4cc"],
  "store-entrance": ["#202b42", "#33456b", "#f5f7ff"],
  "service-bay": ["#18213a", "#2a3a5c", "#5488ff"],
  "night-gate": ["#0c1324", "#1a2745", "#5488ff"],
  stockroom: ["#1b2338", "#2c3a58", "#a9b4cc"],
};

export const SCENE_IDS = Object.keys(SCENE_TONES) as SceneId[];
