import * as THREE from "three";

export interface HunterRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  coatBack: THREE.Mesh;
  whipChain: THREE.Group;
  whipLinks: THREE.Mesh[];
  whipArcMesh: THREE.Mesh;
  shieldMesh: THREE.Mesh;
  orbitGroup: THREE.Group;
  orbitCrosses: THREE.Group[];
  setHitFlash: (active: boolean) => void;
  updateAnimation: (
    time: number,
    speedRatio: number,
    whipTimer: number,
    whipDuration: number,
    daggerTimer: number,
    dashTimer: number,
    shieldReady: boolean,
    orbitLevel: number
  ) => void;
}

function makeWhipArcTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, 256, 0);
  g.addColorStop(0, "rgba(125, 211, 252, 0.0)");
  g.addColorStop(0.35, "rgba(186, 230, 253, 0.45)");
  g.addColorStop(0.82, "rgba(240, 249, 255, 0.92)");
  g.addColorStop(1, "rgba(255, 255, 255, 0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSilverCrossMesh(): THREE.Group {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.95,
    metalness: 0.9,
    roughness: 0.15,
  });
  const vert = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.56, 0.06), mat);
  const horiz = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.06), mat);
  horiz.position.y = 0.09;
  g.add(vert, horiz);
  return g;
}

export function createHunterRig(): HunterRig {
  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x1a1826,
    roughness: 0.62,
    metalness: 0.22,
  });
  const liningMat = new THREE.MeshStandardMaterial({
    color: 0x9f1239,
    roughness: 0.55,
    metalness: 0.15,
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    color: 0x111018,
    roughness: 0.5,
    metalness: 0.28,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0x1e293b,
    metalness: 0.92,
    roughness: 0.18,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xead5c5,
    roughness: 0.72,
    metalness: 0.04,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    roughness: 0.45,
    metalness: 0.3,
  });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });

  const flashableMats = [coatMat, leatherMat, liningMat];

  // === LEGS (Articulated from hip y=0.92) ===
  function makeLeg(side: number): THREE.Group {
    const hip = new THREE.Group();
    hip.position.set(side * 0.16, 0.92, 0);

    const thigh = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.46, 0.22), leatherMat);
    thigh.position.y = -0.22;
    thigh.castShadow = true;
    hip.add(thigh);

    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.48, 0.24), leatherMat);
    boot.position.set(0, -0.66, 0.02);
    boot.castShadow = true;
    hip.add(boot);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.34), leatherMat);
    foot.position.set(0, -0.86, 0.07);
    hip.add(foot);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.06), silverMat);
    buckle.position.set(0, -0.5, 0.12);
    hip.add(buckle);

    return hip;
  }

  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  bodyGroup.add(leftLeg, rightLeg);

  // === TORSO & TAILORED GOTHIC LEATHER COAT ===
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.66, 0.32), coatMat);
  torso.position.y = 1.24;
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Broad sculpted shoulders + silver hunter pauldrons
  const shoulders = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.36), coatMat);
  shoulders.position.y = 1.5;
  shoulders.castShadow = true;
  bodyGroup.add(shoulders);

  for (const side of [-1, 1]) {
    const pauldron = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), silverMat);
    pauldron.position.set(side * 0.36, 1.57, 0);
    pauldron.rotation.z = -side * 0.22;
    pauldron.castShadow = true;
    bodyGroup.add(pauldron);
  }

  // Crimson inner vest / high gothic collar
  const vest = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.54, 0.34), liningMat);
  vest.position.set(0, 1.26, 0.01);
  bodyGroup.add(vest);

  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.34), liningMat);
  collar.position.set(0, 1.62, -0.02);
  bodyGroup.add(collar);

  // Silver bandolier strap across chest
  const bandolier = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.36), silverMat);
  bandolier.position.set(0, 1.28, 0);
  bandolier.rotation.z = 0.56;
  bodyGroup.add(bandolier);

  // Belt & silver buckle
  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.11, 0.35), leatherMat);
  belt.position.y = 0.94;
  bodyGroup.add(belt);
  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.38), silverMat);
  beltBuckle.position.y = 0.94;
  bodyGroup.add(beltBuckle);

  // Flared Coat-Tail (back & sides)
  const coatBack = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.72, 0.08), coatMat);
  coatBack.position.set(0, 0.58, -0.17);
  coatBack.rotation.x = 0.16;
  coatBack.castShadow = true;
  bodyGroup.add(coatBack);

  const coatLiningBack = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.02), liningMat);
  coatLiningBack.position.set(0, 0, 0.04);
  coatBack.add(coatLiningBack);

  // === HEAD, SILVER HAIR & WIDE-BRIM HUNTER HAT (ZERO CONES!) ===
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.78, 0);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.32), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  // Glowing hunter eyes
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.03), eyeMat);
    eye.position.set(side * 0.075, 0.03, 0.16);
    headGroup.add(eye);
  }

  // Flowing silver hair strands framing back and sides
  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.14), hairMat);
  hairBack.position.set(0, -0.04, -0.14);
  headGroup.add(hairBack);

  for (const side of [-1, 1]) {
    const hairSide = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.2), hairMat);
    hairSide.position.set(side * 0.18, -0.03, -0.04);
    headGroup.add(hairSide);
  }

  // Wide-Brim Gothic Hunter Hat (Flat crown + wide brim + crimson ribbon band)
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.19, 0);
  hatGroup.rotation.x = -0.08; // Slight stylish forward tilt

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.045, 20), leatherMat);
  brim.castShadow = true;
  hatGroup.add(brim);

  const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.245, 0.07, 16), liningMat);
  ribbon.position.y = 0.05;
  hatGroup.add(ribbon);

  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.235, 0.22, 16), leatherMat);
  crown.position.y = 0.16;
  crown.castShadow = true;
  hatGroup.add(crown);

  headGroup.add(hatGroup);
  bodyGroup.add(headGroup);

  // === ARMS ===
  // Left Arm (Holy Silver Dagger)
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.42, 1.48, 0);
  const lUpper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.18), coatMat);
  lUpper.position.y = -0.26;
  lUpper.castShadow = true;
  leftArm.add(lUpper);
  const lGlove = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.16), leatherMat);
  lGlove.position.y = -0.56;
  leftArm.add(lGlove);

  // Holy dagger held in left hand
  const daggerBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.44, 0.09),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      metalness: 0.95,
      roughness: 0.1,
    })
  );
  daggerBlade.position.set(0, -0.62, 0.24);
  daggerBlade.rotation.x = Math.PI / 2;
  leftArm.add(daggerBlade);
  bodyGroup.add(leftArm);

  // Right Arm (Glowing Silver Chain-Whip)
  const rightArm = new THREE.Group();
  rightArm.position.set(0.42, 1.48, 0);
  const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.18), coatMat);
  rUpper.position.y = -0.26;
  rUpper.castShadow = true;
  rightArm.add(rUpper);
  const rGlove = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.16), leatherMat);
  rGlove.position.y = -0.56;
  rightArm.add(rGlove);

  const whipHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.3, 8), silverMat);
  whipHandle.position.set(0, -0.62, 0.1);
  whipHandle.rotation.x = Math.PI / 2;
  rightArm.add(whipHandle);

  // Segmented Glowing Silver Chain-Whip Links
  const whipChain = new THREE.Group();
  whipChain.position.set(0, -0.62, 0.22);
  rightArm.add(whipChain);

  const whipLinkMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0x7dd3fc,
    emissiveIntensity: 1.15,
    metalness: 0.95,
    roughness: 0.12,
  });

  const whipLinks: THREE.Mesh[] = [];
  for (let i = 0; i < 10; i++) {
    const link = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.38), whipLinkMat);
    whipChain.add(link);
    whipLinks.push(link);
  }
  bodyGroup.add(rightArm);

  // 3D Sweeping Silver Whip Arc Trail Mesh (attached to root)
  const whipArcGeo = new THREE.RingGeometry(2.6, 4.15, 28, 1, -Math.PI * 0.42, Math.PI * 0.84);
  const whipArcMat = new THREE.MeshBasicMaterial({
    map: makeWhipArcTexture(),
    color: 0xbae6fd,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const whipArcMesh = new THREE.Mesh(whipArcGeo, whipArcMat);
  whipArcMesh.rotation.x = -Math.PI / 2;
  whipArcMesh.position.y = 1.15;
  root.add(whipArcMesh);

  // Blood Moon Shield Aura
  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.42, 20, 16),
    new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.18,
      wireframe: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  shieldMesh.position.y = 1.15;
  shieldMesh.visible = false;
  root.add(shieldMesh);

  // Silver Cross Orbit Group
  const orbitGroup = new THREE.Group();
  orbitGroup.position.y = 1.2;
  root.add(orbitGroup);

  const orbitCrosses: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const c = createSilverCrossMesh();
    c.visible = false;
    orbitGroup.add(c);
    orbitCrosses.push(c);
  }

  return {
    root,
    bodyGroup,
    leftLeg,
    rightLeg,
    leftArm,
    rightArm,
    coatBack,
    whipChain,
    whipLinks,
    whipArcMesh,
    shieldMesh,
    orbitGroup,
    orbitCrosses,
    setHitFlash(active: boolean) {
      for (const m of flashableMats) {
        m.emissive.setHex(active ? 0xe11d48 : 0x000000);
        m.emissiveIntensity = active ? 0.85 : 0;
      }
    },
    updateAnimation(
      time: number,
      speedRatio: number,
      whipTimer: number,
      whipDuration: number,
      daggerTimer: number,
      dashTimer: number,
      shieldReady: boolean,
      orbitLevel: number
    ) {
      // Running leg & arm cycle
      const stride = Math.sin(time * 12) * 0.72 * speedRatio;
      leftLeg.rotation.x = stride;
      rightLeg.rotation.x = -stride;

      // Subtle body bob & dash lean
      bodyGroup.position.y = Math.abs(Math.sin(time * 12)) * 0.08 * speedRatio;
      bodyGroup.rotation.x = dashTimer > 0 ? 0.34 : speedRatio * 0.1;

      // Flowing coat tail sway
      coatBack.rotation.x = 0.16 + speedRatio * 0.38 + (dashTimer > 0 ? 0.35 : 0) + Math.sin(time * 8) * 0.05;

      // Left arm (dagger throw or run swing)
      if (daggerTimer > 0) {
        leftArm.rotation.x = -1.45;
      } else {
        leftArm.rotation.x = -stride * 0.6 - 0.18;
      }

      // Right arm & glowing silver chain-whip unfurl
      if (whipTimer > 0) {
        const progress = 1 - whipTimer / whipDuration; // 0 -> 1
        const sweep = -1.35 + progress * 2.7; // Sweeps wide across front
        rightArm.rotation.x = -1.1;
        rightArm.rotation.y = sweep;

        // Extend glowing chain links outward in a whip curve
        whipLinks.forEach((link, idx) => {
          const t = (idx + 1) / whipLinks.length;
          const dist = t * 3.35;
          const curve = Math.sin(t * Math.PI) * 0.85 * Math.cos(progress * Math.PI);
          link.position.set(curve, Math.sin(t * Math.PI) * 0.2, dist);
          link.rotation.y = curve * 0.5;
          link.scale.set(0.82, 0.82, 0.88);
        });

        // Luminous 3D arc trail
        whipArcMesh.visible = true;
        whipArcMesh.rotation.z = -Math.PI / 2 + (progress - 0.5) * 0.5;
        (whipArcMesh.material as THREE.MeshBasicMaterial).opacity = Math.sin(progress * Math.PI) * 0.52;
      } else {
        rightArm.rotation.x = stride * 0.55 - 0.15;
        rightArm.rotation.y = 0;

        // Coiled glowing chain at hunter's side
        whipLinks.forEach((link, idx) => {
          const angle = idx * 0.48 + time * 1.4;
          link.position.set(Math.cos(angle) * 0.14, -idx * 0.055, 0.08 + Math.sin(angle) * 0.12);
          link.rotation.y = angle;
          link.scale.set(0.65, 0.65, 0.42);
        });
        whipArcMesh.visible = false;
      }

      // Blood Moon Shield visual
      shieldMesh.visible = shieldReady;
      if (shieldReady) {
        shieldMesh.rotation.y = time * 1.4;
        shieldMesh.rotation.x = Math.sin(time * 2) * 0.2;
      }

      // Silver Cross Orbit visual
      const activeCount = orbitLevel <= 0 ? 0 : Math.min(4, orbitLevel + 1);
      orbitGroup.rotation.y = time * (2.6 + orbitLevel * 0.45);
      orbitCrosses.forEach((cross, idx) => {
        const show = idx < activeCount;
        cross.visible = show;
        if (show) {
          const a = (idx / activeCount) * Math.PI * 2;
          const r = 2.35;
          cross.position.set(Math.cos(a) * r, Math.sin(time * 4 + idx) * 0.18, Math.sin(a) * r);
          cross.rotation.y = -a + time * 3.5;
        }
      });
    },
  };
}
