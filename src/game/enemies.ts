import * as THREE from "three";

export type EnemyKind = "bat" | "knight" | "gargoyle" | "boss";

export interface EnemyEntity {
  id: number;
  kind: EnemyKind;
  root: THREE.Group;
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  radius: number;
  attackRange: number;
  attackCooldown: number;
  attackTimer: number;
  hitFlashTimer: number;
  knockVx: number;
  knockVz: number;
  bossNovaTimer: number;
  hpBarFill: THREE.Mesh;
  hpBarGroup: THREE.Group;
  animate: (time: number, dt: number, moving: boolean, attacking: boolean) => void;
  setFlash: (on: boolean) => void;
}

let nextEnemyId = 1;

function makeFloatingHpBar(width: number, yOffset: number): { group: THREE.Group; fill: THREE.Mesh } {
  const group = new THREE.Group();
  group.position.y = yOffset;

  const bg = new THREE.Mesh(
    new THREE.PlaneGeometry(width, 0.14),
    new THREE.MeshBasicMaterial({ color: 0x090710, side: THREE.DoubleSide })
  );
  group.add(bg);

  const fill = new THREE.Mesh(
    new THREE.PlaneGeometry(width - 0.04, 0.09),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e, side: THREE.DoubleSide })
  );
  fill.position.z = 0.01;
  group.add(fill);
  group.visible = false;
  return { group, fill };
}

export function createEnemy(
  kind: EnemyKind,
  x: number,
  z: number,
  hpMult: number,
  speedMult: number,
  dmgMult: number
): EnemyEntity {
  const root = new THREE.Group();
  root.position.set(x, 0, z);

  const flashMats: THREE.MeshStandardMaterial[] = [];
  let animateFn: (time: number, dt: number, moving: boolean, attacking: boolean) => void = () => {};

  let baseHp = 55;
  let baseSpeed = 4.6;
  let baseDmg = 12;
  let radius = 0.85;
  let attackRange = 1.65;
  let attackCooldown = 1.25;
  let barY = 2.5;
  let barW = 1.2;

  if (kind === "bat") {
    // === WINGED CRIMSON BAT ===
    baseHp = 38;
    baseSpeed = 6.2;
    baseDmg = 10;
    radius = 0.72;
    attackRange = 1.5;
    attackCooldown = 1.05;
    barY = 2.55;
    barW = 1.0;

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x4c0519, roughness: 0.55, metalness: 0.2 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.65, metalness: 0.1, side: THREE.DoubleSide });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });
    flashMats.push(bodyMat, wingMat);

    const rig = new THREE.Group();
    rig.position.y = 1.55;
    root.add(rig);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), bodyMat);
    torso.scale.set(1, 0.85, 1.25);
    torso.castShadow = true;
    rig.add(torso);

    // Pointed bat ears & glowing yellow eyes
    for (const side of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.28, 0.08), bodyMat);
      ear.position.set(side * 0.16, 0.34, 0.12);
      ear.rotation.z = -side * 0.25;
      rig.add(ear);

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.05), eyeMat);
      eye.position.set(side * 0.13, 0.08, 0.38);
      rig.add(eye);
    }

    const leftWing = new THREE.Group();
    leftWing.position.set(-0.28, 0.05, 0);
    const lwMesh = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.62), wingMat);
    lwMesh.position.set(-0.56, 0, -0.05);
    lwMesh.castShadow = true;
    leftWing.add(lwMesh);
    rig.add(leftWing);

    const rightWing = new THREE.Group();
    rightWing.position.set(0.28, 0.05, 0);
    const rwMesh = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.06, 0.62), wingMat);
    rwMesh.position.set(0.56, 0, -0.05);
    rwMesh.castShadow = true;
    rightWing.add(rwMesh);
    rig.add(rightWing);

    animateFn = (time) => {
      const flap = Math.sin(time * 16 + root.id) * 0.72;
      leftWing.rotation.z = flap;
      rightWing.rotation.z = -flap;
      rig.position.y = 1.55 + Math.sin(time * 6 + root.id) * 0.22;
    };
  } else if (kind === "knight") {
    // === ARMORED BONE KNIGHT WITH TOWER SHIELD & GREATSWORD ===
    baseHp = 95;
    baseSpeed = 3.8;
    baseDmg = 16;
    radius = 0.92;
    attackRange = 2.05;
    attackCooldown = 1.45;
    barY = 2.75;
    barW = 1.35;

    const steelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.38, metalness: 0.85 });
    const boneMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72, metalness: 0.1 });
    const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xbe123c, roughness: 0.5, metalness: 0.25 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    flashMats.push(steelMat, boneMat, crimsonMat);

    const lLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.9, 0.24), steelMat);
    lLeg.position.set(-0.2, 0.45, 0);
    lLeg.castShadow = true;
    const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.9, 0.24), steelMat);
    rLeg.position.set(0.2, 0.45, 0);
    rLeg.castShadow = true;
    root.add(lLeg, rLeg);

    // Ribcage breastplate & armored pauldrons
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.74, 0.38), steelMat);
    chest.position.y = 1.28;
    chest.castShadow = true;
    root.add(chest);

    for (const side of [-1, 1]) {
      const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.42), steelMat);
      pauldron.position.set(side * 0.46, 1.56, 0);
      pauldron.rotation.z = -side * 0.28;
      root.add(pauldron);
    }

    // Skull inside horned iron helm (NO hood!)
    const skull = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.34), boneMat);
    skull.position.y = 1.88;
    root.add(skull);

    const helm = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.22, 0.4), steelMat);
    helm.position.y = 2.04;
    root.add(helm);

    for (const side of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.36, 6), boneMat);
      horn.position.set(side * 0.22, 2.22, 0);
      horn.rotation.z = -side * 0.55;
      root.add(horn);

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.04), eyeMat);
      eye.position.set(side * 0.08, 1.89, 0.18);
      root.add(eye);
    }

    // Left arm with Gothic Tower Shield
    const shieldArm = new THREE.Group();
    shieldArm.position.set(-0.5, 1.44, 0.12);
    const shield = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.15, 0.72), steelMat);
    shield.position.set(-0.1, -0.25, 0.25);
    shield.rotation.y = 0.42;
    shield.castShadow = true;
    const emblem = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.55, 0.16), crimsonMat);
    emblem.position.set(-0.11, -0.2, 0.26);
    emblem.rotation.y = 0.42;
    shieldArm.add(shield, emblem);
    root.add(shieldArm);

    // Right arm with Jagged Greatsword
    const swordArm = new THREE.Group();
    swordArm.position.set(0.5, 1.46, 0);
    const rArmMesh = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.58, 0.2), steelMat);
    rArmMesh.position.y = -0.25;
    swordArm.add(rArmMesh);
    const sword = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.45, 0.18), boneMat);
    sword.position.set(0, -0.45, 0.65);
    sword.rotation.x = Math.PI / 2.2;
    sword.castShadow = true;
    swordArm.add(sword);
    root.add(swordArm);

    animateFn = (time, _dt, moving, attacking) => {
      const s = moving ? Math.sin(time * 8 + root.id) * 0.48 : 0;
      lLeg.rotation.x = s;
      rLeg.rotation.x = -s;
      swordArm.rotation.x = attacking ? -1.45 : -0.2 + s * 0.35;
    };
  } else if (kind === "gargoyle") {
    // === HEAVY STONE GARGOYLE ===
    baseHp = 145;
    baseSpeed = 3.5;
    baseDmg = 22;
    radius = 1.15;
    attackRange = 2.35;
    attackCooldown = 1.65;
    barY = 3.1;
    barW = 1.6;

    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85, metalness: 0.22 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8, metalness: 0.3 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    flashMats.push(stoneMat, darkMat);

    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.15, 0.68), stoneMat);
    torso.position.y = 1.48;
    torso.rotation.x = 0.22;
    torso.castShadow = true;
    root.add(torso);

    const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.48, 0.54), stoneMat);
    head.position.set(0, 2.2, 0.22);
    root.add(head);

    const lWing = new THREE.Group();
    lWing.position.set(-0.46, 1.85, -0.26);
    const lw = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.3, 0.12), darkMat);
    lw.position.set(-0.65, 0.25, -0.15);
    lw.rotation.y = 0.42;
    lw.castShadow = true;
    lWing.add(lw);
    root.add(lWing);

    const rWing = new THREE.Group();
    rWing.position.set(0.46, 1.85, -0.26);
    const rw = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.3, 0.12), darkMat);
    rw.position.set(0.65, 0.25, -0.15);
    rw.rotation.y = -0.42;
    rw.castShadow = true;
    rWing.add(rw);
    root.add(rWing);

    const lArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.92, 0.32), darkMat);
    lArm.position.set(-0.68, 1.18, 0.24);
    lArm.castShadow = true;
    const rArm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.92, 0.32), darkMat);
    rArm.position.set(0.68, 1.18, 0.24);
    rArm.castShadow = true;
    root.add(lArm, rArm);

    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.92, 0.34), darkMat);
      leg.position.set(side * 0.32, 0.46, 0);
      root.add(leg);

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.05), eyeMat);
      eye.position.set(side * 0.13, 2.24, 0.5);
      root.add(eye);
    }

    animateFn = (time, _dt, moving, attacking) => {
      const beat = Math.sin(time * 7 + root.id) * 0.25;
      lWing.rotation.z = beat;
      rWing.rotation.z = -beat;
      const slam = attacking ? -1.3 : moving ? Math.sin(time * 6) * 0.4 : 0;
      lArm.rotation.x = slam;
      rArm.rotation.x = attacking ? -1.3 : -slam;
    };
  } else {
    // === VAMPIRE LORD BOSS: COUNT MALAKOR (Armored & Winged, NO pointed hood!) ===
    baseHp = 540;
    baseSpeed = 4.35;
    baseDmg = 24;
    radius = 1.35;
    attackRange = 2.85;
    attackCooldown = 1.3;
    barY = 3.85;
    barW = 2.2;

    const armorMat = new THREE.MeshStandardMaterial({ color: 0x1e1326, roughness: 0.32, metalness: 0.85 });
    const crimsonPlate = new THREE.MeshStandardMaterial({ color: 0x9f1239, roughness: 0.38, metalness: 0.65 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.6, metalness: 0.08 });
    const crownMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x92400e, metalness: 0.9, roughness: 0.2 });
    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xe11d48,
      emissiveIntensity: 1.2,
      metalness: 0.8,
      roughness: 0.15,
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e });
    flashMats.push(armorMat, crimsonPlate);

    // Tall armored legs
    const lLeg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.2, 0.34), armorMat);
    lLeg.position.set(-0.28, 0.6, 0);
    lLeg.castShadow = true;
    const rLeg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.2, 0.34), armorMat);
    rLeg.position.set(0.28, 0.6, 0);
    rLeg.castShadow = true;
    root.add(lLeg, rLeg);

    // Sculpted Gothic Plate Torso + Open-front Crimson Mantle
    const torso = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.12, 0.52), armorMat);
    torso.position.y = 1.72;
    torso.castShadow = true;
    root.add(torso);

    const chestCrest = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.82, 0.56), crimsonPlate);
    chestCrest.position.y = 1.74;
    root.add(chestCrest);

    const cape = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.9, 0.12), crimsonPlate);
    cape.position.set(0, 1.25, -0.34);
    cape.rotation.x = 0.16;
    cape.castShadow = true;
    root.add(cape);

    // Broad Armored Shoulder Pauldrons
    for (const side of [-1, 1]) {
      const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.56), crimsonPlate);
      pauldron.position.set(side * 0.72, 2.22, 0);
      pauldron.rotation.z = -side * 0.32;
      root.add(pauldron);
    }

    // Aristocratic Vampire Head + Golden Horned Crown
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.5, 0.46), skinMat);
    head.position.y = 2.62;
    root.add(head);

    const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.27, 0.14, 8), crownMat);
    crownBand.position.y = 2.92;
    root.add(crownBand);

    for (const side of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.04), eyeMat);
      eye.position.set(side * 0.11, 2.66, 0.24);
      root.add(eye);

      const spike = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.08), crownMat);
      spike.position.set(side * 0.22, 3.1, 0.04);
      spike.rotation.z = -side * 0.22;
      root.add(spike);
    }

    // Massive Crimson Bat Wings
    const lWing = new THREE.Group();
    lWing.position.set(-0.5, 2.15, -0.36);
    const lw = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.55, 0.1), crimsonPlate);
    lw.position.set(-1.05, 0.35, -0.2);
    lw.rotation.y = 0.38;
    lw.castShadow = true;
    lWing.add(lw);
    root.add(lWing);

    const rWing = new THREE.Group();
    rWing.position.set(0.5, 2.15, -0.36);
    const rw = new THREE.Mesh(new THREE.BoxGeometry(2.15, 1.55, 0.1), crimsonPlate);
    rw.position.set(1.05, 0.35, -0.2);
    rw.rotation.y = -0.38;
    rw.castShadow = true;
    rWing.add(rw);
    root.add(rWing);

    // Dual Crimson Blood-Blades
    const lArm = new THREE.Group();
    lArm.position.set(-0.78, 2.02, 0);
    const lBlade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.75, 0.2), bladeMat);
    lBlade.position.set(0, -0.5, 0.78);
    lBlade.rotation.x = Math.PI / 2.2;
    lArm.add(lBlade);
    root.add(lArm);

    const rArm = new THREE.Group();
    rArm.position.set(0.78, 2.02, 0);
    const rBlade = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.75, 0.2), bladeMat);
    rBlade.position.set(0, -0.5, 0.78);
    rBlade.rotation.x = Math.PI / 2.2;
    rArm.add(rBlade);
    root.add(rArm);

    animateFn = (time, _dt, moving, attacking) => {
      const s = moving ? Math.sin(time * 7) * 0.42 : 0;
      lLeg.rotation.x = s;
      rLeg.rotation.x = -s;
      const flap = Math.sin(time * 4.5) * 0.24;
      lWing.rotation.z = flap;
      rWing.rotation.z = -flap;
      lArm.rotation.x = attacking ? -1.4 : -0.25 + s * 0.4;
      rArm.rotation.x = attacking ? -1.4 : -0.25 - s * 0.4;
    };
  }

  const maxHp = Math.round(baseHp * hpMult);
  const { group: hpBarGroup, fill: hpBarFill } = makeFloatingHpBar(barW, barY);
  root.add(hpBarGroup);

  return {
    id: nextEnemyId++,
    kind,
    root,
    hp: maxHp,
    maxHp,
    speed: baseSpeed * speedMult,
    damage: Math.round(baseDmg * dmgMult),
    radius,
    attackRange,
    attackCooldown,
    attackTimer: 0.4,
    hitFlashTimer: 0,
    knockVx: 0,
    knockVz: 0,
    bossNovaTimer: 4.5,
    hpBarFill,
    hpBarGroup,
    animate: animateFn,
    setFlash(on: boolean) {
      for (const m of flashMats) {
        m.emissive.setHex(on ? 0xfda4af : 0x000000);
        m.emissiveIntensity = on ? 0.9 : 0;
      }
    },
  };
}
