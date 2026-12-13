import * as THREE from 'three';

export interface WeaponSkinPalette {
  id: string;
  label: string;
  accentColor: string;
}

interface PaletteColors {
  primary: number;
  secondary: number;
  darkSteel: number;
  brightSteel: number;
  grip: number;
  emissive: number;
  emissiveIntensity: number;
}

function getWeaponPalette(skin: WeaponSkinPalette): PaletteColors {
  switch (skin.id) {
    case 'frost':
      return {
        primary: 0x0ea5e9,
        secondary: 0x38bdf8,
        darkSteel: 0x162235,
        brightSteel: 0xcbd5e1,
        grip: 0x0f172a,
        emissive: 0x38bdf8,
        emissiveIntensity: 0.95,
      };
    case 'gold':
      return {
        primary: 0xfacc15,
        secondary: 0xfde047,
        darkSteel: 0x261f12,
        brightSteel: 0xfef08a,
        grip: 0x1c1917,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.72,
      };
    case 'plasma':
      return {
        primary: 0x9333ea,
        secondary: 0xc084fc,
        darkSteel: 0x1b1429,
        brightSteel: 0x94a3b8,
        grip: 0x111827,
        emissive: 0xa855f7,
        emissiveIntensity: 0.95,
      };
    case 'venom':
      return {
        primary: 0x16a34a,
        secondary: 0x4ade80,
        darkSteel: 0x12231a,
        brightSteel: 0x94a3b8,
        grip: 0x0f172a,
        emissive: 0x22c55e,
        emissiveIntensity: 0.9,
      };
    case 'inferno':
    default:
      return {
        primary: 0xdc2626,
        secondary: 0xf97316,
        darkSteel: 0x1a1419,
        brightSteel: 0x64748b,
        grip: 0x111827,
        emissive: 0xff4500,
        emissiveIntensity: 1.05,
      };
  }
}

function makeWeaponMaterials(skin: WeaponSkinPalette) {
  const p = getWeaponPalette(skin);

  const skinMetal = new THREE.MeshPhysicalMaterial({
    color: p.primary,
    metalness: 0.82,
    roughness: 0.24,
    clearcoat: 0.75,
    clearcoatRoughness: 0.16,
  });

  const darkReceiver = new THREE.MeshStandardMaterial({
    color: p.darkSteel,
    metalness: 0.82,
    roughness: 0.36,
  });

  const brushedSteel = new THREE.MeshStandardMaterial({
    color: p.brightSteel,
    metalness: 0.94,
    roughness: 0.2,
  });

  const mattePolymer = new THREE.MeshStandardMaterial({
    color: p.grip,
    metalness: 0.12,
    roughness: 0.82,
  });

  const neonTrim = new THREE.MeshStandardMaterial({
    color: p.secondary,
    emissive: p.emissive,
    emissiveIntensity: p.emissiveIntensity,
    metalness: 0.45,
    roughness: 0.22,
  });

  const opticLens = new THREE.MeshPhysicalMaterial({
    color: p.secondary,
    emissive: p.emissive,
    emissiveIntensity: 0.45,
    metalness: 0.15,
    roughness: 0.08,
    clearcoat: 1,
  });

  return {
    skinMetal,
    darkReceiver,
    brushedSteel,
    mattePolymer,
    neonTrim,
    opticLens,
  };
}

function shadowAll(group: THREE.Object3D) {
  group.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
}

function makeAKWalnutWoodTexture(): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const base = ctx.createLinearGradient(0, 0, 512, 256);
  base.addColorStop(0, '#9c451d');
  base.addColorStop(0.35, '#bc5625');
  base.addColorStop(0.7, '#9e411a');
  base.addColorStop(1, '#7a2f12');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 256);

  // Laminated birch/walnut ply bands & organic curved woodgrain streaks
  for (let i = 0; i < 42; i++) {
    const y = (i / 42) * 256;
    ctx.strokeStyle =
      i % 3 === 0
        ? 'rgba(42, 13, 4, 0.42)'
        : i % 2 === 0
          ? 'rgba(180, 92, 34, 0.24)'
          : 'rgba(65, 22, 8, 0.28)';
    ctx.lineWidth = 1.5 + (i % 3) * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      const wave =
        Math.sin(x * 0.018 + i * 0.65) * 4.5 +
        Math.cos(x * 0.045 - i * 0.3) * 1.8;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  // Varnished warm oiled highlight sweep
  const sheen = ctx.createLinearGradient(0, 40, 0, 210);
  sheen.addColorStop(0, 'rgba(255, 210, 160, 0)');
  sheen.addColorStop(0.45, 'rgba(255, 195, 130, 0.14)');
  sheen.addColorStop(1, 'rgba(0, 0, 0, 0.18)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function makeAKStampedSteelTexture(): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const steelGrad = ctx.createLinearGradient(0, 0, 0, 256);
  steelGrad.addColorStop(0, '#2a303c');
  steelGrad.addColorStop(0.5, '#191d26');
  steelGrad.addColorStop(1, '#12151c');
  ctx.fillStyle = steelGrad;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle horizontal parkerized machined brushing
  for (let i = 0; i < 90; i++) {
    const y = (i / 90) * 256;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.09)';
    ctx.fillRect(0, y, 256, 1.5);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function buildAK47(
  mats: ReturnType<typeof makeWeaponMaterials>,
  skin: WeaponSkinPalette,
): THREE.Group {
  const g = new THREE.Group();
  const isClassic = skin.id === 'inferno';
  const isGold = skin.id === 'gold';

  const woodTex = makeAKWalnutWoodTexture();
  const steelTex = makeAKStampedSteelTexture();

  const walnutMat = new THREE.MeshPhysicalMaterial({
    color: isClassic || isGold ? 0xd97736 : 0x6b3b28,
    map: woodTex,
    roughness: 0.3,
    metalness: 0.05,
    clearcoat: 0.72,
    clearcoatRoughness: 0.2,
  });

  const bakeliteMat = new THREE.MeshPhysicalMaterial({
    color: isClassic ? 0x7c2d12 : isGold ? 0x78350f : 0x1e2430,
    roughness: 0.38,
    metalness: 0.1,
    clearcoat: 0.45,
  });

  const receiverSteelMat = isGold
    ? mats.skinMetal
    : new THREE.MeshPhysicalMaterial({
        color: isClassic ? 0x20252f : 0x181d27,
        map: steelTex,
        metalness: 0.88,
        roughness: 0.28,
        clearcoat: 0.3,
      });

  const chromeSteelMat = new THREE.MeshStandardMaterial({
    color: isGold ? 0xfef08a : 0xd1d5db,
    metalness: 0.96,
    roughness: 0.16,
  });

  const gunmetalBarrelMat = new THREE.MeshStandardMaterial({
    color: isGold ? 0xd97706 : 0x171a21,
    map: steelTex,
    metalness: 0.9,
    roughness: 0.26,
  });

  const trimAccentMat = isClassic ? chromeSteelMat : mats.neonTrim;

  // 1. Classic Sloped AK-47 Laminated Walnut Buttstock + Steel Buttplate & Sling Swivel
  const stockShape = new THREE.Shape();
  stockShape.moveTo(-1.14, -0.2);
  stockShape.lineTo(-0.52, -0.02);
  stockShape.lineTo(-0.5, 0.11);
  stockShape.lineTo(-1.13, 0.045);
  stockShape.closePath();
  const stockGeo = new THREE.ExtrudeGeometry(stockShape, {
    depth: 0.088,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 3,
  });
  stockGeo.translate(0, 0, -0.044);
  const stock = new THREE.Mesh(stockGeo, walnutMat);
  g.add(stock);

  const buttplate = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.265, 0.105),
    gunmetalBarrelMat,
  );
  buttplate.position.set(-1.145, -0.078, 0);
  buttplate.rotation.z = -0.03;
  g.add(buttplate);

  const stockTang = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.025, 0.055),
    gunmetalBarrelMat,
  );
  stockTang.position.set(-0.55, 0.105, 0);
  g.add(stockTang);

  const rearSwivel = new THREE.Mesh(
    new THREE.TorusGeometry(0.026, 0.007, 8, 16),
    chromeSteelMat,
  );
  rearSwivel.position.set(-0.98, -0.185, 0);
  g.add(rearSwivel);

  // 2. Stamped Steel Receiver + Magazine Dimples + Rivets
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.165, 0.106),
    receiverSteelMat,
  );
  receiver.position.set(-0.18, 0.04, 0);
  g.add(receiver);

  // Signature AKM stamped magwell dimples + dovetail optics plate
  for (const side of [-1, 1]) {
    const dimple = new THREE.Mesh(
      new THREE.BoxGeometry(0.085, 0.04, 0.012),
      gunmetalBarrelMat,
    );
    dimple.position.set(0.01, -0.005, side * 0.052);
    g.add(dimple);

    for (const rx of [-0.46, -0.34, 0.06, 0.12]) {
      const rivet = new THREE.Mesh(
        new THREE.SphereGeometry(0.01, 8, 8),
        chromeSteelMat,
      );
      rivet.position.set(rx, 0.075, side * 0.054);
      g.add(rivet);
    }
  }

  const sideRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.046, 0.018),
    gunmetalBarrelMat,
  );
  sideRail.position.set(-0.26, 0.04, -0.058);
  g.add(sideRail);

  // 3. Stamped Ribbed Top Dust Cover (half-cylinder arched cleanly over +Y)
  const dustCover = new THREE.Mesh(
    new THREE.CylinderGeometry(0.051, 0.055, 0.54, 16, 1, false, 0, Math.PI),
    receiverSteelMat,
  );
  dustCover.rotation.z = Math.PI / 2;
  dustCover.position.set(-0.24, 0.118, 0);
  g.add(dustCover);

  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.0525, 0.0055, 6, 16, Math.PI),
      trimAccentMat,
    );
    rib.rotation.y = Math.PI / 2;
    rib.position.set(-0.42 + i * 0.095, 0.119, 0);
    g.add(rib);
  }

  // 4. Polished Bolt Carrier + Hooked Charging Handle + AK Selector Lever (Right Side +Z)
  const boltCarrier = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 0.044, 0.022),
    chromeSteelMat,
  );
  boltCarrier.position.set(-0.07, 0.092, 0.052);
  g.add(boltCarrier);

  const chargingStem = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.022, 0.068),
    chromeSteelMat,
  );
  chargingStem.position.set(-0.03, 0.095, 0.082);
  g.add(chargingStem);

  const chargingKnob = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.015, 0.028, 6, 10),
    chromeSteelMat,
  );
  chargingKnob.rotation.x = Math.PI / 2;
  chargingKnob.position.set(-0.03, 0.095, 0.115);
  g.add(chargingKnob);

  const selectorArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.026, 0.012),
    gunmetalBarrelMat,
  );
  selectorArm.position.set(-0.29, 0.06, 0.06);
  selectorArm.rotation.z = -0.14;
  g.add(selectorArm);

  // 5. Rear Tangent Leaf Sight Block
  const rearSightBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.065, 0.072),
    gunmetalBarrelMat,
  );
  rearSightBase.position.set(0.09, 0.145, 0);
  g.add(rearSightBase);

  const rearSightLeaf = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.02, 0.042),
    chromeSteelMat,
  );
  rearSightLeaf.position.set(0.08, 0.18, 0);
  rearSightLeaf.rotation.z = 0.08;
  g.add(rearSightLeaf);

  // 6. Checkered Angled AK Pistol Grip + Trigger Guard & Trigger
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.108, 0.29, 0.076),
    bakeliteMat,
  );
  grip.position.set(-0.4, -0.145, 0);
  grip.rotation.z = -0.36;
  g.add(grip);

  for (let i = 0; i < 5; i++) {
    const checkBand = new THREE.Mesh(
      new THREE.BoxGeometry(0.114, 0.016, 0.082),
      gunmetalBarrelMat,
    );
    checkBand.position.set(-0.37 - i * 0.015, -0.08 - i * 0.038, 0);
    checkBand.rotation.z = -0.36;
    g.add(checkBand);
  }

  const gripCap = new THREE.Mesh(
    new THREE.BoxGeometry(0.116, 0.025, 0.084),
    gunmetalBarrelMat,
  );
  gripCap.position.set(-0.455, -0.275, 0);
  gripCap.rotation.z = -0.36;
  g.add(gripCap);

  const triggerGuard = new THREE.Mesh(
    new THREE.BoxGeometry(0.17, 0.018, 0.044),
    gunmetalBarrelMat,
  );
  triggerGuard.position.set(-0.24, -0.082, 0);
  g.add(triggerGuard);

  const trigger = new THREE.Mesh(
    new THREE.BoxGeometry(0.022, 0.068, 0.018),
    chromeSteelMat,
  );
  trigger.position.set(-0.26, -0.055, 0);
  trigger.rotation.z = -0.28;
  g.add(trigger);

  // 7. Signature Steeply-Curved 30-Round AK-47 Ribbed Banana Magazine
  const magShape = new THREE.Shape();
  magShape.moveTo(-0.095, -0.02);
  magShape.quadraticCurveTo(-0.07, -0.24, 0.06, -0.45);
  magShape.lineTo(0.205, -0.4);
  magShape.quadraticCurveTo(0.085, -0.2, 0.065, -0.02);
  magShape.closePath();
  const magGeo = new THREE.ExtrudeGeometry(magShape, {
    depth: 0.074,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.007,
    bevelSegments: 2,
  });
  magGeo.translate(0, 0, -0.037);
  const magazine = new THREE.Mesh(magGeo, receiverSteelMat);
  g.add(magazine);

  // Stamped magazine reinforcing ribs & steel floorplate
  for (let i = 0; i < 3; i++) {
    const magRib = new THREE.Mesh(
      new THREE.BoxGeometry(0.022, 0.34, 0.084),
      gunmetalBarrelMat,
    );
    magRib.position.set(-0.01 + i * 0.036, -0.21, 0);
    magRib.rotation.z = 0.44;
    g.add(magRib);
  }
  const magBaseplate = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.026, 0.086),
    trimAccentMat,
  );
  magBaseplate.position.set(0.132, -0.428, 0);
  magBaseplate.rotation.z = 0.34;
  g.add(magBaseplate);

  // 8. Upper & Lower Laminated Walnut Handguards + Steel Retainer Ferrule
  const lowerHandguard = new THREE.Mesh(
    new THREE.CylinderGeometry(0.048, 0.054, 0.44, 12),
    walnutMat,
  );
  lowerHandguard.rotation.z = Math.PI / 2;
  lowerHandguard.scale.set(0.92, 1.0, 1.04);
  lowerHandguard.position.set(0.38, 0.058, 0);
  g.add(lowerHandguard);

  const upperHandguard = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.036, 0.41, 12),
    walnutMat,
  );
  upperHandguard.rotation.z = Math.PI / 2;
  upperHandguard.position.set(0.37, 0.132, 0);
  g.add(upperHandguard);

  const handguardRetainer = new THREE.Mesh(
    new THREE.BoxGeometry(0.048, 0.125, 0.095),
    gunmetalBarrelMat,
  );
  handguardRetainer.position.set(0.605, 0.092, 0);
  g.add(handguardRetainer);

  const frontSwivel = new THREE.Mesh(
    new THREE.TorusGeometry(0.022, 0.006, 8, 14),
    chromeSteelMat,
  );
  frontSwivel.position.set(0.605, 0.018, 0.042);
  g.add(frontSwivel);

  // 9. 45-Degree AKM Angled Gas Block, Gas Tube & Underbarrel Cleaning Rod
  const gasTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.24, 12),
    gunmetalBarrelMat,
  );
  gasTube.rotation.z = Math.PI / 2;
  gasTube.position.set(0.68, 0.132, 0);
  g.add(gasTube);

  const gasBlock = new THREE.Mesh(
    new THREE.BoxGeometry(0.09, 0.105, 0.06),
    gunmetalBarrelMat,
  );
  gasBlock.position.set(0.81, 0.102, 0);
  gasBlock.rotation.z = -0.35;
  g.add(gasBlock);

  // Heavy Hammer-Forged Barrel
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.023, 0.027, 0.72, 16),
    gunmetalBarrelMat,
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.92, 0.072, 0);
  g.add(barrel);

  // Signature AK Underbarrel Steel Cleaning Rod
  const cleaningRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.009, 0.009, 0.62, 10),
    chromeSteelMat,
  );
  cleaningRod.rotation.z = Math.PI / 2;
  cleaningRod.position.set(0.85, 0.022, 0);
  g.add(cleaningRod);

  // 10. Hooded AK Front Sight Tower & Post
  const sightTowerBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.068, 0.11, 0.048),
    gunmetalBarrelMat,
  );
  sightTowerBase.position.set(1.13, 0.12, 0);
  g.add(sightTowerBase);

  const sightHood = new THREE.Mesh(
    new THREE.TorusGeometry(0.032, 0.007, 8, 16, Math.PI * 1.4),
    gunmetalBarrelMat,
  );
  sightHood.rotation.y = Math.PI / 2;
  sightHood.rotation.x = -0.35;
  sightHood.position.set(1.13, 0.195, 0);
  g.add(sightHood);

  const frontPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.006, 0.006, 0.042, 8),
    isClassic ? chromeSteelMat : mats.neonTrim,
  );
  frontPost.position.set(1.13, 0.188, 0);
  g.add(frontPost);

  // 11. Iconic 45-Degree Slant-Cut AKM Muzzle Brake
  const muzzleCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.031, 0.031, 0.07, 14),
    gunmetalBarrelMat,
  );
  muzzleCollar.rotation.z = Math.PI / 2;
  muzzleCollar.position.set(1.275, 0.072, 0);
  g.add(muzzleCollar);

  const slantTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.031, 0.06, 14),
    trimAccentMat,
  );
  slantTip.rotation.z = Math.PI / 2 - 0.35;
  slantTip.position.set(1.325, 0.068, 0);
  g.add(slantTip);

  return g;
}

function buildM4A1(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();

  // Buttstock
  const stockShape = new THREE.Shape();
  stockShape.moveTo(-1.12, -0.14);
  stockShape.lineTo(-0.56, 0.04);
  stockShape.lineTo(-0.56, 0.16);
  stockShape.lineTo(-1.15, 0.14);
  stockShape.closePath();
  const stockGeo = new THREE.ExtrudeGeometry(stockShape, {
    depth: 0.09,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.012,
    bevelSegments: 2,
  });
  stockGeo.translate(0, 0, -0.045);
  const stock = new THREE.Mesh(stockGeo, mats.mattePolymer);
  g.add(stock);

  const bufferTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.042, 0.48, 12),
    mats.darkReceiver,
  );
  bufferTube.rotation.z = Math.PI / 2;
  bufferTube.position.set(-0.78, 0.09, 0);
  g.add(bufferTube);

  const stockAccent = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.028, 0.105),
    mats.neonTrim,
  );
  stockAccent.position.set(-0.88, 0.06, 0);
  g.add(stockAccent);

  // Upper & lower receiver
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.21, 0.115),
    mats.darkReceiver,
  );
  receiver.position.set(-0.2, 0.06, 0);
  g.add(receiver);

  const skinPlates = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.12, 0.128),
    mats.skinMetal,
  );
  skinPlates.position.set(-0.18, 0.09, 0);
  g.add(skinPlates);

  // Carry handle + top picatinny rail
  const carryRail = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.07, 0.065),
    mats.skinMetal,
  );
  carryRail.position.set(-0.16, 0.2, 0);
  g.add(carryRail);

  // Dragon crest energy fin along top receiver
  const crest = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.035, 0.03),
    mats.neonTrim,
  );
  crest.position.set(-0.16, 0.255, 0);
  g.add(crest);

  // Pistol grip
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.11, 0.3, 0.085),
    mats.mattePolymer,
  );
  grip.position.set(-0.42, -0.15, 0);
  grip.rotation.z = -0.34;
  g.add(grip);

  const triggerGuard = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.022, 0.05),
    mats.brushedSteel,
  );
  triggerGuard.position.set(-0.27, -0.075, 0);
  g.add(triggerGuard);

  // Curved STANAG magazine
  const mag = new THREE.Mesh(
    new THREE.BoxGeometry(0.145, 0.36, 0.085),
    mats.skinMetal,
  );
  mag.position.set(-0.04, -0.2, 0);
  mag.rotation.z = 0.24;
  g.add(mag);

  const magSpine = new THREE.Mesh(
    new THREE.BoxGeometry(0.032, 0.32, 0.095),
    mats.neonTrim,
  );
  magSpine.position.set(-0.01, -0.2, 0);
  magSpine.rotation.z = 0.24;
  g.add(magSpine);

  // Handguard + vented quad rail
  const handguard = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.068, 0.62, 8),
    mats.darkReceiver,
  );
  handguard.rotation.z = Math.PI / 2;
  handguard.position.set(0.45, 0.09, 0);
  g.add(handguard);

  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(
      new THREE.TorusGeometry(0.072, 0.012, 8, 12),
      mats.neonTrim,
    );
    rib.rotation.y = Math.PI / 2;
    rib.position.set(0.24 + i * 0.13, 0.09, 0);
    g.add(rib);
  }

  // Barrel & front A-frame sight & flash hider
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.028, 0.54, 14),
    mats.brushedSteel,
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.95, 0.09, 0);
  g.add(barrel);

  const frontSight = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.14, 0.035),
    mats.skinMetal,
  );
  frontSight.position.set(0.84, 0.16, 0);
  g.add(frontSight);

  const muzzle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.035, 0.14, 12),
    mats.neonTrim,
  );
  muzzle.rotation.z = Math.PI / 2;
  muzzle.position.set(1.22, 0.09, 0);
  g.add(muzzle);

  return g;
}

function buildMP5(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();

  // Retractable stock rails + shoulder butt
  for (const offsetY of [-0.03, 0.06]) {
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.022, 0.022),
      mats.brushedSteel,
    );
    rail.position.set(-0.72, offsetY, 0);
    g.add(rail);
  }
  const buttPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.065, 0.25, 0.085),
    mats.mattePolymer,
  );
  buttPad.position.set(-0.96, 0.0, 0);
  g.add(buttPad);

  // Compact receiver
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.19, 0.105),
    mats.darkReceiver,
  );
  receiver.position.set(-0.16, 0.06, 0);
  g.add(receiver);

  const topSkin = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.08, 0.115),
    mats.skinMetal,
  );
  topSkin.position.set(-0.16, 0.12, 0);
  g.add(topSkin);

  // Holo reflex optic
  const opticFrame = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.11, 0.085),
    mats.skinMetal,
  );
  opticFrame.position.set(-0.15, 0.22, 0);
  g.add(opticFrame);

  const lens = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.06, 0.095),
    mats.opticLens,
  );
  lens.position.set(-0.15, 0.22, 0);
  g.add(lens);

  // Pistol grip + curved stick magazine
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.28, 0.08),
    mats.mattePolymer,
  );
  grip.position.set(-0.37, -0.14, 0);
  grip.rotation.z = -0.32;
  g.add(grip);

  const stickMag = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.4, 0.07),
    mats.brushedSteel,
  );
  stickMag.position.set(-0.02, -0.22, 0);
  stickMag.rotation.z = 0.28;
  g.add(stickMag);

  const magGlow = new THREE.Mesh(
    new THREE.BoxGeometry(0.025, 0.34, 0.08),
    mats.neonTrim,
  );
  magGlow.position.set(0.0, -0.22, 0);
  magGlow.rotation.z = 0.28;
  g.add(magGlow);

  // Ribbed triangular forend
  const forend = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.14, 0.095),
    mats.mattePolymer,
  );
  forend.position.set(0.36, 0.06, 0);
  g.add(forend);

  // Fluted tactical suppressor barrel
  const suppressor = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.48, 16),
    mats.darkReceiver,
  );
  suppressor.rotation.z = Math.PI / 2;
  suppressor.position.set(0.78, 0.09, 0);
  g.add(suppressor);

  for (let i = 0; i < 3; i++) {
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.062, 0.009, 8, 14),
      mats.neonTrim,
    );
    band.rotation.y = Math.PI / 2;
    band.position.set(0.64 + i * 0.14, 0.09, 0);
    g.add(band);
  }

  return g;
}

function buildM10Shotgun(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();

  // Heavy tactical stock
  const stock = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.17, 0.095),
    mats.mattePolymer,
  );
  stock.position.set(-0.82, -0.02, 0);
  stock.rotation.z = 0.18;
  g.add(stock);

  const buttPad = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.24, 0.1),
    mats.skinMetal,
  );
  buttPad.position.set(-1.1, -0.08, 0);
  g.add(buttPad);

  // Heavy pistol grip
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.25, 0.085),
    mats.mattePolymer,
  );
  grip.position.set(-0.46, -0.13, 0);
  grip.rotation.z = -0.38;
  g.add(grip);

  // Rectangular shotgun receiver
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.18, 0.12),
    mats.darkReceiver,
  );
  receiver.position.set(-0.18, 0.07, 0);
  g.add(receiver);

  const receiverPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.1, 0.132),
    mats.skinMetal,
  );
  receiverPlate.position.set(-0.18, 0.09, 0);
  g.add(receiverPlate);

  // Side shell holder saddle (4 glowing shotgun shells)
  for (let i = 0; i < 4; i++) {
    const shell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 0.095, 10),
      mats.neonTrim,
    );
    shell.position.set(-0.34 + i * 0.065, 0.08, 0.078);
    g.add(shell);
  }

  // Long heavy barrel + underbarrel tubular magazine
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.036, 0.04, 1.05, 14),
    mats.brushedSteel,
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.66, 0.115, 0);
  g.add(barrel);

  const magTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.92, 14),
    mats.darkReceiver,
  );
  magTube.rotation.z = Math.PI / 2;
  magTube.position.set(0.6, 0.045, 0);
  g.add(magTube);

  // Ribbed pump forend
  const forend = new THREE.Mesh(
    new THREE.CylinderGeometry(0.058, 0.058, 0.44, 10),
    mats.skinMetal,
  );
  forend.rotation.z = Math.PI / 2;
  forend.position.set(0.45, 0.045, 0);
  g.add(forend);

  const frontBead = new THREE.Mesh(
    new THREE.BoxGeometry(0.045, 0.045, 0.03),
    mats.neonTrim,
  );
  frontBead.position.set(1.14, 0.165, 0);
  g.add(frontBead);

  return g;
}

function buildSniper(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();

  // Precision thumbhole chassis stock
  const stock = new THREE.Mesh(
    new THREE.BoxGeometry(0.66, 0.18, 0.09),
    mats.skinMetal,
  );
  stock.position.set(-0.84, 0.02, 0);
  g.add(stock);

  const cheekRest = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.07, 0.08),
    mats.neonTrim,
  );
  cheekRest.position.set(-0.82, 0.14, 0);
  g.add(cheekRest);

  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.27, 0.08),
    mats.mattePolymer,
  );
  grip.position.set(-0.56, -0.15, 0);
  grip.rotation.z = -0.3;
  g.add(grip);

  // Long fluted receiver + bolt action knob
  const receiver = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.18, 0.115),
    mats.darkReceiver,
  );
  receiver.position.set(-0.14, 0.07, 0);
  g.add(receiver);

  const boltStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 0.12, 8),
    mats.brushedSteel,
  );
  boltStem.rotation.x = Math.PI / 2.4;
  boltStem.position.set(-0.2, 0.08, 0.09);
  g.add(boltStem);

  const boltKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.034, 12, 10),
    mats.neonTrim,
  );
  boltKnob.position.set(-0.2, 0.05, 0.14);
  g.add(boltKnob);

  // Box magazine
  const boxMag = new THREE.Mesh(
    new THREE.BoxGeometry(0.22, 0.22, 0.085),
    mats.skinMetal,
  );
  boxMag.position.set(-0.08, -0.11, 0);
  g.add(boxMag);

  // High-magnification Scope + Dual Mount Rings + Objective Lens
  const scopeTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.044, 0.62, 16),
    mats.brushedSteel,
  );
  scopeTube.rotation.z = Math.PI / 2;
  scopeTube.position.set(-0.1, 0.27, 0);
  g.add(scopeTube);

  const objectiveBell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.068, 0.046, 0.16, 16),
    mats.skinMetal,
  );
  objectiveBell.rotation.z = Math.PI / 2;
  objectiveBell.position.set(0.24, 0.27, 0);
  g.add(objectiveBell);

  const ocularBell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.044, 0.14, 16),
    mats.darkReceiver,
  );
  ocularBell.rotation.z = Math.PI / 2;
  ocularBell.position.set(-0.42, 0.27, 0);
  g.add(ocularBell);

  const frontLens = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 0.02, 16),
    mats.opticLens,
  );
  frontLens.rotation.z = Math.PI / 2;
  frontLens.position.set(0.32, 0.27, 0);
  g.add(frontLens);

  for (const mountX of [-0.26, 0.06]) {
    const ring = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.1, 0.095),
      mats.neonTrim,
    );
    ring.position.set(mountX, 0.2, 0);
    g.add(ring);
  }

  // Long free-floating barrel + multi-baffle muzzle brake
  const barrel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.032, 0.98, 14),
    mats.brushedSteel,
  );
  barrel.rotation.z = Math.PI / 2;
  barrel.position.set(0.72, 0.09, 0);
  g.add(barrel);

  const muzzleBrake = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.095, 0.085),
    mats.neonTrim,
  );
  muzzleBrake.position.set(1.24, 0.09, 0);
  g.add(muzzleBrake);

  // Bipod legs
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.34, 8),
      mats.brushedSteel,
    );
    leg.position.set(0.42, -0.12, side * 0.09);
    leg.rotation.set(side * 0.35, 0, -0.25);
    g.add(leg);
  }

  return g;
}

function buildDesertEagle(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();

  // Heavy triangular-profile slide
  const slide = new THREE.Mesh(
    new THREE.BoxGeometry(0.96, 0.19, 0.135),
    mats.brushedSteel,
  );
  slide.position.set(0.06, 0.16, 0);
  g.add(slide);

  const slideTopSkin = new THREE.Mesh(
    new THREE.BoxGeometry(0.92, 0.08, 0.145),
    mats.skinMetal,
  );
  slideTopSkin.position.set(0.06, 0.22, 0);
  g.add(slideTopSkin);

  // Glowing front & rear iron sights
  const frontSight = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.045, 0.03),
    mats.neonTrim,
  );
  frontSight.position.set(0.49, 0.28, 0);
  g.add(frontSight);

  const rearSight = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.04, 0.075),
    mats.neonTrim,
  );
  rearSight.position.set(-0.37, 0.28, 0);
  g.add(rearSight);

  // Heavy lower frame + Picatinny under-rail
  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.11, 0.12),
    mats.darkReceiver,
  );
  frame.position.set(0.02, 0.03, 0);
  g.add(frame);

  const railAccent = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.035, 0.13),
    mats.neonTrim,
  );
  railAccent.position.set(0.24, -0.025, 0);
  g.add(railAccent);

  // Trigger guard + trigger
  const guardBottom = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.028, 0.06),
    mats.brushedSteel,
  );
  guardBottom.position.set(-0.07, -0.13, 0);
  g.add(guardBottom);

  const guardFront = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.14, 0.06),
    mats.brushedSteel,
  );
  guardFront.position.set(0.03, -0.07, 0);
  g.add(guardFront);

  // Ergonomic angled heavy grip + extended baseplate
  const grip = new THREE.Mesh(
    new THREE.BoxGeometry(0.21, 0.46, 0.125),
    mats.mattePolymer,
  );
  grip.position.set(-0.28, -0.22, 0);
  grip.rotation.z = -0.34;
  g.add(grip);

  const gripInlay = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.34, 0.136),
    mats.skinMetal,
  );
  gripInlay.position.set(-0.28, -0.22, 0);
  gripInlay.rotation.z = -0.34;
  g.add(gripInlay);

  const basePad = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.055, 0.14),
    mats.neonTrim,
  );
  basePad.position.set(-0.36, -0.44, 0);
  basePad.rotation.z = -0.34;
  g.add(basePad);

  return g;
}

function buildKatana(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();
  const pivot = new THREE.Group();
  pivot.rotation.z = 0.24;
  g.add(pivot);

  // Sweeping curved Katana blade via ExtrudeGeometry
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(-0.42, -0.035);
  bladeShape.quadraticCurveTo(0.35, -0.01, 1.15, 0.15);
  bladeShape.lineTo(1.26, 0.22); // Kissaki tip
  bladeShape.quadraticCurveTo(0.38, 0.065, -0.42, 0.045);
  bladeShape.closePath();

  const bladeGeo = new THREE.ExtrudeGeometry(bladeShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.007,
    bevelSegments: 2,
  });
  bladeGeo.translate(0, 0, -0.011);
  const blade = new THREE.Mesh(bladeGeo, mats.brushedSteel);
  pivot.add(blade);

  // Glowing forged katana edge spine
  const edgeShape = new THREE.Shape();
  edgeShape.moveTo(-0.41, -0.036);
  edgeShape.quadraticCurveTo(0.36, -0.012, 1.15, 0.15);
  edgeShape.lineTo(1.24, 0.205);
  edgeShape.quadraticCurveTo(0.37, 0.006, -0.41, -0.016);
  edgeShape.closePath();
  const edgeGeo = new THREE.ExtrudeGeometry(edgeShape, {
    depth: 0.016,
    bevelEnabled: false,
  });
  edgeGeo.translate(0, 0, -0.008);
  const edgeGlow = new THREE.Mesh(edgeGeo, mats.neonTrim);
  pivot.add(edgeGlow);

  // Ornate Tsuba octagonal handguard
  const tsuba = new THREE.Mesh(
    new THREE.CylinderGeometry(0.135, 0.135, 0.04, 8),
    mats.skinMetal,
  );
  tsuba.rotation.z = Math.PI / 2;
  tsuba.position.set(-0.44, 0.005, 0);
  pivot.add(tsuba);

  const tsubaRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.138, 0.014, 8, 12),
    mats.neonTrim,
  );
  tsubaRim.rotation.y = Math.PI / 2;
  tsubaRim.position.set(-0.44, 0.005, 0);
  pivot.add(tsubaRim);

  // Wrapped Tsuka handle
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.042, 0.048, 0.62, 12),
    mats.mattePolymer,
  );
  handle.rotation.z = Math.PI / 2;
  handle.position.set(-0.77, 0.005, 0);
  pivot.add(handle);

  // Tsuka-ito diamond wrap accents
  for (let i = 0; i < 6; i++) {
    const wrap = new THREE.Mesh(
      new THREE.TorusGeometry(0.047, 0.009, 6, 12),
      mats.skinMetal,
    );
    wrap.rotation.y = Math.PI / 2;
    wrap.position.set(-0.54 - i * 0.085, 0.005, 0);
    pivot.add(wrap);
  }

  // Kashira pommel cap
  const pommel = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.044, 0.07, 12),
    mats.neonTrim,
  );
  pommel.rotation.z = Math.PI / 2;
  pommel.position.set(-1.1, 0.005, 0);
  pivot.add(pommel);

  return g;
}

function buildGrenade(mats: ReturnType<typeof makeWeaponMaterials>): THREE.Group {
  const g = new THREE.Group();

  // Ovoid fragmentation core
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.36, 20, 16),
    mats.darkReceiver,
  );
  body.scale.set(0.92, 1.18, 0.92);
  g.add(body);

  // Equatorial & vertical pineapple armor ribs
  for (const yOff of [-0.17, 0, 0.17]) {
    const r = yOff === 0 ? 0.345 : 0.31;
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.022, 8, 22),
      mats.skinMetal,
    );
    band.rotation.x = Math.PI / 2;
    band.position.y = yOff;
    g.add(band);
  }

  // Glowing energy core emblem on front/back
  const coreRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.024, 10, 20),
    mats.neonTrim,
  );
  coreRing.position.z = 0.31;
  g.add(coreRing);

  const coreGem = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 14, 12),
    mats.neonTrim,
  );
  coreGem.position.z = 0.31;
  g.add(coreGem);

  // Fuse neck collar
  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.14, 0.16, 14),
    mats.brushedSteel,
  );
  neck.position.set(0, 0.45, 0);
  g.add(neck);

  // Safety spoon lever curving down right side
  const spoonTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.055, 0.09),
    mats.skinMetal,
  );
  spoonTop.position.set(0.08, 0.54, 0);
  g.add(spoonTop);

  const spoonArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.055, 0.42, 0.085),
    mats.skinMetal,
  );
  spoonArm.position.set(0.28, 0.34, 0);
  spoonArm.rotation.z = 0.34;
  g.add(spoonArm);

  // Brass safety pull ring
  const pullRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.11, 0.016, 10, 24),
    mats.neonTrim,
  );
  pullRing.position.set(-0.18, 0.48, 0.03);
  pullRing.rotation.y = 0.35;
  g.add(pullRing);

  return g;
}

export function createArmoryWeapon3DGroup(
  weaponId: string,
  skin: WeaponSkinPalette,
): THREE.Group {
  const mats = makeWeaponMaterials(skin);
  let weaponGroup: THREE.Group;

  switch (weaponId) {
    case 'ak47':
      weaponGroup = buildAK47(mats, skin);
      break;
    case 'mp5':
      weaponGroup = buildMP5(mats);
      break;
    case 'm10':
    case 'm1887':
      weaponGroup = buildM10Shotgun(mats);
      break;
    case 'sniper':
    case 'awm':
      weaponGroup = buildSniper(mats);
      break;
    case 'deagle':
      weaponGroup = buildDesertEagle(mats);
      break;
    case 'katana':
      weaponGroup = buildKatana(mats);
      break;
    case 'frag':
    case 'grenade':
      weaponGroup = buildGrenade(mats);
      break;
    case 'm4a1':
    default:
      weaponGroup = buildM4A1(mats);
      break;
  }

  // Slight dramatic display pitch so metallic bevels catch top studio rim lights
  weaponGroup.rotation.x = 0.08;
  shadowAll(weaponGroup);
  return weaponGroup;
}

export interface ArmoryArenaEnvironment {
  group: THREE.Group;
  lightsGroup: THREE.Group;
  emberPoints: THREE.Points;
  emberBasePositions: Float32Array;
  update: (elapsed: number) => void;
}

function makeArmoryVistaTexture(maxAnisotropy: number): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Electric cyan-blue sky opening flanked by crimson tactical haze
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 256);
  skyGrad.addColorStop(0, '#071436');
  skyGrad.addColorStop(0.42, '#1d4ed8');
  skyGrad.addColorStop(0.74, '#38bdf8');
  skyGrad.addColorStop(1, '#0c1026');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle side fire glow tinting outer bay edges
  const leftFire = ctx.createRadialGradient(24, 190, 10, 24, 190, 175);
  leftFire.addColorStop(0, 'rgba(239, 68, 68, 0.55)');
  leftFire.addColorStop(1, 'rgba(239, 68, 68, 0)');
  ctx.fillStyle = leftFire;
  ctx.fillRect(0, 0, 512, 256);

  const rightFire = ctx.createRadialGradient(488, 185, 10, 488, 185, 175);
  rightFire.addColorStop(0, 'rgba(220, 38, 38, 0.5)');
  rightFire.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = rightFire;
  ctx.fillRect(0, 0, 512, 256);

  // Distant cyber city skyline silhouette
  const towers = [
    { x: 54, w: 28, h: 86 },
    { x: 92, w: 24, h: 112 },
    { x: 128, w: 34, h: 74 },
    { x: 174, w: 26, h: 124 },
    { x: 214, w: 38, h: 98 },
    { x: 264, w: 30, h: 132 },
    { x: 308, w: 24, h: 88 },
    { x: 344, w: 36, h: 116 },
    { x: 392, w: 26, h: 92 },
    { x: 430, w: 32, h: 78 },
  ];
  for (const t of towers) {
    ctx.fillStyle = 'rgba(12, 24, 58, 0.78)';
    ctx.fillRect(t.x, 226 - t.h, t.w, t.h);
    ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
    ctx.fillRect(t.x + 3, 228 - t.h, t.w - 6, 3);
  }

  // Horizon mist glow
  const mist = ctx.createLinearGradient(0, 170, 0, 256);
  mist.addColorStop(0, 'rgba(56, 189, 248, 0)');
  mist.addColorStop(0.6, 'rgba(186, 230, 253, 0.35)');
  mist.addColorStop(1, 'rgba(15, 23, 42, 0.92)');
  ctx.fillStyle = mist;
  ctx.fillRect(0, 170, 512, 86);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function makeArmoryFloorTexture(maxAnisotropy: number): THREE.Texture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#0b0915';
  ctx.fillRect(0, 0, 512, 512);

  // Reflection pools: crimson fire edges + electric blue center streak
  const centerPool = ctx.createRadialGradient(256, 200, 12, 256, 200, 220);
  centerPool.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
  centerPool.addColorStop(0.55, 'rgba(37, 99, 235, 0.14)');
  centerPool.addColorStop(1, 'rgba(11, 9, 21, 0)');
  ctx.fillStyle = centerPool;
  ctx.fillRect(0, 0, 512, 512);

  const redPoolL = ctx.createRadialGradient(70, 340, 10, 70, 340, 200);
  redPoolL.addColorStop(0, 'rgba(239, 68, 68, 0.34)');
  redPoolL.addColorStop(1, 'rgba(11, 9, 21, 0)');
  ctx.fillStyle = redPoolL;
  ctx.fillRect(0, 0, 512, 512);

  const redPoolR = ctx.createRadialGradient(440, 340, 10, 440, 340, 200);
  redPoolR.addColorStop(0, 'rgba(249, 115, 22, 0.28)');
  redPoolR.addColorStop(1, 'rgba(11, 9, 21, 0)');
  ctx.fillStyle = redPoolR;
  ctx.fillRect(0, 0, 512, 512);

  // Steel tactical floor seam grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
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

export function createArmoryArenaEnvironment(
  maxAnisotropy = 1,
): ArmoryArenaEnvironment {
  const group = new THREE.Group();
  const lightsGroup = new THREE.Group();

  const floorTex = makeArmoryFloorTexture(maxAnisotropy);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x161224,
    map: floorTex,
    roughness: 0.22,
    metalness: 0.72,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 16), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -0.015, -2.5);
  floor.receiveShadow = true;
  group.add(floor);

  // Distant cyber-blue hangar sky portal vista
  const vistaTex = makeArmoryVistaTexture(maxAnisotropy);
  const vistaMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(11.5, 5.6),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: vistaTex,
    }),
  );
  vistaMesh.position.set(0, 2.2, -9.2);
  group.add(vistaMesh);

  const darkArmorMat = new THREE.MeshStandardMaterial({
    color: 0x13111f,
    metalness: 0.72,
    roughness: 0.42,
  });
  const steelFrameMat = new THREE.MeshStandardMaterial({
    color: 0x1f2438,
    metalness: 0.85,
    roughness: 0.3,
  });
  const crimsonGlowMat = new THREE.MeshStandardMaterial({
    color: 0xff3b1f,
    emissive: 0xff2200,
    emissiveIntensity: 2.3,
    roughness: 0.25,
  });
  const fireOrangeGlowMat = new THREE.MeshStandardMaterial({
    color: 0xfb923c,
    emissive: 0xf97316,
    emissiveIntensity: 2.1,
    roughness: 0.25,
  });
  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 2.1,
    roughness: 0.2,
  });
  const bannerRedMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0x7f1d1d,
    emissiveIntensity: 0.7,
    roughness: 0.65,
  });

  // Back hangar bulkhead left & right wings framing the open center sky bay
  for (const side of [-1, 1]) {
    const bulkhead = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 5.2, 0.5),
      darkArmorMat,
    );
    bulkhead.position.set(side * 4.7, 2.35, -6.2);
    group.add(bulkhead);

    const doorPillar = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 5.2, 0.75),
      steelFrameMat,
    );
    doorPillar.position.set(side * 2.55, 2.35, -6.0);
    group.add(doorPillar);

    const pillarLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 4.4, 0.12),
      side < 0 ? crimsonGlowMat : cyanGlowMat,
    );
    pillarLed.position.set(side * 2.35, 2.25, -5.65);
    group.add(pillarLed);

    // Side walls
    const sideWall = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 5.4, 15.0),
      darkArmorMat,
    );
    sideWall.position.set(side * 6.2, 2.45, -2.0);
    group.add(sideWall);

    // Angled side pillars + glowing fiery ribs along the hangar bay
    for (const pz of [-4.6, -2.4, -0.2, 2.0]) {
      const col = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 5.2, 0.36),
        steelFrameMat,
      );
      col.position.set(side * 5.85, 2.4, pz);
      group.add(col);

      const ribStrip = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 3.8, 0.09),
        crimsonGlowMat,
      );
      ribStrip.position.set(side * 5.65, 2.1, pz);
      group.add(ribStrip);
    }

    // Floor crimson edge light strips
    const floorStrip = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.04, 12.5),
      side < 0 ? fireOrangeGlowMat : crimsonGlowMat,
    );
    floorStrip.position.set(side * 2.7, 0.01, -1.8);
    group.add(floorStrip);
  }

  // Right-wall Armory crimson tactical banners & workbenches (matching reference)
  for (let i = 0; i < 2; i++) {
    const bx = 3.15 + i * 1.15;
    const bz = -4.8 + i * 0.45;
    const banner = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 1.95, 0.05),
      bannerRedMat,
    );
    banner.position.set(bx, 2.75, bz);
    group.add(banner);

    const emblem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.18, 0),
      fireOrangeGlowMat,
    );
    emblem.scale.set(0.85, 1.25, 0.25);
    emblem.position.set(bx, 2.85, bz + 0.04);
    group.add(emblem);
  }

  // Right tactical armory racks & glowing weapon cabinet console
  const rackBase = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.72, 0.75),
    darkArmorMat,
  );
  rackBase.position.set(3.2, 0.36, -3.6);
  group.add(rackBase);

  const rackGlow = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.07, 0.78),
    crimsonGlowMat,
  );
  rackGlow.position.set(3.2, 0.73, -3.6);
  group.add(rackGlow);

  // Left-side glowing crimson-amber crates & tactical rack
  const leftCrate = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 0.85, 0.9),
    steelFrameMat,
  );
  leftCrate.position.set(-3.45, 0.42, -3.5);
  group.add(leftCrate);

  const leftCrateAccent = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 0.08, 0.92),
    fireOrangeGlowMat,
  );
  leftCrateAccent.position.set(-3.45, 0.86, -3.5);
  group.add(leftCrateAccent);

  // Overhead dark industrial ceiling roof & crimson + electric-blue truss light beams
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(13.2, 0.35, 15.0),
    darkArmorMat,
  );
  roof.position.set(0, 4.75, -2.0);
  group.add(roof);

  for (let idx = 0; idx < 4; idx++) {
    const tz = -5.0 + idx * 2.1;
    const beam = new THREE.Mesh(
      new THREE.BoxGeometry(12.0, 0.26, 0.26),
      steelFrameMat,
    );
    beam.position.set(0, 4.45, tz);
    group.add(beam);

    const beamLed = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.08, 0.14),
      idx % 2 === 0 ? cyanGlowMat : crimsonGlowMat,
    );
    beamLed.position.set(0, 4.28, tz);
    group.add(beamLed);
  }

  // Rising fiery ember sparks (3D Points)
  const emberCount = 84;
  const emberPos = new Float32Array(emberCount * 3);
  const emberCol = new Float32Array(emberCount * 3);
  const cFire1 = new THREE.Color(0xff4500);
  const cFire2 = new THREE.Color(0xfacc15);
  const cFire3 = new THREE.Color(0xff1e00);

  for (let i = 0; i < emberCount; i++) {
    // Deterministic spread without Math.random instability
    const s1 = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin((i + 31) * 78.233) * 19341.123;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin((i + 77) * 45.164) * 31874.67;
    const r3 = s3 - Math.floor(s3);

    emberPos[i * 3] = (r1 - 0.5) * 6.8;
    emberPos[i * 3 + 1] = 0.08 + r2 * 3.1;
    emberPos[i * 3 + 2] = -4.2 + r3 * 5.2;

    const pick = i % 3 === 0 ? cFire2 : i % 2 === 0 ? cFire1 : cFire3;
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
      size: 0.068,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  group.add(emberPoints);

  // Dedicated 3-point fiery + cyber-blue studio lighting for Armory stage
  const armoryHemi = new THREE.HemisphereLight(0x60a5fa, 0x3f0a0a, 1.35);
  lightsGroup.add(armoryHemi);

  const fireKeyLight = new THREE.DirectionalLight(0xff934f, 2.4);
  fireKeyLight.position.set(-3.2, 4.4, 5.2);
  lightsGroup.add(fireKeyLight);

  const emberLeftPoint = new THREE.PointLight(0xff3300, 18, 12, 1.4);
  emberLeftPoint.position.set(-2.3, 1.25, 0.6);
  lightsGroup.add(emberLeftPoint);

  const cyanPortalRim = new THREE.PointLight(0x38bdf8, 22, 14, 1.3);
  cyanPortalRim.position.set(0.0, 2.3, -4.2);
  lightsGroup.add(cyanPortalRim);

  const topStudioSpec = new THREE.PointLight(0xfff1db, 14, 10, 1.4);
  topStudioSpec.position.set(0.3, 2.9, 2.0);
  lightsGroup.add(topStudioSpec);

  const update = (elapsed: number) => {
    const posAttr = emberGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < emberCount; i++) {
      const bx = emberBasePositions[i * 3];
      const by = emberBasePositions[i * 3 + 1];
      const bz = emberBasePositions[i * 3 + 2];
      const speed = 0.28 + (i % 5) * 0.06;
      const wrappedY = ((by + elapsed * speed) % 3.2) + 0.05;
      arr[i * 3] = bx + Math.sin(elapsed * 1.4 + i) * 0.14;
      arr[i * 3 + 1] = wrappedY;
      arr[i * 3 + 2] = bz + Math.cos(elapsed * 1.1 + i * 0.7) * 0.08;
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

