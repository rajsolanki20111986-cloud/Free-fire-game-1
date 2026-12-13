import * as THREE from 'three';

export interface ProfileArenaEnvironment {
  group: THREE.Group;
  lightsGroup: THREE.Group;
  emberPoints: THREE.Points;
  emberBasePositions: Float32Array;
  update: (elapsed: number) => void;
}

function makeProfileCrimsonBackdropTexture(
  maxAnisotropy: number,
): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Deep crimson-magenta cyber city night sky matching Profile showcase
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 256);
  bgGrad.addColorStop(0, '#0c030a');
  bgGrad.addColorStop(0.42, '#2d0618');
  bgGrad.addColorStop(0.76, '#6b0f2b');
  bgGrad.addColorStop(1, '#12030c');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 256);

  // Fiery central crimson-magenta glow + diagonal red slash energy
  const coreGlow = ctx.createRadialGradient(250, 150, 18, 250, 150, 230);
  coreGlow.addColorStop(0, 'rgba(244, 63, 94, 0.72)');
  coreGlow.addColorStop(0.45, 'rgba(220, 38, 38, 0.35)');
  coreGlow.addColorStop(1, 'rgba(15, 3, 10, 0)');
  ctx.fillStyle = coreGlow;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle violet-blue left rim haze matching cyber depth
  const leftGlow = ctx.createRadialGradient(85, 195, 10, 85, 195, 150);
  leftGlow.addColorStop(0, 'rgba(168, 85, 247, 0.42)');
  leftGlow.addColorStop(1, 'rgba(168, 85, 247, 0)');
  ctx.fillStyle = leftGlow;
  ctx.fillRect(0, 0, 512, 256);

  // Distant cyber skyline silhouettes
  const towers = [
    { x: 24, w: 28, h: 78 },
    { x: 64, w: 24, h: 108 },
    { x: 98, w: 34, h: 86 },
    { x: 148, w: 26, h: 122 },
    { x: 186, w: 32, h: 94 },
    { x: 298, w: 34, h: 126 },
    { x: 344, w: 28, h: 96 },
    { x: 386, w: 36, h: 112 },
    { x: 432, w: 28, h: 84 },
    { x: 468, w: 30, h: 70 },
  ];
  for (const t of towers) {
    ctx.fillStyle = 'rgba(14, 4, 14, 0.84)';
    ctx.fillRect(t.x, 226 - t.h, t.w, t.h);
    ctx.fillStyle = 'rgba(244, 63, 94, 0.48)';
    ctx.fillRect(t.x + 3, 228 - t.h, t.w - 6, 3);
  }

  // Stylized crimson crown emblem behind the center character
  ctx.save();
  ctx.translate(256, 98);
  ctx.strokeStyle = 'rgba(239, 68, 68, 0.65)';
  ctx.fillStyle = 'rgba(220, 38, 38, 0.36)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-54, 18);
  ctx.lineTo(-42, -26);
  ctx.lineTo(-16, -2);
  ctx.lineTo(0, -40);
  ctx.lineTo(16, -2);
  ctx.lineTo(42, -26);
  ctx.lineTo(54, 18);
  ctx.lineTo(0, 52);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Horizon red neon mist band
  const mist = ctx.createLinearGradient(0, 175, 0, 256);
  mist.addColorStop(0, 'rgba(244, 63, 94, 0)');
  mist.addColorStop(0.6, 'rgba(239, 68, 68, 0.45)');
  mist.addColorStop(1, 'rgba(12, 3, 10, 0.95)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 175, 512, 81);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function makeProfileFloorTexture(maxAnisotropy: number): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#09030b';
  ctx.fillRect(0, 0, 512, 512);

  const centerRed = ctx.createRadialGradient(256, 260, 14, 256, 260, 230);
  centerRed.addColorStop(0, 'rgba(239, 68, 68, 0.42)');
  centerRed.addColorStop(0.55, 'rgba(190, 18, 60, 0.18)');
  centerRed.addColorStop(1, 'rgba(9, 3, 11, 0)');
  ctx.fillStyle = centerRed;
  ctx.fillRect(0, 0, 512, 512);

  const purpleLeft = ctx.createRadialGradient(90, 200, 10, 90, 200, 190);
  purpleLeft.addColorStop(0, 'rgba(147, 51, 234, 0.25)');
  purpleLeft.addColorStop(1, 'rgba(9, 3, 11, 0)');
  ctx.fillStyle = purpleLeft;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(255, 100, 120, 0.08)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Composite procedural 3D Cyber-Husky companion standing beside the player in Profile.
 */
export function createProfileCyberDog3DGroup(): THREE.Group {
  const root = new THREE.Group();

  const armorDarkMat = new THREE.MeshPhysicalMaterial({
    color: 0x16141c,
    metalness: 0.78,
    roughness: 0.3,
    clearcoat: 0.65,
  });
  const crimsonArmorMat = new THREE.MeshPhysicalMaterial({
    color: 0xb91c1c,
    metalness: 0.72,
    roughness: 0.24,
    clearcoat: 0.8,
  });
  const whiteFurMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.06,
    roughness: 0.78,
  });
  const slateFurMat = new THREE.MeshStandardMaterial({
    color: 0x262936,
    metalness: 0.14,
    roughness: 0.68,
  });
  const glowRedMat = new THREE.MeshStandardMaterial({
    color: 0xff3b1f,
    emissive: 0xff1e00,
    emissiveIntensity: 2.4,
    roughness: 0.2,
  });

  // Armored torso & chest
  const torso = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.14, 0.34, 8, 14),
    armorDarkMat,
  );
  torso.rotation.x = Math.PI / 2;
  torso.position.set(0, 0.36, -0.02);
  root.add(torso);

  const chestArmor = new THREE.Mesh(
    new THREE.SphereGeometry(0.165, 16, 12),
    crimsonArmorMat,
  );
  chestArmor.scale.set(0.95, 1.05, 1.12);
  chestArmor.position.set(0, 0.39, 0.16);
  root.add(chestArmor);

  // Red tactical collar scarf
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.135, 0.032, 8, 20),
    crimsonArmorMat,
  );
  collar.rotation.x = Math.PI / 2 - 0.32;
  collar.position.set(0, 0.47, 0.2);
  root.add(collar);

  // Glowing crimson dorsal cyber spine fin
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(
      new THREE.BoxGeometry(0.036, 0.095 - i * 0.015, 0.085),
      glowRedMat,
    );
    fin.position.set(0, 0.51 - i * 0.02, 0.04 - i * 0.12);
    fin.rotation.x = -0.35;
    root.add(fin);
  }

  // Head + white husky muzzle + pointed dark ears + glowing red eyes
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.57, 0.26);
  root.add(headPivot);

  const skull = new THREE.Mesh(
    new THREE.SphereGeometry(0.128, 16, 14),
    slateFurMat,
  );
  skull.scale.set(0.96, 0.94, 1.08);
  headPivot.add(skull);

  const muzzle = new THREE.Mesh(
    new THREE.BoxGeometry(0.095, 0.075, 0.14),
    whiteFurMat,
  );
  muzzle.position.set(0, -0.028, 0.11);
  headPivot.add(muzzle);

  const nose = new THREE.Mesh(
    new THREE.BoxGeometry(0.042, 0.03, 0.026),
    armorDarkMat,
  );
  nose.position.set(0, -0.005, 0.185);
  headPivot.add(nose);

  const cheekLeft = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 12, 10),
    whiteFurMat,
  );
  cheekLeft.position.set(-0.075, -0.03, 0.04);
  headPivot.add(cheekLeft);

  const cheekRight = cheekLeft.clone();
  cheekRight.position.x = 0.075;
  headPivot.add(cheekRight);

  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(
      new THREE.ConeGeometry(0.046, 0.135, 6),
      slateFurMat,
    );
    ear.position.set(side * 0.072, 0.125, -0.01);
    ear.rotation.z = -side * 0.18;
    headPivot.add(ear);

    const eye = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, 0.018, 0.02),
      glowRedMat,
    );
    eye.position.set(side * 0.05, 0.026, 0.112);
    eye.rotation.z = side * 0.22;
    headPivot.add(eye);
  }

  // 4 Muscled cyber legs + white husky paws
  const legPositions: Array<{ x: number; z: number; front: boolean }> = [
    { x: -0.105, z: 0.16, front: true },
    { x: 0.105, z: 0.16, front: true },
    { x: -0.1, z: -0.16, front: false },
    { x: 0.1, z: -0.16, front: false },
  ];
  for (const lp of legPositions) {
    const upperLeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.034, 0.22, 10),
      lp.front ? crimsonArmorMat : armorDarkMat,
    );
    upperLeg.position.set(lp.x, 0.24, lp.z);
    root.add(upperLeg);

    const lowerLeg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.028, 0.14, 10),
      whiteFurMat,
    );
    lowerLeg.position.set(lp.x, 0.09, lp.z + (lp.front ? 0.015 : -0.01));
    root.add(lowerLeg);

    const paw = new THREE.Mesh(
      new THREE.BoxGeometry(0.068, 0.042, 0.09),
      whiteFurMat,
    );
    paw.position.set(lp.x, 0.021, lp.z + 0.025);
    root.add(paw);
  }

  // Curled fluffy cyber tail
  const tailBase = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.045, 0.18, 6, 10),
    whiteFurMat,
  );
  tailBase.position.set(0, 0.45, -0.27);
  tailBase.rotation.x = -0.68;
  root.add(tailBase);

  const tailTip = new THREE.Mesh(
    new THREE.ConeGeometry(0.048, 0.13, 8),
    crimsonArmorMat,
  );
  tailTip.position.set(0, 0.57, -0.34);
  tailTip.rotation.x = -0.3;
  root.add(tailTip);

  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });

  return root;
}

/**
 * Fiery crimson cyber-stage environment shown behind the character & dog in Profile.
 */
export function createProfileArenaEnvironment(
  maxAnisotropy = 1,
): ProfileArenaEnvironment {
  const group = new THREE.Group();
  const lightsGroup = new THREE.Group();

  const floorTex = makeProfileFloorTexture(maxAnisotropy);
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 18),
    new THREE.MeshStandardMaterial({
      color: 0x160712,
      map: floorTex,
      roughness: 0.2,
      metalness: 0.72,
    }),
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -0.012, -2.5);
  floor.receiveShadow = true;
  group.add(floor);

  // Back fiery crimson-magenta skyline vista
  const vistaTex = makeProfileCrimsonBackdropTexture(maxAnisotropy);
  const vistaMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 7.6),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: vistaTex,
    }),
  );
  vistaMesh.position.set(0.6, 2.55, -7.8);
  group.add(vistaMesh);

  // Neon horizon red rim line across back floor
  const horizonStrip = new THREE.Mesh(
    new THREE.BoxGeometry(16, 0.05, 0.16),
    new THREE.MeshStandardMaterial({
      color: 0xff2a4d,
      emissive: 0xff1e3a,
      emissiveIntensity: 2.6,
    }),
  );
  horizonStrip.position.set(0.5, 0.02, -5.8);
  group.add(horizonStrip);

  // Fiery triple concentric crimson rings directly under character & dog podium
  const crimsonRingMat = new THREE.MeshBasicMaterial({
    color: 0xff1e34,
  });
  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.18, 0.032, 12, 64),
    crimsonRingMat,
  );
  outerRing.rotation.x = Math.PI / 2;
  outerRing.position.set(0.28, 0.025, 0.04);
  group.add(outerRing);

  const midRing = new THREE.Mesh(
    new THREE.RingGeometry(0.82, 0.9, 56),
    new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    }),
  );
  midRing.rotation.x = -Math.PI / 2;
  midRing.position.set(0.28, 0.015, 0.04);
  group.add(midRing);

  const glowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(1.36, 48),
    new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
  );
  glowDisc.rotation.x = -Math.PI / 2;
  glowDisc.position.set(0.28, 0.008, 0.04);
  group.add(glowDisc);

  // Rising crimson & gold embers
  const emberCount = 80;
  const emberPos = new Float32Array(emberCount * 3);
  const emberCol = new Float32Array(emberCount * 3);
  const c1 = new THREE.Color(0xff2a1f);
  const c2 = new THREE.Color(0xf97316);
  const c3 = new THREE.Color(0xf43f5e);

  for (let i = 0; i < emberCount; i++) {
    const s1 = Math.sin(i * 19.31) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin((i + 17) * 71.19) * 24634.6345;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin((i + 53) * 41.73) * 19384.21;
    const r3 = s3 - Math.floor(s3);

    emberPos[i * 3] = (r1 - 0.35) * 6.5;
    emberPos[i * 3 + 1] = 0.08 + r2 * 3.4;
    emberPos[i * 3 + 2] = -4.5 + r3 * 5.2;

    const pick = i % 3 === 0 ? c2 : i % 2 === 0 ? c1 : c3;
    emberCol[i * 3] = pick.r;
    emberCol[i * 3 + 1] = pick.g;
    emberCol[i * 3 + 2] = pick.b;
  }

  const emberBasePositions = Float32Array.from(emberPos);
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  emberGeo.setAttribute('color', new THREE.BufferAttribute(emberCol, 3));

  const emberPoints = new THREE.Points(
    emberGeo,
    new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  group.add(emberPoints);

  // Dramatic warm-crimson + cool-fill lighting on character & dog
  const hemi = new THREE.HemisphereLight(0xfda4af, 0x3b0712, 1.35);
  lightsGroup.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.45);
  keyLight.position.set(-2.5, 4.2, 5.2);
  lightsGroup.add(keyLight);

  const crimsonRim = new THREE.PointLight(0xff1e3a, 24, 13, 1.3);
  crimsonRim.position.set(1.2, 2.0, -2.8);
  lightsGroup.add(crimsonRim);

  const leftVioletFill = new THREE.PointLight(0xc084fc, 14, 11, 1.4);
  leftVioletFill.position.set(-2.6, 1.6, 1.5);
  lightsGroup.add(leftVioletFill);

  const update = (elapsed: number) => {
    const posAttr = emberGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < emberCount; i++) {
      const bx = emberBasePositions[i * 3];
      const by = emberBasePositions[i * 3 + 1];
      const bz = emberBasePositions[i * 3 + 2];
      const speed = 0.25 + (i % 5) * 0.055;
      const wrappedY = ((by + elapsed * speed) % 3.4) + 0.06;
      arr[i * 3] = bx + Math.sin(elapsed * 1.3 + i) * 0.14;
      arr[i * 3 + 1] = wrappedY;
      arr[i * 3 + 2] = bz + Math.cos(elapsed * 1.0 + i * 0.6) * 0.08;
    }
    posAttr.needsUpdate = true;
  };

  return {
    group,
    lightsGroup,
    emberPoints,
    emberBasePositions,
    update,
  };
}
