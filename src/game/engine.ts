import * as THREE from "three";
import { ARENA_RADIUS, createGothicWorld, WorldHandles } from "./world";
import { createHunterRig, HunterRig } from "./character";
import { createEnemy, EnemyEntity, EnemyKind } from "./enemies";
import {
  AdaptiveParams,
  getAdaptiveParams,
  loadAdaptiveProfile,
  recordRunOutcome,
} from "./adaptive";
import {
  autoUpgradeHunterArt,
  createInitialArts,
  HunterArtMeta,
  HunterArtState,
} from "./hunterArts";
import { GothicAudio } from "./audio";

export type GameMode = "title" | "playing" | "ended";

export interface HudSnapshot {
  mode: GameMode;
  hp: number;
  maxHp: number;
  level: number;
  xp: number;
  xpNeeded: number;
  wave: number;
  totalWaves: number;
  kills: number;
  combo: number;
  maxCombo: number;
  dashCooldown: number;
  daggerCooldown: number;
  arts: HunterArtState;
  bossName: string | null;
  bossHp: number;
  bossMaxHp: number;
  tierName: string;
}

export interface RunOutcome {
  won: boolean;
  kills: number;
  maxCombo: number;
  waveReached: number;
  levelReached: number;
  tierName: string;
}

interface DaggerProjectile {
  mesh: THREE.Group;
  vx: number;
  vz: number;
  life: number;
  damage: number;
}

interface Particle {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
}

interface ShockRing {
  mesh: THREE.Mesh;
  age: number;
  duration: number;
  maxRadius: number;
  damagesPlayer: boolean;
  hitPlayer: boolean;
  damage: number;
}

interface LightningBolt {
  line: THREE.Line;
  life: number;
}

interface SoulOrb {
  mesh: THREE.Mesh;
  xp: number;
  heal: number;
  life: number;
}

const WAVE_SPECS: { enemies: { kind: EnemyKind; count: number }[] }[] = [
  { enemies: [{ kind: "bat", count: 4 }, { kind: "knight", count: 2 }] },
  { enemies: [{ kind: "bat", count: 4 }, { kind: "knight", count: 3 }, { kind: "gargoyle", count: 1 }] },
  { enemies: [{ kind: "bat", count: 5 }, { kind: "knight", count: 3 }, { kind: "gargoyle", count: 2 }] },
  { enemies: [{ kind: "boss", count: 1 }, { kind: "bat", count: 3 }, { kind: "knight", count: 2 }] },
];

export class PemburuEngine {
  private canvas: HTMLCanvasElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private world: WorldHandles;
  private hunter: HunterRig;
  public audio: GothicAudio;

  private mode: GameMode = "title";
  private rafId: number | null = null;
  private lastTs = 0;
  private elapsed = 0;

  // Player state
  private px = 0;
  private pz = 4;
  private facing = Math.PI; // Facing -Z (toward cathedral)
  private hp = 120;
  private maxHp = 120;
  private level = 1;
  private xp = 0;
  private xpNeeded = 45;
  private kills = 0;
  private combo = 0;
  private maxCombo = 0;
  private comboTimer = 0;
  private invulnTimer = 0;
  private hitFlashTimer = 0;

  // Action timers
  private whipTimer = 0;
  private readonly whipDuration = 0.26;
  private whipCooldown = 0;
  private whipHitCount = 0;
  private daggerTimer = 0;
  private daggerCooldown = 0;
  private dashTimer = 0;
  private dashCooldown = 0;
  private dashDirX = 0;
  private dashDirZ = -1;

  // Hunter Arts state
  private arts: HunterArtState = createInitialArts();
  private shieldReady = false;
  private shieldRechargeTimer = 0;
  private orbitHitCooldowns = new Map<number, number>();

  // Wave & Adaptive state
  private wave = 1;
  private spawnQueue: EnemyKind[] = [];
  private spawnTimer = 0;
  private adaptive: AdaptiveParams;

  // Dynamic entities
  private enemies: EnemyEntity[] = [];
  private daggers: DaggerProjectile[] = [];
  private particles: Particle[] = [];
  private rings: ShockRing[] = [];
  private bolts: LightningBolt[] = [];
  private orbs: SoulOrb[] = [];

  // Input state
  private moveX = 0;
  private moveZ = 0;
  private keys = new Set<string>();
  private shakeTime = 0;
  private shakeIntensity = 0;

  // Callbacks
  private onHud: (snap: HudSnapshot) => void;
  private onArtUpgrade: (meta: HunterArtMeta, level: number) => void;
  private onRunEnd: (outcome: RunOutcome) => void;
  private hudEmitAccum = 0;

  // Shared geometries & materials for VFX
  private sparkGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  private orbGeo = new THREE.OctahedronGeometry(0.24, 0);
  private orbMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  private healOrbMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 });

  constructor(
    canvas: HTMLCanvasElement,
    onHud: (snap: HudSnapshot) => void,
    onArtUpgrade: (meta: HunterArtMeta, level: number) => void,
    onRunEnd: (outcome: RunOutcome) => void
  ) {
    this.canvas = canvas;
    this.onHud = onHud;
    this.onArtUpgrade = onArtUpgrade;
    this.onRunEnd = onRunEnd;
    this.audio = new GothicAudio();
    this.adaptive = getAdaptiveParams(loadAdaptiveProfile());

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.2, 160);

    this.world = createGothicWorld(this.scene);
    this.hunter = createHunterRig();
    this.hunter.root.position.set(0, 0, 2);
    this.hunter.root.rotation.y = Math.PI;
    this.scene.add(this.hunter.root);

    window.addEventListener("resize", this.handleResize);
    window.addEventListener("keydown", this.handleKeyDown);
    window.addEventListener("keyup", this.handleKeyUp);

    this.lastTs = performance.now();
    this.loop(this.lastTs);
  }

  private handleResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  };

  private handleKeyDown = (e: KeyboardEvent): void => {
    this.keys.add(e.code);
    if (this.mode !== "playing") return;
    if (e.code === "Space" || e.code === "KeyJ") {
      e.preventDefault();
      this.triggerWhip();
    } else if (e.code === "KeyK" || e.code === "KeyE") {
      e.preventDefault();
      this.triggerDagger();
    } else if (e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyL") {
      e.preventDefault();
      this.triggerDash();
    }
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  public setJoystick(nx: number, nz: number): void {
    this.moveX = nx;
    this.moveZ = nz;
  }

  public startRun(): void {
    this.clearDynamicEntities();
    this.adaptive = getAdaptiveParams(loadAdaptiveProfile());

    this.mode = "playing";
    this.px = 0;
    this.pz = 6;
    this.facing = Math.PI;
    this.maxHp = 120;
    this.hp = this.maxHp;
    this.level = 1;
    this.xp = 0;
    this.xpNeeded = 40;
    this.kills = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.comboTimer = 0;
    this.invulnTimer = 0.6;
    this.hitFlashTimer = 0;

    this.whipTimer = 0;
    this.whipCooldown = 0;
    this.whipHitCount = 0;
    this.daggerTimer = 0;
    this.daggerCooldown = 0;
    this.dashTimer = 0;
    this.dashCooldown = 0;

    this.arts = createInitialArts();
    this.shieldReady = false;
    this.shieldRechargeTimer = 0;
    this.orbitHitCooldowns.clear();

    this.wave = 1;
    this.queueWave(1);
    // Spawn first 3 enemies immediately so action starts frame 1
    for (let i = 0; i < 3; i++) {
      this.spawnNextFromQueue();
    }

    this.audio.startBgm();
    this.emitHud();
  }

  public returnToTitle(): void {
    this.clearDynamicEntities();
    this.mode = "title";
    this.hunter.root.position.set(0, 0, 2);
    this.hunter.root.rotation.y = Math.PI;
    this.emitHud();
  }

  public forceOutcome(won: boolean): void {
    if (this.mode !== "playing") {
      this.startRun();
    }
    this.finishRun(won);
  }

  public triggerWhip(): void {
    if (this.mode !== "playing" || this.whipCooldown > 0) return;
    this.whipTimer = this.whipDuration;
    this.whipCooldown = 0.34;
    this.audio.playWhip();

    // Auto-face nearest enemy within 6m if player isn't steering strongly
    const nearest = this.findNearestEnemy(6.5);
    if (nearest && Math.hypot(this.moveX, this.moveZ) < 0.25) {
      this.facing = Math.atan2(nearest.root.position.x - this.px, nearest.root.position.z - this.pz);
    }

    const range = 4.95;
    const fx = Math.sin(this.facing);
    const fz = Math.cos(this.facing);
    const baseDmg = 34 + (this.level - 1) * 5;
    let landed = false;

    for (const enemy of [...this.enemies]) {
      const dx = enemy.root.position.x - this.px;
      const dz = enemy.root.position.z - this.pz;
      const dist = Math.hypot(dx, dz);
      if (dist <= range + enemy.radius) {
        const dot = dist > 0.01 ? (dx * fx + dz * fz) / dist : 1;
        if (dot >= -0.22 || dist < 1.9) {
          this.damageEnemy(enemy, baseDmg, dx, dz, 7.5);
          landed = true;
          this.whipHitCount += 1;
          if (this.arts.chainLightning > 0 && this.whipHitCount % 2 === 0) {
            this.triggerChainLightning(enemy);
          }
        }
      }
    }

    if (landed) {
      this.addShake(0.12, 0.24);
      this.audio.playHit(true);
    }
  }

  public triggerDagger(): void {
    if (this.mode !== "playing" || this.daggerCooldown > 0) return;
    this.daggerTimer = 0.18;
    this.daggerCooldown = 0.48;
    this.audio.playDagger();

    const target = this.findNearestEnemy(15);
    const baseAngle = target
      ? Math.atan2(target.root.position.x - this.px, target.root.position.z - this.pz)
      : this.facing;
    this.facing = baseAngle;

    const count = this.level >= 4 ? 3 : this.level >= 2 ? 2 : 1;
    const spread = 0.22;

    for (let i = 0; i < count; i++) {
      const offset = (i - (count - 1) / 2) * spread;
      const ang = baseAngle + offset;

      const dGroup = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0xbae6fd });
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.72), mat);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.09), mat);
      guard.position.z = -0.18;
      dGroup.add(blade, guard);
      dGroup.position.set(this.px, 1.32, this.pz);
      dGroup.rotation.y = ang;
      this.scene.add(dGroup);

      this.daggers.push({
        mesh: dGroup,
        vx: Math.sin(ang) * 24,
        vz: Math.cos(ang) * 24,
        life: 0.95,
        damage: 22 + (this.level - 1) * 3,
      });
    }
  }

  public triggerDash(): void {
    if (this.mode !== "playing" || this.dashCooldown > 0) return;
    this.dashTimer = 0.22;
    this.dashCooldown = 1.45;
    this.invulnTimer = Math.max(this.invulnTimer, 0.34);

    const { ix, iz } = this.getMoveVector();
    if (Math.hypot(ix, iz) > 0.1) {
      const len = Math.hypot(ix, iz);
      this.dashDirX = ix / len;
      this.dashDirZ = iz / len;
      this.facing = Math.atan2(this.dashDirX, this.dashDirZ);
    } else {
      this.dashDirX = Math.sin(this.facing);
      this.dashDirZ = Math.cos(this.facing);
    }

    this.audio.playDash();
    this.spawnParticles(this.px, 1.1, this.pz, 0xc084fc, 10, 4.5);
  }

  private queueWave(waveNum: number): void {
    const spec = WAVE_SPECS[Math.min(waveNum - 1, WAVE_SPECS.length - 1)];
    this.spawnQueue = [];
    for (const entry of spec.enemies) {
      for (let i = 0; i < entry.count; i++) {
        this.spawnQueue.push(entry.kind);
      }
    }
    this.spawnTimer = 0.6;
  }

  private spawnNextFromQueue(): void {
    const kind = this.spawnQueue.shift();
    if (!kind) return;

    let sx = 0;
    let sz = -13;
    if (kind === "boss") {
      sx = 0;
      sz = -13.5;
      this.spawnShockRing(sx, sz, 6.5, 0.6, 0xe11d48, false, 0);
    } else {
      // Spawn around the player within engaging courtyard distance
      const spreadAngle = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
      const r = 6.8 + Math.random() * 3.4;
      sx = Math.max(-ARENA_RADIUS + 2, Math.min(ARENA_RADIUS - 2, this.px + Math.cos(spreadAngle) * r));
      sz = Math.max(-ARENA_RADIUS + 2, Math.min(ARENA_RADIUS - 2, this.pz + Math.sin(spreadAngle) * r));
    }

    const enemy = createEnemy(
      kind,
      sx,
      sz,
      this.adaptive.enemyHpMult,
      this.adaptive.enemySpeedMult,
      this.adaptive.enemyDamageMult
    );
    this.scene.add(enemy.root);
    this.enemies.push(enemy);
    this.spawnParticles(sx, 1.2, sz, 0xe11d48, 8, 3.2);
  }

  private findNearestEnemy(maxRange: number): EnemyEntity | null {
    let best: EnemyEntity | null = null;
    let bestD = maxRange;
    for (const e of this.enemies) {
      const d = Math.hypot(e.root.position.x - this.px, e.root.position.z - this.pz);
      if (d < bestD) {
        bestD = d;
        best = e;
      }
    }
    return best;
  }

  private damageEnemy(
    enemy: EnemyEntity,
    amount: number,
    dirX: number,
    dirZ: number,
    knockStrength: number
  ): void {
    enemy.hp -= amount;
    enemy.hitFlashTimer = 0.14;
    enemy.setFlash(true);

    const d = Math.hypot(dirX, dirZ) || 1;
    const resist = enemy.kind === "boss" ? 0.25 : enemy.kind === "gargoyle" ? 0.55 : 1;
    enemy.knockVx += (dirX / d) * knockStrength * resist;
    enemy.knockVz += (dirZ / d) * knockStrength * resist;

    enemy.hpBarGroup.visible = true;
    const ratio = Math.max(0, enemy.hp / enemy.maxHp);
    enemy.hpBarFill.scale.x = Math.max(0.001, ratio);

    this.combo += 1;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    this.comboTimer = 3.2;

    this.spawnParticles(
      enemy.root.position.x,
      1.35,
      enemy.root.position.z,
      0x7dd3fc,
      6,
      5.2
    );

    if (enemy.hp <= 0) {
      this.killEnemy(enemy);
    }
  }

  private killEnemy(enemy: EnemyEntity): void {
    const idx = this.enemies.indexOf(enemy);
    if (idx === -1) return;
    this.enemies.splice(idx, 1);
    this.scene.remove(enemy.root);

    this.kills += 1;
    this.spawnParticles(enemy.root.position.x, 1.3, enemy.root.position.z, 0xfb7185, 14, 6.2);

    // Drop Soul Orb (with Soul Leech / adaptive heal)
    const xpVal = enemy.kind === "boss" ? 80 : enemy.kind === "gargoyle" ? 28 : enemy.kind === "knight" ? 18 : 12;
    const isHeal = this.arts.soulLeech > 0 || Math.random() < this.adaptive.soulHealChance;
    const healVal = isHeal ? 6 + this.arts.soulLeech * 5 : 0;

    const orb = new THREE.Mesh(this.orbGeo, healVal > 0 ? this.healOrbMat : this.orbMat);
    orb.position.set(enemy.root.position.x, 0.9, enemy.root.position.z);
    this.scene.add(orb);
    this.orbs.push({ mesh: orb, xp: xpVal, heal: healVal, life: 12 });

    // Check wave completion
    if (this.enemies.length === 0 && this.spawnQueue.length === 0) {
      if (this.wave >= WAVE_SPECS.length) {
        this.finishRun(true);
      } else {
        this.wave += 1;
        this.queueWave(this.wave);
        this.emitHud();
      }
    }
  }

  private triggerChainLightning(source: EnemyEntity): void {
    const maxTargets = 1 + this.arts.chainLightning;
    let prevPos = new THREE.Vector3(source.root.position.x, 1.45, source.root.position.z);
    const visited = new Set<number>([source.id]);
    let struck = 0;

    for (let i = 0; i < maxTargets; i++) {
      let next: EnemyEntity | null = null;
      let bestD = 8.5;
      for (const e of this.enemies) {
        if (visited.has(e.id) || e.hp <= 0) continue;
        const d = Math.hypot(e.root.position.x - prevPos.x, e.root.position.z - prevPos.z);
        if (d < bestD) {
          bestD = d;
          next = e;
        }
      }
      if (!next) break;
      visited.add(next.id);
      const nextPos = new THREE.Vector3(next.root.position.x, 1.45, next.root.position.z);

      // Jagged 3D lightning line
      const pts: THREE.Vector3[] = [];
      const steps = 6;
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const p = new THREE.Vector3().lerpVectors(prevPos, nextPos, t);
        if (s > 0 && s < steps) {
          p.x += (Math.random() - 0.5) * 0.55;
          p.y += (Math.random() - 0.5) * 0.45;
          p.z += (Math.random() - 0.5) * 0.55;
        }
        pts.push(p);
      }
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x7dd3fc }));
      this.scene.add(line);
      this.bolts.push({ line, life: 0.2 });

      this.damageEnemy(next, 16 + this.arts.chainLightning * 7, nextPos.x - prevPos.x, nextPos.z - prevPos.z, 3);
      prevPos = nextPos;
      struck += 1;
    }

    if (struck > 0) {
      this.audio.playLightning();
    }
  }

  private damagePlayer(amount: number): void {
    if (this.invulnTimer > 0 || this.mode !== "playing") return;

    // Blood Moon Shield auto-absorb!
    if (this.shieldReady) {
      this.shieldReady = false;
      this.shieldRechargeTimer = Math.max(5.5, 11.5 - this.arts.bloodShield * 2);
      this.invulnTimer = 0.65;
      this.spawnShockRing(this.px, this.pz, 5.2, 0.4, 0xfb7185, false, 0);
      for (const e of [...this.enemies]) {
        const dx = e.root.position.x - this.px;
        const dz = e.root.position.z - this.pz;
        if (Math.hypot(dx, dz) < 5.5) {
          this.damageEnemy(e, 24 + this.arts.bloodShield * 10, dx, dz, 11);
        }
      }
      this.audio.playLightning();
      this.addShake(0.16, 0.32);
      return;
    }

    this.hp = Math.max(0, this.hp - amount);
    this.invulnTimer = 0.65;
    this.hitFlashTimer = 0.18;
    this.hunter.setHitFlash(true);
    this.combo = 0;
    this.audio.playPlayerHurt();
    this.addShake(0.18, 0.38);

    if (this.hp <= 0) {
      this.finishRun(false);
    }
  }

  private finishRun(won: boolean): void {
    if (this.mode === "ended") return;
    this.mode = "ended";
    this.audio.playOutcome(won);

    const updated = recordRunOutcome(won, this.hp / this.maxHp, this.maxCombo, this.kills);
    this.adaptive = getAdaptiveParams(updated);
    this.emitHud();

    this.onRunEnd({
      won,
      kills: this.kills,
      maxCombo: this.maxCombo,
      waveReached: this.wave,
      levelReached: this.level,
      tierName: this.adaptive.tierName,
    });
  }

  private spawnParticles(x: number, y: number, z: number, color: number, count: number, speed: number): void {
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < count; i++) {
      const mesh = new THREE.Mesh(this.sparkGeo, mat);
      mesh.position.set(x, y, z);
      const a = Math.random() * Math.PI * 2;
      const sp = (0.4 + Math.random() * 0.8) * speed;
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        vx: Math.cos(a) * sp,
        vy: 1.8 + Math.random() * 3.5,
        vz: Math.sin(a) * sp,
        life: 0.35 + Math.random() * 0.25,
        maxLife: 0.6,
      });
    }
  }

  private spawnShockRing(
    x: number,
    z: number,
    maxRadius: number,
    duration: number,
    color: number,
    damagesPlayer: boolean,
    damage: number
  ): void {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 1.0, 32),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0.12, z);
    this.scene.add(mesh);
    this.rings.push({
      mesh,
      age: 0,
      duration,
      maxRadius,
      damagesPlayer,
      hitPlayer: false,
      damage,
    });
  }

  private addShake(duration: number, intensity: number): void {
    this.shakeTime = Math.max(this.shakeTime, duration);
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
  }

  private getMoveVector(): { ix: number; iz: number } {
    let ix = this.moveX;
    let iz = this.moveZ;
    if (this.keys.has("KeyW") || this.keys.has("ArrowUp")) iz -= 1;
    if (this.keys.has("KeyS") || this.keys.has("ArrowDown")) iz += 1;
    if (this.keys.has("KeyA") || this.keys.has("ArrowLeft")) ix -= 1;
    if (this.keys.has("KeyD") || this.keys.has("ArrowRight")) ix += 1;
    const mag = Math.hypot(ix, iz);
    if (mag > 1) {
      ix /= mag;
      iz /= mag;
    }
    return { ix, iz };
  }

  private clearDynamicEntities(): void {
    for (const e of this.enemies) this.scene.remove(e.root);
    for (const d of this.daggers) this.scene.remove(d.mesh);
    for (const p of this.particles) this.scene.remove(p.mesh);
    for (const r of this.rings) this.scene.remove(r.mesh);
    for (const b of this.bolts) this.scene.remove(b.line);
    for (const o of this.orbs) this.scene.remove(o.mesh);
    this.enemies = [];
    this.daggers = [];
    this.particles = [];
    this.rings = [];
    this.bolts = [];
    this.orbs = [];
  }

  private updatePlaying(dt: number): void {
    // Timers
    this.whipTimer = Math.max(0, this.whipTimer - dt);
    this.whipCooldown = Math.max(0, this.whipCooldown - dt);
    this.daggerTimer = Math.max(0, this.daggerTimer - dt);
    this.daggerCooldown = Math.max(0, this.daggerCooldown - dt);
    this.dashTimer = Math.max(0, this.dashTimer - dt);
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
      if (this.hitFlashTimer <= 0) this.hunter.setHitFlash(false);
    }
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.combo = 0;
    }

    // Blood Moon Shield auto-recharge
    if (this.arts.bloodShield > 0 && !this.shieldReady) {
      this.shieldRechargeTimer -= dt;
      if (this.shieldRechargeTimer <= 0) {
        this.shieldReady = true;
      }
    }

    // Movement
    let speedRatio = 0;
    if (this.dashTimer > 0) {
      const dashSpeed = 20.5;
      this.px += this.dashDirX * dashSpeed * dt;
      this.pz += this.dashDirZ * dashSpeed * dt;
      speedRatio = 1;
    } else {
      const { ix, iz } = this.getMoveVector();
      const mag = Math.hypot(ix, iz);
      if (mag > 0.05) {
        const moveSpeed = 7.6;
        this.px += ix * moveSpeed * dt;
        this.pz += iz * moveSpeed * dt;
        this.facing = Math.atan2(ix, iz);
        speedRatio = Math.min(1, mag);
      }
    }

    // Clamp to courtyard arena
    const distFromCenter = Math.hypot(this.px, this.pz);
    const maxR = ARENA_RADIUS - 1.1;
    if (distFromCenter > maxR) {
      this.px = (this.px / distFromCenter) * maxR;
      this.pz = (this.pz / distFromCenter) * maxR;
    }

    this.hunter.root.position.set(this.px, 0, this.pz);
    this.hunter.root.rotation.y = this.facing;
    this.hunter.updateAnimation(
      this.elapsed,
      speedRatio,
      this.whipTimer,
      this.whipDuration,
      this.daggerTimer,
      this.dashTimer,
      this.shieldReady,
      this.arts.silverCross
    );

    // Spawn queue
    if (this.spawnQueue.length > 0) {
      this.spawnTimer -= dt * this.adaptive.spawnRateMult;
      if (this.spawnTimer <= 0 && this.enemies.length < 7) {
        this.spawnNextFromQueue();
        this.spawnTimer = 1.65;
      }
    }

    // Silver Cross Orbit hit check
    if (this.arts.silverCross > 0) {
      for (const [id, cd] of this.orbitHitCooldowns.entries()) {
        if (cd - dt <= 0) this.orbitHitCooldowns.delete(id);
        else this.orbitHitCooldowns.set(id, cd - dt);
      }
      const orbitDmg = 14 + this.arts.silverCross * 8;
      for (const e of [...this.enemies]) {
        if (this.orbitHitCooldowns.has(e.id)) continue;
        const dx = e.root.position.x - this.px;
        const dz = e.root.position.z - this.pz;
        const d = Math.hypot(dx, dz);
        if (Math.abs(d - 2.35) < 0.72 + e.radius * 0.5) {
          this.orbitHitCooldowns.set(e.id, 0.52);
          this.damageEnemy(e, orbitDmg, dx, dz, 3.8);
          this.audio.playHit(false);
        }
      }
    }

    // Enemies update
    for (const e of [...this.enemies]) {
      if (e.hitFlashTimer > 0) {
        e.hitFlashTimer -= dt;
        if (e.hitFlashTimer <= 0) e.setFlash(false);
      }

      // Apply knockback decay
      e.root.position.x += e.knockVx * dt;
      e.root.position.z += e.knockVz * dt;
      e.knockVx *= Math.pow(0.05, dt);
      e.knockVz *= Math.pow(0.05, dt);

      const dx = this.px - e.root.position.x;
      const dz = this.pz - e.root.position.z;
      const dist = Math.hypot(dx, dz) || 0.01;
      e.root.rotation.y = Math.atan2(dx, dz);

      let moving = false;
      let attacking = false;

      if (dist > e.attackRange * 0.85) {
        e.root.position.x += (dx / dist) * e.speed * dt;
        e.root.position.z += (dz / dist) * e.speed * dt;
        moving = true;
      }

      e.attackTimer -= dt;
      if (dist <= e.attackRange + 0.35 && e.attackTimer <= 0) {
        attacking = true;
        e.attackTimer = e.attackCooldown;
        this.damagePlayer(e.damage);
      }

      // Boss Blood Nova shockwave attack
      if (e.kind === "boss") {
        e.bossNovaTimer -= dt;
        if (e.bossNovaTimer <= 0) {
          e.bossNovaTimer = 4.6;
          this.spawnShockRing(
            e.root.position.x,
            e.root.position.z,
            7.8,
            0.95,
            0xe11d48,
            true,
            Math.round(20 * this.adaptive.enemyDamageMult)
          );
          this.audio.playHit(true);
        }
      }

      // Keep enemy inside arena
      const er = Math.hypot(e.root.position.x, e.root.position.z);
      if (er > maxR) {
        e.root.position.x = (e.root.position.x / er) * maxR;
        e.root.position.z = (e.root.position.z / er) * maxR;
      }

      // Billboard HP bar toward camera
      if (e.hpBarGroup.visible) {
        e.hpBarGroup.lookAt(this.camera.position);
      }

      e.animate(this.elapsed, dt, moving, attacking);
    }

    // Daggers update
    for (let i = this.daggers.length - 1; i >= 0; i--) {
      const d = this.daggers[i];
      d.life -= dt;
      d.mesh.position.x += d.vx * dt;
      d.mesh.position.z += d.vz * dt;
      d.mesh.rotation.z += dt * 18;

      let hit = false;
      for (const e of [...this.enemies]) {
        const dx = e.root.position.x - d.mesh.position.x;
        const dz = e.root.position.z - d.mesh.position.z;
        if (Math.hypot(dx, dz) < e.radius + 0.55) {
          this.damageEnemy(e, d.damage, d.vx, d.vz, 4.2);
          this.audio.playHit(false);
          if (this.arts.chainLightning > 0 && Math.random() < 0.45) {
            this.triggerChainLightning(e);
          }
          hit = true;
          break;
        }
      }

      if (hit || d.life <= 0) {
        this.scene.remove(d.mesh);
        this.daggers.splice(i, 1);
      }
    }

    // Soul Orbs magnet & pickup
    for (let i = this.orbs.length - 1; i >= 0; i--) {
      const o = this.orbs[i];
      o.life -= dt;
      o.mesh.rotation.y += dt * 4;
      const dx = this.px - o.mesh.position.x;
      const dz = this.pz - o.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 6.8) {
        const pull = 12 * dt;
        o.mesh.position.x += (dx / (dist || 1)) * pull;
        o.mesh.position.z += (dz / (dist || 1)) * pull;
      }
      if (dist < 1.15) {
        this.gainXp(o.xp);
        if (o.heal > 0) {
          this.hp = Math.min(this.maxHp, this.hp + o.heal);
        }
        this.scene.remove(o.mesh);
        this.orbs.splice(i, 1);
      } else if (o.life <= 0) {
        this.scene.remove(o.mesh);
        this.orbs.splice(i, 1);
      }
    }

    // Shockwave rings
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dt;
      const t = Math.min(1, r.age / r.duration);
      const curR = 0.8 + t * (r.maxRadius - 0.8);
      r.mesh.scale.set(curR, curR, 1);
      (r.mesh.material as THREE.MeshBasicMaterial).opacity = (1 - t) * 0.8;

      if (r.damagesPlayer && !r.hitPlayer) {
        const pd = Math.hypot(this.px - r.mesh.position.x, this.pz - r.mesh.position.z);
        if (Math.abs(pd - curR) < 0.7) {
          r.hitPlayer = true;
          this.damagePlayer(r.damage);
        }
      }

      if (r.age >= r.duration) {
        this.scene.remove(r.mesh);
        this.rings.splice(i, 1);
      }
    }

    // Lightning bolts
    for (let i = this.bolts.length - 1; i >= 0; i--) {
      this.bolts[i].life -= dt;
      if (this.bolts[i].life <= 0) {
        this.scene.remove(this.bolts[i].line);
        this.bolts[i].line.geometry.dispose();
        this.bolts.splice(i, 1);
      }
    }

    // Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      p.vy -= 11 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.1, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;
      const s = Math.max(0.01, p.life / p.maxLife);
      p.mesh.scale.setScalar(s);
      if (p.life <= 0) {
        this.scene.remove(p.mesh);
        this.particles.splice(i, 1);
      }
    }

    // Dynamic Third-Person Camera follow
    const targetCamX = this.px * 0.88;
    const targetCamY = 8.4;
    const targetCamZ = this.pz + 10.6;
    this.camera.position.x += (targetCamX - this.camera.position.x) * Math.min(1, dt * 6);
    this.camera.position.y += (targetCamY - this.camera.position.y) * Math.min(1, dt * 6);
    this.camera.position.z += (targetCamZ - this.camera.position.z) * Math.min(1, dt * 6);

    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      this.camera.position.x += (Math.random() - 0.5) * this.shakeIntensity;
      this.camera.position.y += (Math.random() - 0.5) * this.shakeIntensity;
    }

    this.camera.lookAt(this.px * 0.92, 1.5, this.pz - 2.4);

    // Emit HUD at ~15Hz
    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.065) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
  }

  private gainXp(amount: number): void {
    this.xp += amount;
    while (this.xp >= this.xpNeeded) {
      this.xp -= this.xpNeeded;
      this.level += 1;
      this.xpNeeded = Math.round(this.xpNeeded * 1.38);
      this.maxHp += 12;
      this.hp = Math.min(this.maxHp, this.hp + 20);

      const upgraded = autoUpgradeHunterArt(this.arts, this.level);
      if (upgraded) {
        if (upgraded.id === "bloodShield") {
          this.shieldReady = true;
        }
        this.audio.playLevelUp();
        this.onArtUpgrade(upgraded.meta, upgraded.newLevel);
      }
    }
  }

  public getHudSnapshot(): HudSnapshot {
    const boss = this.enemies.find((e) => e.kind === "boss");
    return {
      mode: this.mode,
      hp: Math.round(this.hp),
      maxHp: this.maxHp,
      level: this.level,
      xp: this.xp,
      xpNeeded: this.xpNeeded,
      wave: this.wave,
      totalWaves: WAVE_SPECS.length,
      kills: this.kills,
      combo: this.combo,
      maxCombo: this.maxCombo,
      dashCooldown: this.dashCooldown,
      daggerCooldown: this.daggerCooldown,
      arts: { ...this.arts },
      bossName: boss ? "Count Malakor — Raja Vampir" : null,
      bossHp: boss ? Math.max(0, Math.round(boss.hp)) : 0,
      bossMaxHp: boss ? boss.maxHp : 1,
      tierName: this.adaptive.tierName,
    };
  }

  private emitHud(): void {
    this.onHud(this.getHudSnapshot());
  }

  private loop = (ts: number): void => {
    this.rafId = requestAnimationFrame(this.loop);
    const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    this.elapsed += dt;

    this.world.update(this.elapsed, dt);

    if (this.mode === "playing") {
      this.updatePlaying(dt);
    } else {
      // Heroic Title / End Camera framing the Hunter (3/4 front-side), Gothic Cathedral & Crimson Blood Moon
      const sway = Math.sin(this.elapsed * 0.35) * 1.4;
      this.camera.position.set(sway, 2.9, 10.2);
      this.camera.lookAt(0, 3.4, -14);
      this.hunter.root.position.set(0, 0, 4.4);
      this.hunter.root.rotation.y = -0.35 + Math.sin(this.elapsed * 0.6) * 0.15;
      this.hunter.updateAnimation(this.elapsed, 0.05, 0, 0.26, 0, 0, false, 1);
    }

    this.renderer.render(this.scene, this.camera);
  };

  public destroy(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    this.audio.stopBgm();
    window.removeEventListener("resize", this.handleResize);
    window.removeEventListener("keydown", this.handleKeyDown);
    window.removeEventListener("keyup", this.handleKeyUp);
    this.renderer.dispose();
  }
}
