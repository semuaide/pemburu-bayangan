import { BOOKS_STORAGE_KEY, GOTHIC_BOOKS, GothicBook } from "../data/books";

export function getUnlockedBookIds(): string[] {
  try {
    const raw = localStorage.getItem(BOOKS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function saveUnlockedBookIds(ids: string[]): void {
  try {
    localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify([...new Set(ids)]));
  } catch {
    // ignore storage errors
  }
}

export function unlockNextBook(): { book: GothicBook; isNew: boolean; totalUnlocked: number } {
  const unlocked = getUnlockedBookIds();
  const locked = GOTHIC_BOOKS.filter((b) => !unlocked.includes(b.id));
  if (locked.length > 0) {
    const pick = locked[0];
    unlocked.push(pick.id);
    saveUnlockedBookIds(unlocked);
    return { book: pick, isNew: true, totalUnlocked: unlocked.length };
  }
  const randomBook = GOTHIC_BOOKS[Math.floor(Math.random() * GOTHIC_BOOKS.length)];
  return { book: randomBook, isNew: false, totalUnlocked: unlocked.length };
}

export function getConsolationBook(): { book: GothicBook; isNew: boolean; totalUnlocked: number } {
  // Loss STILL rewards 1 consolation synopsis book card (and unlocks it in vault!)
  return unlockNextBook();
}

export function makeFallbackCoverSvg(title: string): string {
  const safe = title.replace(/[<>&"]/g, "").slice(0, 22);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='240' viewBox='0 0 160 240'><rect width='160' height='240' fill='#1a1129'/><rect x='10' y='10' width='140' height='220' fill='none' stroke='#e11d48' stroke-width='2'/><circle cx='80' cy='76' r='28' fill='#9f1239'/><text x='80' y='156' fill='#f8fafc' font-family='Georgia,serif' font-size='13' text-anchor='middle' font-weight='bold'>${safe}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
