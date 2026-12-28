export type HunterArtId = "silverCross" | "bloodShield" | "chainLightning" | "soulLeech";

export interface HunterArtState {
  silverCross: number;    // 0..3
  bloodShield: number;    // 0..3
  chainLightning: number; // 0..3
  soulLeech: number;      // 0..3
}

export interface HunterArtMeta {
  id: HunterArtId;
  name: string;
  shortName: string;
  icon: string;
  desc: string;
}

export const HUNTER_ARTS_META: Record<HunterArtId, HunterArtMeta> = {
  silverCross: {
    id: "silverCross",
    name: "Salib Perak Mengorbit",
    shortName: "Salib",
    icon: "✝",
    desc: "Salib perak bercahaya mengorbit dan menebas monster sekitar.",
  },
  bloodShield: {
    id: "bloodShield",
    name: "Perisai Bulan Darah",
    shortName: "Perisai",
    icon: "◈",
    desc: "Perisai mistis menyerap serangan dan memukul mundur musuh.",
  },
  chainLightning: {
    id: "chainLightning",
    name: "Petir Rantai",
    shortName: "Petir",
    icon: "⚡",
    desc: "Serangan cambuk & belati memicu sambaran petir antar musuh.",
  },
  soulLeech: {
    id: "soulLeech",
    name: "Isap Jiwa",
    shortName: "Jiwa",
    icon: "✦",
    desc: "Menyerap esensi monster yang tumbang untuk memulihkan HP.",
  },
};

const UPGRADE_ORDER: HunterArtId[] = [
  "silverCross",
  "chainLightning",
  "bloodShield",
  "soulLeech",
  "silverCross",
  "chainLightning",
  "bloodShield",
  "soulLeech",
  "silverCross",
  "chainLightning",
  "bloodShield",
  "soulLeech",
];

export function createInitialArts(): HunterArtState {
  return {
    silverCross: 1, // Start with Lv.1 Silver Cross Orbit so 3D combat pops right away
    bloodShield: 0,
    chainLightning: 0,
    soulLeech: 0,
  };
}

export function autoUpgradeHunterArt(
  arts: HunterArtState,
  levelIndex: number
): { id: HunterArtId; newLevel: number; meta: HunterArtMeta } | null {
  const id = UPGRADE_ORDER[(levelIndex - 1) % UPGRADE_ORDER.length];
  if (arts[id] >= 3) {
    // Find any art under level 3
    const fallback = (Object.keys(arts) as HunterArtId[]).find((k) => arts[k] < 3);
    if (!fallback) return null;
    arts[fallback] += 1;
    return { id: fallback, newLevel: arts[fallback], meta: HUNTER_ARTS_META[fallback] };
  }
  arts[id] += 1;
  return { id, newLevel: arts[id], meta: HUNTER_ARTS_META[id] };
}
