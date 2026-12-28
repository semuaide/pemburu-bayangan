export const ADAPTIVE_STORAGE_KEY = "pemburu-bayangan-adaptive-v1";

export interface AdaptiveProfile {
  runs: number;
  wins: number;
  losses: number;
  skillScore: number; // 0 to 100
  bestCombo: number;
  totalKills: number;
}

export interface AdaptiveParams {
  tierName: string;
  enemyHpMult: number;
  enemySpeedMult: number;
  enemyDamageMult: number;
  spawnRateMult: number;
  soulHealChance: number;
}

const DEFAULT_PROFILE: AdaptiveProfile = {
  runs: 0,
  wins: 0,
  losses: 0,
  skillScore: 36,
  bestCombo: 0,
  totalKills: 0,
};

export function loadAdaptiveProfile(): AdaptiveProfile {
  try {
    const raw = localStorage.getItem(ADAPTIVE_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROFILE };
    const parsed = JSON.parse(raw) as Partial<AdaptiveProfile>;
    return {
      runs: typeof parsed.runs === "number" ? parsed.runs : 0,
      wins: typeof parsed.wins === "number" ? parsed.wins : 0,
      losses: typeof parsed.losses === "number" ? parsed.losses : 0,
      skillScore:
        typeof parsed.skillScore === "number"
          ? Math.max(10, Math.min(100, parsed.skillScore))
          : 36,
      bestCombo: typeof parsed.bestCombo === "number" ? parsed.bestCombo : 0,
      totalKills: typeof parsed.totalKills === "number" ? parsed.totalKills : 0,
    };
  } catch {
    return { ...DEFAULT_PROFILE };
  }
}

export function saveAdaptiveProfile(profile: AdaptiveProfile): void {
  try {
    localStorage.setItem(ADAPTIVE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage errors
  }
}

export function recordRunOutcome(
  won: boolean,
  hpRatio: number,
  maxCombo: number,
  kills: number
): AdaptiveProfile {
  const p = loadAdaptiveProfile();
  p.runs += 1;
  p.totalKills += kills;
  p.bestCombo = Math.max(p.bestCombo, maxCombo);

  if (won) {
    p.wins += 1;
    const bonus = Math.round(7 + hpRatio * 8 + Math.min(6, maxCombo * 0.25));
    p.skillScore = Math.min(100, p.skillScore + bonus);
  } else {
    p.losses += 1;
    p.skillScore = Math.max(12, p.skillScore - 9);
  }
  saveAdaptiveProfile(p);
  return p;
}

export function getAdaptiveParams(profile: AdaptiveProfile): AdaptiveParams {
  const s = profile.skillScore;
  if (s < 30) {
    return {
      tierName: "Pemula Malam",
      enemyHpMult: 0.85,
      enemySpeedMult: 0.9,
      enemyDamageMult: 0.8,
      spawnRateMult: 0.88,
      soulHealChance: 0.34,
    };
  }
  if (s < 55) {
    return {
      tierName: "Pemburu Perak",
      enemyHpMult: 1.0,
      enemySpeedMult: 1.0,
      enemyDamageMult: 1.0,
      spawnRateMult: 1.0,
      soulHealChance: 0.25,
    };
  }
  if (s < 78) {
    return {
      tierName: "Inkuisitor Bayangan",
      enemyHpMult: 1.18,
      enemySpeedMult: 1.1,
      enemyDamageMult: 1.15,
      spawnRateMult: 1.14,
      soulHealChance: 0.2,
    };
  }
  return {
    tierName: "Legenda Bulan Darah",
    enemyHpMult: 1.36,
    enemySpeedMult: 1.18,
    enemyDamageMult: 1.28,
    spawnRateMult: 1.25,
    soulHealChance: 0.16,
  };
}
