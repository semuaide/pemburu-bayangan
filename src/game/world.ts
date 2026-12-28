import * as THREE from "three";

export const ARENA_RADIUS = 19.5;

export interface WorldHandles {
  group: THREE.Group;
  update: (time: number, dt: number) => void;
}

function makeCobbleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#171422";
  ctx.fillRect(0, 0, 512, 512);

  const rows = 12;
  const cols = 8;
  const rw = 512 / cols;
  const rh = 512 / rows;

  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (rw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const x = c * rw + offset + 3;
      const y = r * rh + 3;
      const w = rw - 6;
      const h = rh - 6;
      const shade = 34 + ((r * 17 + c * 31) % 24);
      const blue = shade + 14;
      ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${blue})`;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 5);
      ctx.fill();

      // Subtle top-left moonlight highlight
      ctx.strokeStyle = "rgba(186, 200, 230, 0.14)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeStoneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#1b1828";
  ctx.fillRect(0, 0, 256, 256);

  for (let r = 0; r < 8; r++) {
    const off = (r % 2) * 32;
    for (let c = -1; c < 5; c++) {
      const shade = 38 + ((r * 13 + c * 23) % 20);
      ctx.fillStyle = `rgb(${shade}, ${shade - 2}, ${shade + 12})`;
      ctx.fillRect(c * 64 + off + 2, r * 32 + 2, 60, 28);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeRadialGlowTexture(inner: string, mid: string, outer: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.42, mid);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildStoneGargoyleStatue(stoneMat: THREE.Material, darkStoneMat: THREE.Material): THREE.Group {
  const g = new THREE.Group();

  // Carved pedestal plinth
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.35, 1.7), darkStoneMat);
  base.position.y = 0.175;
  base.castShadow = true;
  base.receiveShadow = true;
  g.add(base);

  const shaft = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.85, 1.15), stoneMat);
  shaft.position.y = 1.25;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  g.add(shaft);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.28, 1.5), darkStoneMat);
  cap.position.y = 2.28;
  cap.castShadow = true;
  g.add(cap);

  // Crouching stone gargoyle sculpture on top
  const statue = new THREE.Group();
  statue.position.y = 2.42;

  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.46), stoneMat);
  torso.position.set(0, 0.56, 0.06);
  torso.rotation.x = 0.28;
  torso.castShadow = true;
  statue.add(torso);

  const head = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.36, 0.4), stoneMat);
  head.position.set(0, 1.04, 0.22);
  statue.add(head);

  // Horns
  for (const side of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.06, 0.34, 6), darkStoneMat);
    horn.position.set(side * 0.15, 1.25, 0.16);
    horn.rotation.z = -side * 0.45;
    horn.rotation.x = -0.35;
    statue.add(horn);

    // Muscular stone wings
    const wing = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 0.09), darkStoneMat);
    wing.position.set(side * 0.58, 0.95, -0.22);
    wing.rotation.y = side * 0.52;
    wing.rotation.z = side * 0.28;
    wing.castShadow = true;
    statue.add(wing);

    // Crouching haunches & forearms
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.58, 0.18), stoneMat);
    arm.position.set(side * 0.35, 0.34, 0.32);
    arm.rotation.x = -0.2;
    statue.add(arm);
  }

  g.add(statue);
  return g;
}

export function createGothicWorld(scene: THREE.Scene): WorldHandles {
  const group = new THREE.Group();

  // Atmosphere & Fog
  scene.background = new THREE.Color(0x090714);
  scene.fog = new THREE.FogExp2(0x0f0b1f, 0.017);

  // Lighting: Crimson Blood Moon directional + cool gothic moonlight hemisphere
  const hemi = new THREE.HemisphereLight(0x9ec5fe, 0x261838, 1.05);
  group.add(hemi);

  const moonLight = new THREE.DirectionalLight(0xffb4c6, 1.65);
  moonLight.position.set(-14, 34, -26);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.width = 1024;
  moonLight.shadow.mapSize.height = 1024;
  moonLight.shadow.camera.near = 5;
  moonLight.shadow.camera.far = 95;
  const d = 28;
  moonLight.shadow.camera.left = -d;
  moonLight.shadow.camera.right = d;
  moonLight.shadow.camera.top = d;
  moonLight.shadow.camera.bottom = -d;
  moonLight.shadow.bias = -0.0008;
  group.add(moonLight);

  // Cool silver rim light from front-right so character silhouette reads crisply
  const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.65);
  rimLight.position.set(16, 14, 18);
  group.add(rimLight);

  const cobbleTex = makeCobbleTexture();
  const stoneTex = makeStoneTexture();

  const groundMat = new THREE.MeshStandardMaterial({
    map: cobbleTex,
    roughness: 0.86,
    metalness: 0.12,
  });
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    roughness: 0.82,
    metalness: 0.1,
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x201c30,
    roughness: 0.88,
    metalness: 0.15,
  });
  const ironMat = new THREE.MeshStandardMaterial({
    color: 0x1a1e2e,
    roughness: 0.42,
    metalness: 0.82,
  });

  // 1. Main Gothic Courtyard Floor
  const floor = new THREE.Mesh(new THREE.CylinderGeometry(ARENA_RADIUS + 1.2, ARENA_RADIUS + 2.2, 1.2, 40), groundMat);
  floor.position.y = -0.6;
  floor.receiveShadow = true;
  group.add(floor);

  // Ornate concentric gothic courtyard stone ring + center emblem
  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(6.8, 7.35, 36),
    new THREE.MeshStandardMaterial({ color: 0x47415e, roughness: 0.75, metalness: 0.2, side: THREE.DoubleSide })
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.02;
  innerRing.receiveShadow = true;
  group.add(innerRing);

  const outerTrim = new THREE.Mesh(
    new THREE.TorusGeometry(ARENA_RADIUS + 0.85, 0.35, 8, 48),
    darkStoneMat
  );
  outerTrim.rotation.x = Math.PI / 2;
  outerTrim.position.y = 0.18;
  group.add(outerTrim);

  // 2. Dramatic Stone Bridge extending North (-Z) toward the Cathedral
  const bridgeGroup = new THREE.Group();
  const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(9.6, 1.2, 24), groundMat);
  bridgeDeck.position.set(0, -0.58, -(ARENA_RADIUS + 11.5));
  bridgeDeck.receiveShadow = true;
  bridgeGroup.add(bridgeDeck);

  // Bridge stone parapets & gothic arches underneath
  for (const side of [-1, 1]) {
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.25, 24), stoneMat);
    wall.position.set(side * 4.5, 0.62, -(ARENA_RADIUS + 11.5));
    wall.castShadow = true;
    bridgeGroup.add(wall);

    for (let z = -22; z >= -40; z -= 6) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.9, 1.05), darkStoneMat);
      post.position.set(side * 4.5, 0.95, z);
      post.castShadow = true;
      bridgeGroup.add(post);
    }
  }
  group.add(bridgeGroup);

  // 3. Towering Gothic Cathedral Facade across the bridge (-Z = -43)
  const cathedral = new THREE.Group();
  cathedral.position.set(0, 0, -45);

  const mainWall = new THREE.Mesh(new THREE.BoxGeometry(28, 24, 6), stoneMat);
  mainWall.position.y = 12;
  cathedral.add(mainWall);

  // Twin gothic bell towers
  for (const side of [-1, 1]) {
    const tower = new THREE.Mesh(new THREE.BoxGeometry(6.8, 34, 6.8), stoneMat);
    tower.position.set(side * 12.2, 17, 0.5);
    cathedral.add(tower);

    // Tall spire roof
    const spire = new THREE.Mesh(new THREE.ConeGeometry(4.4, 14, 4), darkStoneMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.set(side * 12.2, 41, 0.5);
    cathedral.add(spire);

    // Gothic lancet window glow on each tower
    const win = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 5.4),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    win.position.set(side * 12.2, 23, 3.96);
    cathedral.add(win);
  }

  // Grand pointed archway portal + Glowing Crimson-Amber Rose Window
  const portalFrame = new THREE.Mesh(new THREE.BoxGeometry(7.6, 10.5, 1.2), darkStoneMat);
  portalFrame.position.set(0, 5.25, 3.1);
  cathedral.add(portalFrame);

  const portalVoid = new THREE.Mesh(
    new THREE.PlaneGeometry(5.2, 8.6),
    new THREE.MeshBasicMaterial({ color: 0x05030a })
  );
  portalVoid.position.set(0, 4.3, 3.74);
  cathedral.add(portalVoid);

  const roseOuter = new THREE.Mesh(
    new THREE.TorusGeometry(3.2, 0.35, 10, 24),
    darkStoneMat
  );
  roseOuter.position.set(0, 15.8, 3.15);
  cathedral.add(roseOuter);

  const roseGlow = new THREE.Mesh(
    new THREE.CircleGeometry(3.0, 24),
    new THREE.MeshBasicMaterial({ color: 0xe11d48 })
  );
  roseGlow.position.set(0, 15.8, 3.12);
  cathedral.add(roseGlow);

  // Spokes inside rose window
  for (let i = 0; i < 6; i++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.18, 6.0, 0.2), darkStoneMat);
    spoke.position.set(0, 15.8, 3.22);
    spoke.rotation.z = (i * Math.PI) / 6;
    cathedral.add(spoke);
  }

  // Central gable
  const gable = new THREE.Mesh(new THREE.ConeGeometry(10.5, 10, 4), darkStoneMat);
  gable.rotation.y = Math.PI / 4;
  gable.position.set(0, 28.5, 0);
  cathedral.add(gable);

  group.add(cathedral);

  // 4. Perimeter Wrought-Iron Gothic Fences & Pillars (leaving bridge opening at north)
  const pillarCount = 16;
  const fenceR = ARENA_RADIUS + 0.65;
  for (let i = 0; i < pillarCount; i++) {
    const angle = (i / pillarCount) * Math.PI * 2;
    const x = Math.sin(angle) * fenceR;
    const z = Math.cos(angle) * fenceR;

    // Skip north bridge entrance (-Z near x=0)
    if (z < -ARENA_RADIUS + 2 && Math.abs(x) < 5.2) continue;

    const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.9, 3.1, 0.9), stoneMat);
    pillar.position.set(x, 1.55, z);
    pillar.rotation.y = angle;
    pillar.castShadow = true;
    group.add(pillar);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.26, 1.12), darkStoneMat);
    cap.position.set(x, 3.18, z);
    cap.rotation.y = angle;
    group.add(cap);

    // Connect fence segment to next pillar if next isn't in bridge opening
    const nextAngle = ((i + 1) / pillarCount) * Math.PI * 2;
    const nx = Math.sin(nextAngle) * fenceR;
    const nz = Math.cos(nextAngle) * fenceR;
    if (nz < -ARENA_RADIUS + 2 && Math.abs(nx) < 5.2) continue;

    const mx = (x + nx) * 0.5;
    const mz = (z + nz) * 0.5;
    const segLen = Math.hypot(nx - x, nz - z);
    const segAngle = Math.atan2(nx - x, nz - z);

    const segGroup = new THREE.Group();
    segGroup.position.set(mx, 0, mz);
    segGroup.rotation.y = segAngle;

    const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, segLen), ironMat);
    railTop.position.y = 2.35;
    segGroup.add(railTop);

    const railBot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, segLen), ironMat);
    railBot.position.y = 0.45;
    segGroup.add(railBot);

    const bars = 8;
    for (let b = 1; b < bars; b++) {
      const bz = -segLen / 2 + (b / bars) * segLen;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.5, 5), ironMat);
      bar.position.set(0, 1.4, bz);
      segGroup.add(bar);
    }

    group.add(segGroup);
  }

  // 5. Four Sculpted Stone Gargoyle Pedestals flanking courtyard & bridge
  const gargoyleCoords: [number, number, number][] = [
    [-5.6, -ARENA_RADIUS + 1.1, 0.35],
    [5.6, -ARENA_RADIUS + 1.1, -0.35],
    [-14.2, -9.2, 0.95],
    [14.2, -9.2, -0.95],
  ];
  for (const [gx, gz, rotY] of gargoyleCoords) {
    const stat = buildStoneGargoyleStatue(stoneMat, darkStoneMat);
    stat.position.set(gx, 0, gz);
    stat.rotation.y = rotY;
    group.add(stat);
  }

  // 6. Six Flickering Blue-Amber Braziers
  const brazierCoords: [number, number][] = [
    [-4.3, -15.5],
    [4.3, -15.5],
    [-13.5, -2.5],
    [13.5, -2.5],
    [-10.5, 11.5],
    [10.5, 11.5],
  ];

  const amberFlames: THREE.Mesh[] = [];
  const blueFlames: THREE.Mesh[] = [];
  const brazierLights: { light: THREE.PointLight; phase: number }[] = [];

  const amberMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const blueMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 });

  brazierCoords.forEach(([bx, bz], idx) => {
    const bGroup = new THREE.Group();
    bGroup.position.set(bx, 0, bz);

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.6, 1.35, 8), darkStoneMat);
    ped.position.y = 0.675;
    ped.castShadow = true;
    bGroup.add(ped);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.38, 0.45, 8), ironMat);
    bowl.position.y = 1.5;
    bGroup.add(bowl);

    // Inner amber flame
    const fAmber = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), amberMat);
    fAmber.position.y = 1.95;
    fAmber.scale.set(0.85, 1.5, 0.85);
    bGroup.add(fAmber);
    amberFlames.push(fAmber);

    // Outer spectral blue flame
    const fBlue = new THREE.Mesh(new THREE.OctahedronGeometry(0.46, 0), blueMat);
    fBlue.position.y = 2.12;
    fBlue.scale.set(0.92, 1.85, 0.92);
    bGroup.add(fBlue);
    blueFlames.push(fBlue);

    // Use 4 real point lights (alternating warm amber & spectral blue) for crisp performance
    if (idx < 4) {
      const pl = new THREE.PointLight(idx % 2 === 0 ? 0xf59e0b : 0x38bdf8, 5.5, 16, 1.5);
      pl.position.set(0, 2.5, 0);
      bGroup.add(pl);
      brazierLights.push({ light: pl, phase: idx * 1.7 });
    }

    group.add(bGroup);
  });

  // 7. Giant Crimson Blood Moon + Halo + Starfield
  const moonGroup = new THREE.Group();
  moonGroup.position.set(0, 29, -62);

  const moonSphere = new THREE.Mesh(
    new THREE.SphereGeometry(9.6, 28, 28),
    new THREE.MeshBasicMaterial({ color: 0xe11d48 })
  );
  moonGroup.add(moonSphere);

  const moonGlowTex = makeRadialGlowTexture(
    "rgba(251, 113, 133, 0.72)",
    "rgba(225, 29, 72, 0.28)",
    "rgba(225, 29, 72, 0)"
  );
  const moonHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: moonGlowTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
  );
  moonHalo.scale.set(42, 42, 1);
  moonGroup.add(moonHalo);
  group.add(moonGroup);

  // Twinkling stars
  const starGeo = new THREE.BufferGeometry();
  const starPos = new Float32Array(240 * 3);
  for (let i = 0; i < 240; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI * 0.42;
    const r = 82;
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = 16 + r * Math.cos(phi) * 0.72;
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta) - 18;
  }
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  const stars = new THREE.Points(
    starGeo,
    new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.45, transparent: true, opacity: 0.75 })
  );
  group.add(stars);

  // 8. Drifting Ground Mist Billboards
  const mistTex = makeRadialGlowTexture(
    "rgba(148, 163, 210, 0.20)",
    "rgba(99, 102, 160, 0.08)",
    "rgba(15, 11, 31, 0)"
  );
  const mists: { sprite: THREE.Sprite; baseX: number; baseZ: number; speed: number; phase: number }[] = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    const dist = 5 + (i % 4) * 4.2;
    const sp = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: mistTex, transparent: true, depthWrite: false, opacity: 0.55 })
    );
    const bx = Math.cos(ang) * dist;
    const bz = Math.sin(ang) * dist;
    sp.position.set(bx, 0.9 + (i % 3) * 0.25, bz);
    sp.scale.set(9.5, 3.2, 1);
    group.add(sp);
    mists.push({ sprite: sp, baseX: bx, baseZ: bz, speed: 0.25 + (i % 3) * 0.12, phase: i * 0.9 });
  }

  scene.add(group);

  return {
    group,
    update(time: number) {
      amberFlames.forEach((f, i) => {
        const s = 1 + Math.sin(time * 13 + i * 2.1) * 0.18;
        f.scale.set(0.85 * s, 1.45 * s, 0.85 * s);
        f.rotation.y = time * 2.5 + i;
      });
      blueFlames.forEach((f, i) => {
        const s = 1 + Math.cos(time * 10 + i * 1.7) * 0.22;
        f.scale.set(0.9 * s, 1.8 * s, 0.9 * s);
        f.rotation.y = -time * 2.1 + i;
      });
      brazierLights.forEach((b) => {
        b.light.intensity = 5.0 + Math.sin(time * 11 + b.phase) * 1.15 + Math.cos(time * 19 + b.phase) * 0.5;
      });
      mists.forEach((m) => {
        m.sprite.position.x = m.baseX + Math.sin(time * m.speed + m.phase) * 2.6;
        m.sprite.position.z = m.baseZ + Math.cos(time * m.speed * 0.8 + m.phase) * 1.8;
      });
    },
  };
}
