import { GOTHIC_BOOKS, GothicBook } from "../data/books";
import { PemburuEngine, HudSnapshot, RunOutcome } from "../game/engine";
import { HUNTER_ARTS_META, HunterArtMeta } from "../game/hunterArts";
import { loadAdaptiveProfile, getAdaptiveParams } from "../game/adaptive";
import {
  getConsolationBook,
  getUnlockedBookIds,
  makeFallbackCoverSvg,
  unlockNextBook,
} from "./bookVault";

type ViewOverlay = "none" | "reward" | "vault" | "reader";

export class PemburuApp {
  private ui: HTMLElement;
  private engine: PemburuEngine;

  private overlay: ViewOverlay = "none";
  private lastOutcome: RunOutcome | null = null;
  private rewardBook: GothicBook | null = null;
  private activeBook: GothicBook | null = null;
  private activeChapter = 0;
  private toastText = "";
  private toastTimer: number | null = null;
  private hud: HudSnapshot;

  // Joystick tracking
  private joyPointerId: number | null = null;

  constructor(canvas: HTMLCanvasElement, ui: HTMLElement) {
    this.ui = ui;
    this.engine = new PemburuEngine(
      canvas,
      (snap) => this.onHudUpdate(snap),
      (meta, lvl) => this.showArtToast(meta, lvl),
      (outcome) => this.onRunEnd(outcome)
    );
    this.hud = this.engine.getHudSnapshot();
    this.render();

    // Expose clean test/debug helper
    (window as unknown as Record<string, unknown>).__pemburuDebug = {
      startGame: () => {
        this.overlay = "none";
        this.engine.startRun();
        this.render();
      },
      triggerWhip: () => this.engine.triggerWhip(),
      triggerDagger: () => this.engine.triggerDagger(),
      triggerDash: () => this.engine.triggerDash(),
      triggerReward: (won: boolean) => this.engine.forceOutcome(won),
      openVault: () => {
        this.overlay = "vault";
        this.render();
      },
      getState: () => ({
        hud: this.engine.getHudSnapshot(),
        overlay: this.overlay,
        unlockedCount: getUnlockedBookIds().length,
      }),
    };
  }

  private onHudUpdate(snap: HudSnapshot): void {
    const modeChanged = snap.mode !== this.hud.mode;
    this.hud = snap;
    if (modeChanged) {
      this.render();
      return;
    }
    if (this.hud.mode === "playing" && this.overlay === "none") {
      this.patchLiveHud();
    }
  }

  private showArtToast(meta: HunterArtMeta, level: number): void {
    this.toastText = `${meta.icon} Seni Pemburu: ${meta.name} Lv.${level}`;
    const el = this.ui.querySelector("#art-toast");
    if (el) {
      el.textContent = this.toastText;
      el.classList.remove("hidden");
    }
    if (this.toastTimer !== null) clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      const t = this.ui.querySelector("#art-toast");
      if (t) t.classList.add("hidden");
    }, 3000);
  }

  private onRunEnd(outcome: RunOutcome): void {
    this.lastOutcome = outcome;
    const reward = outcome.won ? unlockNextBook() : getConsolationBook();
    this.rewardBook = reward.book;
    this.overlay = "reward";
    this.render();
  }

  private patchLiveHud(): void {
    const hpFill = this.ui.querySelector("#hp-fill") as HTMLElement | null;
    const hpText = this.ui.querySelector("#hp-text");
    const xpFill = this.ui.querySelector("#xp-fill") as HTMLElement | null;
    const lvlText = this.ui.querySelector("#lvl-text");
    const killText = this.ui.querySelector("#kill-text");
    const waveText = this.ui.querySelector("#wave-text");
    const artsStrip = this.ui.querySelector("#arts-strip");
    const bossWrap = this.ui.querySelector("#boss-wrap") as HTMLElement | null;
    const bossFill = this.ui.querySelector("#boss-fill") as HTMLElement | null;
    const bossHpTxt = this.ui.querySelector("#boss-hp-txt");
    const dashCd = this.ui.querySelector("#dash-cd") as HTMLElement | null;
    const daggerCd = this.ui.querySelector("#dagger-cd") as HTMLElement | null;

    if (hpFill) hpFill.style.width = `${Math.max(0, (this.hud.hp / this.hud.maxHp) * 100)}%`;
    if (hpText) hpText.textContent = `${this.hud.hp}/${this.hud.maxHp}`;
    if (xpFill) xpFill.style.width = `${Math.min(100, (this.hud.xp / this.hud.xpNeeded) * 100)}%`;
    if (lvlText) lvlText.textContent = `Lv.${this.hud.level}`;
    if (killText) {
      killText.textContent = this.hud.combo > 1 ? `${this.hud.kills} Buruan • ${this.hud.combo}x` : `${this.hud.kills} Buruan`;
    }
    if (waveText) waveText.textContent = `Gel. ${this.hud.wave}/${this.hud.totalWaves}`;

    if (artsStrip) {
      const chips: string[] = [];
      (Object.keys(this.hud.arts) as (keyof typeof this.hud.arts)[]).forEach((k) => {
        const lv = this.hud.arts[k];
        if (lv > 0) {
          const m = HUNTER_ARTS_META[k];
          chips.push(`<span class="art-chip">${m.icon} ${m.shortName} ${lv}</span>`);
        }
      });
      artsStrip.innerHTML = chips.join("");
    }

    if (bossWrap && bossFill && bossHpTxt) {
      if (this.hud.bossName) {
        bossWrap.style.display = "block";
        bossFill.style.width = `${Math.max(0, (this.hud.bossHp / this.hud.bossMaxHp) * 100)}%`;
        bossHpTxt.textContent = `${this.hud.bossHp}`;
      } else {
        bossWrap.style.display = "none";
      }
    }

    if (dashCd) {
      if (this.hud.dashCooldown > 0.08) {
        dashCd.style.display = "flex";
        dashCd.textContent = this.hud.dashCooldown.toFixed(1);
      } else {
        dashCd.style.display = "none";
      }
    }
    if (daggerCd) {
      if (this.hud.daggerCooldown > 0.08) {
        daggerCd.style.display = "flex";
        daggerCd.textContent = this.hud.daggerCooldown.toFixed(1);
      } else {
        daggerCd.style.display = "none";
      }
    }
  }

  private render(): void {
    const unlockedCount = getUnlockedBookIds().length;
    const muted = this.engine.audio.isMuted();
    const tierName = getAdaptiveParams(loadAdaptiveProfile()).tierName;

    if (this.overlay === "reader" && this.activeBook) {
      this.renderReader(this.activeBook);
      return;
    }

    if (this.overlay === "vault") {
      this.renderVault();
      return;
    }

    if (this.overlay === "reward" && this.lastOutcome && this.rewardBook) {
      this.renderReward(this.lastOutcome, this.rewardBook);
      return;
    }

    if (this.hud.mode === "title") {
      this.ui.innerHTML = `
        <div class="title-screen">
          <div class="title-top">
            <span class="brand-badge"><span class="brand-dot"></span>SEMUAIDE GITHUB</span>
            <button class="icon-btn" id="btn-mute">${muted ? "🔇 Bisu" : "🔊 Audio"}</button>
          </div>
          <div class="title-hero">
            <div class="title-kicker">Aksi Gotik 3D Third-Person</div>
            <h1 class="title-main">PEMBURU<br/>BAYANGAN</h1>
            <p class="title-sub">Ayunkan cambuk rantai perak &amp; belati suci di halaman katedral di bawah Bulan Darah.</p>
          </div>
          <div class="title-bottom">
            <div class="tier-strip">
              <span class="tier-label">Kesulitan Adaptif</span>
              <span class="tier-value">${tierName}</span>
            </div>
            <button class="btn-primary" id="btn-start">⚔ Mulai Berburu</button>
            <button class="btn-secondary" id="btn-vault">📚 Pustaka Misteri (${unlockedCount}/20)</button>
            <div class="title-controls-hint">Sentuh: Stik Kiri + Cambuk / Belati / Bayangan • PC: WASD + Spasi / K / Shift</div>
          </div>
        </div>
      `;

      this.ui.querySelector("#btn-start")?.addEventListener("click", () => {
        this.overlay = "none";
        this.engine.startRun();
        this.render();
      });
      this.ui.querySelector("#btn-vault")?.addEventListener("click", () => {
        this.overlay = "vault";
        this.render();
      });
      this.ui.querySelector("#btn-mute")?.addEventListener("click", () => {
        this.engine.audio.toggleMute();
        this.render();
      });
      return;
    }

    // Gameplay HUD
    this.ui.innerHTML = `
      <div class="hud">
        <div class="hud-top">
          <div class="hud-row">
            <div class="hud-stats">
              <div class="hp-header">
                <span>❤ HP Pemburu</span>
                <span id="hp-text">${this.hud.hp}/${this.hud.maxHp}</span>
              </div>
              <div class="hp-track"><div class="hp-fill" id="hp-fill" style="width:100%"></div></div>
              <div class="xp-track"><div class="xp-fill" id="xp-fill" style="width:0%"></div></div>
              <div class="hud-meta">
                <span id="lvl-text">Lv.${this.hud.level}</span>
                <span id="kill-text">${this.hud.kills} Buruan</span>
              </div>
            </div>
            <div class="hud-right">
              <div class="hud-actions-row">
                <span class="wave-pill" id="wave-text">Gel. ${this.hud.wave}/${this.hud.totalWaves}</span>
                <button class="icon-btn interactive" id="btn-hud-mute">${muted ? "🔇" : "🔊"}</button>
              </div>
              <div class="arts-strip" id="arts-strip"></div>
            </div>
          </div>
          <div class="boss-bar-wrap" id="boss-wrap" style="display:none">
            <div class="boss-bar-title">
              <span>🩸 Count Malakor — Raja Vampir</span>
              <span id="boss-hp-txt"></span>
            </div>
            <div class="boss-track"><div class="boss-fill" id="boss-fill" style="width:100%"></div></div>
          </div>
          <div class="art-toast hidden" id="art-toast"></div>
        </div>

        <div class="controls-bottom">
          <div class="joystick-zone" id="joy-zone">
            <div class="joystick-knob" id="joy-knob"></div>
          </div>
          <div class="action-pad">
            <button class="act-btn act-dash" id="btn-dash">
              <span class="act-icon">💨</span>
              <span>Bayangan</span>
              <div class="act-cd" id="dash-cd" style="display:none"></div>
            </button>
            <button class="act-btn act-dagger" id="btn-dagger">
              <span class="act-icon">🗡</span>
              <span>Belati</span>
              <div class="act-cd" id="dagger-cd" style="display:none"></div>
            </button>
            <button class="act-btn act-whip" id="btn-whip">
              <span class="act-icon">⛓</span>
              <span>Cambuk</span>
            </button>
          </div>
        </div>
      </div>
    `;

    this.patchLiveHud();
    this.bindGameplayControls();
  }

  private bindGameplayControls(): void {
    this.ui.querySelector("#btn-hud-mute")?.addEventListener("click", () => {
      this.engine.audio.toggleMute();
      const b = this.ui.querySelector("#btn-hud-mute");
      if (b) b.textContent = this.engine.audio.isMuted() ? "🔇" : "🔊";
    });

    const bindAction = (sel: string, fn: () => void) => {
      const btn = this.ui.querySelector(sel);
      if (!btn) return;
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        btn.classList.add("pressed");
        fn();
      });
      btn.addEventListener("pointerup", () => btn.classList.remove("pressed"));
      btn.addEventListener("pointercancel", () => btn.classList.remove("pressed"));
      btn.addEventListener("pointerleave", () => btn.classList.remove("pressed"));
    };

    bindAction("#btn-whip", () => this.engine.triggerWhip());
    bindAction("#btn-dagger", () => this.engine.triggerDagger());
    bindAction("#btn-dash", () => this.engine.triggerDash());

    const zone = this.ui.querySelector("#joy-zone") as HTMLElement | null;
    const knob = this.ui.querySelector("#joy-knob") as HTMLElement | null;
    if (!zone || !knob) return;

    const maxDist = 38;
    const updateStick = (clientX: number, clientY: number) => {
      const rect = zone.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxDist) {
        dx = (dx / dist) * maxDist;
        dy = (dy / dist) * maxDist;
      }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.engine.setJoystick(dx / maxDist, dy / maxDist);
    };

    zone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      this.joyPointerId = e.pointerId;
      zone.setPointerCapture(e.pointerId);
      updateStick(e.clientX, e.clientY);
    });
    zone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== this.joyPointerId) return;
      updateStick(e.clientX, e.clientY);
    });
    const resetStick = (e: PointerEvent) => {
      if (e.pointerId !== this.joyPointerId) return;
      this.joyPointerId = null;
      knob.style.transform = "translate(0px, 0px)";
      this.engine.setJoystick(0, 0);
    };
    zone.addEventListener("pointerup", resetStick);
    zone.addEventListener("pointercancel", resetStick);
  }

  private renderReward(outcome: RunOutcome, book: GothicBook): void {
    const unlockedCount = getUnlockedBookIds().length;
    const fallback = makeFallbackCoverSvg(book.title);
    const badgeLabel = outcome.won
      ? "🏆 Buku Terbuka • Kemenangan"
      : "🕯 Hadiah Hiburan • 1 Buku Sinopsis";

    this.ui.innerHTML = `
      <div class="overlay-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <div class="result-kicker">${outcome.won ? "Malam Telah Dibersihkan" : "Pemburu Gugur di Bawah Bulan Darah"}</div>
              <h2 class="result-title">${outcome.won ? "Kemenangan Pemburu!" : "Perburuan Berakhir"}</h2>
            </div>
            <span class="brand-badge"><span class="brand-dot"></span>SEMUAIDE GITHUB</span>
          </div>

          <div class="result-stats">
            <div class="stat-box">
              <div class="stat-num">${outcome.kills}</div>
              <div class="stat-lbl">Monster</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">${outcome.maxCombo}x</div>
              <div class="stat-lbl">Kombo Maks</div>
            </div>
            <div class="stat-box">
              <div class="stat-num">Gel. ${outcome.waveReached}/4</div>
              <div class="stat-lbl">Gelombang</div>
            </div>
          </div>

          <div class="book-reward-card">
            <img class="book-cover" referrerpolicy="no-referrer" loading="eager" src="${book.coverUrl}" alt="${book.title}" onerror="this.onerror=null;this.src='${fallback}'" />
            <div class="book-info">
              <span class="book-badge">${badgeLabel}</span>
              <div class="book-title">${book.title}</div>
              <div class="book-author">${book.author} (${book.year}) • ${book.genre}</div>
              <p class="book-synopsis">${book.synopsis}</p>
            </div>
          </div>

          <button class="btn-primary" id="btn-read-reward">📖 Baca 6 Bab Buku Ini</button>
          <div class="btn-row">
            <button class="btn-secondary" id="btn-retry">⚔ Berburu Lagi</button>
            <button class="btn-secondary" id="btn-open-vault">📚 Pustaka (${unlockedCount}/20)</button>
          </div>
        </div>
      </div>
    `;

    this.ui.querySelector("#btn-read-reward")?.addEventListener("click", () => {
      this.activeBook = book;
      this.activeChapter = 0;
      this.overlay = "reader";
      this.render();
    });
    this.ui.querySelector("#btn-retry")?.addEventListener("click", () => {
      this.overlay = "none";
      this.engine.startRun();
      this.render();
    });
    this.ui.querySelector("#btn-open-vault")?.addEventListener("click", () => {
      this.overlay = "vault";
      this.render();
    });
  }

  private renderVault(): void {
    const unlocked = new Set(getUnlockedBookIds());
    const items = GOTHIC_BOOKS.map((book) => {
      const isOpen = unlocked.has(book.id);
      const fallback = makeFallbackCoverSvg(book.title);
      return `
        <button class="vault-item ${isOpen ? "" : "locked"}" data-book-id="${book.id}">
          <img class="vault-thumb" src="${book.coverUrl}" alt="${book.title}" onerror="this.onerror=null;this.src='${fallback}'" />
          <div class="vault-name">${isOpen ? book.title : "🔒 " + book.title}</div>
          <div class="vault-author">${book.author} (${book.year})</div>
        </button>
      `;
    }).join("");

    this.ui.innerHTML = `
      <div class="overlay-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <div class="result-kicker">Koleksi Misteri Gotik &amp; Thriller</div>
              <h2 class="result-title">Pustaka (${unlocked.size}/20)</h2>
            </div>
            <button class="icon-btn" id="btn-close-vault">✕ Tutup</button>
          </div>
          <div class="vault-grid">${items}</div>
        </div>
      </div>
    `;

    this.ui.querySelector("#btn-close-vault")?.addEventListener("click", () => {
      this.overlay = "none";
      if (this.hud.mode === "ended") {
        this.engine.returnToTitle();
      }
      this.render();
    });

    this.ui.querySelectorAll("[data-book-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-book-id");
        if (!id || !unlocked.has(id)) return;
        const found = GOTHIC_BOOKS.find((b) => b.id === id);
        if (!found) return;
        this.activeBook = found;
        this.activeChapter = 0;
        this.overlay = "reader";
        this.render();
      });
    });
  }

  private renderReader(book: GothicBook): void {
    const chap = book.chapters[this.activeChapter] || book.chapters[0];
    const fallback = makeFallbackCoverSvg(book.title);
    const tabs = book.chapters
      .map(
        (_c, idx) =>
          `<button class="chap-tab ${idx === this.activeChapter ? "active" : ""}" data-chap="${idx}">Bab ${idx + 1}</button>`
      )
      .join("");

    this.ui.innerHTML = `
      <div class="overlay-backdrop">
        <div class="modal-card">
          <div class="modal-header">
            <div>
              <div class="result-kicker">${book.genre} • ${book.year}</div>
              <h2 class="result-title" style="font-size:18px">${book.title}</h2>
            </div>
            <button class="icon-btn" id="btn-back-reader">← Kembali</button>
          </div>

          <div class="book-reward-card" style="padding:10px">
            <img class="book-cover" referrerpolicy="no-referrer" loading="eager" style="width:60px;height:90px" src="${book.coverUrl}" alt="${book.title}" onerror="this.onerror=null;this.src='${fallback}'" />
            <div class="book-info">
              <div class="book-author">${book.author}</div>
              <p class="book-synopsis" style="-webkit-line-clamp:3">${book.synopsis}</p>
            </div>
          </div>

          <div class="chapter-tabs">${tabs}</div>

          <div class="chapter-body">
            <div class="chapter-heading">${chap.title}</div>
            <p class="chapter-text">${chap.content}</p>
          </div>
        </div>
      </div>
    `;

    this.ui.querySelector("#btn-back-reader")?.addEventListener("click", () => {
      this.overlay = this.lastOutcome ? "reward" : "vault";
      this.render();
    });

    this.ui.querySelectorAll("[data-chap]").forEach((el) => {
      el.addEventListener("click", () => {
        const idx = Number(el.getAttribute("data-chap") || 0);
        this.activeChapter = idx;
        this.render();
      });
    });
  }
}
