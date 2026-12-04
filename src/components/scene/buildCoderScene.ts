import * as THREE from 'three';
import type { PyramidTier, Theme } from '../../data/portfolio';
import {
  PALETTES,
  makeCubeFace,
  makeLaptopLogo,
  makeSideFace,
  makeTierFace,
  makeTopFace,
  makeVisor,
} from './textures';

export type Speaker = 'coder' | 'bot';

/** Live values the React layer writes and the render loop reads every frame. */
export interface SceneLiveState {
  speaker: Speaker;
  talking: boolean;
  progress: number;
  selectedTier: number;
}

export interface SceneOptions {
  theme: Theme;
  tiers: PyramidTier[];
  live: { current: SceneLiveState };
  coderBubble: { current: HTMLDivElement | null };
  botBubble: { current: HTMLDivElement | null };
  onSelectTier?: (tierIdx: number) => void;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/* Layout constants (world units). Wide gaps give a clear floating-stack look. */
const PLINTH = 6.8;
const PLINTH_H = 0.2;
const FLOAT_CLEARANCE = 0.26;
const TIER_W = [4.2, 3.45, 2.7, 1.98, 1.28];
const TIER_H = 0.36;
const GAP = 0.34;
const CUBE = 0.33;
const VIEW = 9.5;
const tierBottom = (i: number) => PLINTH_H + FLOAT_CLEARANCE + i * (TIER_H + GAP);
const tierTop = (i: number) => tierBottom(i) + TIER_H;

/**
 * Builds the isometric "coder + floating engineering pyramid + AI bot" diorama.
 * Returns a dispose function, or null when WebGL is unavailable.
 */
export function buildCoderScene(host: HTMLDivElement, opts: SceneOptions): (() => void) | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return null;
  }

  const pal = PALETTES[opts.theme];
  let cw = host.clientWidth || 600;
  let ch = host.clientHeight || 520;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(cw, ch);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const canvasEl = renderer.domElement;
  canvasEl.style.touchAction = 'pan-y';
  host.innerHTML = '';
  host.appendChild(canvasEl);

  const scene = new THREE.Scene();

  // Orthographic camera centered on the taller floating stack.
  const target = new THREE.Vector3(0.05, 1.15, 0);
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.copy(target).add(new THREE.Vector3(1, 0.84, 1).normalize().multiplyScalar(20));
  camera.lookAt(target);
  const fitCamera = () => {
    const aspect = cw / ch;
    const view = aspect < 1.12 ? VIEW * (1.12 / aspect) : VIEW;
    camera.left = (-view * aspect) / 2;
    camera.right = (view * aspect) / 2;
    camera.top = view / 2;
    camera.bottom = -view / 2;
    camera.updateProjectionMatrix();
  };
  fitCamera();

  // Lighting
  scene.add(new THREE.HemisphereLight(0xfff6ea, pal.ground, pal.hemi));
  const sun = new THREE.DirectionalLight(0xfff0dc, pal.sun);
  sun.position.set(4.5, 13, 7.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 32 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35);
  fill.position.set(-8, 5, 2);
  scene.add(fill);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ opacity: pal.floorShadow })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  const world = new THREE.Group();
  scene.add(world);

  const std = (params: THREE.MeshStandardMaterialParameters) =>
    new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0, ...params });
  const addEdges = (mesh: THREE.Mesh, opacity = pal.edgeOpacity) => {
    const lines = new THREE.LineSegments(
      new THREE.EdgesGeometry(mesh.geometry, 20),
      new THREE.LineBasicMaterial({ color: pal.edge, transparent: true, opacity })
    );
    mesh.add(lines);
    return lines;
  };
  const cylinderBetween = (a: THREE.Vector3, b: THREE.Vector3, r: number, mat: THREE.Material) => {
    const dir = new THREE.Vector3().subVectors(b, a);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 10), mat);
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return mesh;
  };

  /* ---------- Plinth ---------- */
  const plinthSide = std({ color: pal.plinthSide });
  const plinthTop = std({ map: makeTopFace(PLINTH, PLINTH, pal.plinth, pal.plinthLine, 'dots') });
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(PLINTH, PLINTH_H, PLINTH), [
    plinthSide, plinthSide, plinthTop, plinthSide, plinthSide, plinthSide,
  ]);
  plinth.position.y = PLINTH_H / 2;
  plinth.receiveShadow = true;
  plinth.castShadow = true;
  addEdges(plinth);
  world.add(plinth);

  /* ---------- Subtle vertical suspension guide lines ---------- */
  const guideBottom = PLINTH_H;
  const guideTop = tierTop(TIER_W.length - 1) + 0.12;
  const guideCorners = [
    [-0.58, -0.58],
    [0.58, -0.58],
    [0.58, 0.58],
    [-0.58, 0.58],
  ];
  guideCorners.forEach(([gx, gz]) => {
    const gGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(gx, guideBottom, gz),
      new THREE.Vector3(gx, guideTop, gz),
    ]);
    const gMat = new THREE.LineDashedMaterial({
      color: pal.edge,
      dashSize: 0.1,
      gapSize: 0.12,
      transparent: true,
      opacity: 0.24,
    });
    const gLine = new THREE.Line(gGeo, gMat);
    gLine.computeLineDistances();
    world.add(gLine);
  });

  /* ---------- Floating stepped pyramid ---------- */
  interface TierRecord {
    group: THREE.Group;
    mesh: THREE.Mesh;
    baseY: number;
    mats: THREE.MeshStandardMaterial[];
    normalFrontMap: THREE.CanvasTexture;
    boldFrontMap: THREE.CanvasTexture;
    frontMat: THREE.MeshStandardMaterial;
    sideMat: THREE.MeshStandardMaterial;
    highlightFrame: THREE.LineSegments;
    baseEdgeMat: THREE.LineBasicMaterial;
  }
  const tierRecords: TierRecord[] = [];
  const tierHitTargets: THREE.Mesh[] = [];
  const accentColor = new THREE.Color(pal.accent);

  TIER_W.forEach((w, i) => {
    const sideHex = pal.sides[i];
    const tier = opts.tiers[i];
    const normalFrontMap = makeTierFace(tier?.num ?? `0${i + 1}`, tier?.short ?? '', w, TIER_H, sideHex, pal, false);
    const boldFrontMap = makeTierFace(tier?.num ?? `0${i + 1}`, tier?.short ?? '', w, TIER_H, sideHex, pal, true);

    const sideMat = std({
      map: makeSideFace(w, TIER_H, sideHex),
      emissive: accentColor,
      emissiveIntensity: 0,
      transparent: true,
      opacity: 1,
    });
    const frontMat = std({
      map: normalFrontMap,
      emissive: accentColor,
      emissiveIntensity: 0,
      transparent: true,
      opacity: 1,
    });
    const topMat = std({
      map: makeTopFace(w, w, pal.top, pal.topLine, 'grid'),
      emissive: accentColor,
      emissiveIntensity: 0,
      transparent: true,
      opacity: 1,
    });

    const mats = [sideMat, sideMat, topMat, sideMat, frontMat, sideMat];
    const group = new THREE.Group();
    const baseY = tierBottom(i) + TIER_H / 2;
    group.position.y = baseY;

    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, TIER_H, w), mats);
    mesh.userData.tierIdx = i;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    const baseEdges = addEdges(mesh);
    const baseEdgeMat = baseEdges.material as THREE.LineBasicMaterial;

    // Expanded sharp accent wireframe frame shown when this tier is selected.
    const highlightFrame = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(w + 0.08, TIER_H + 0.06, w + 0.08), 20),
      new THREE.LineBasicMaterial({ color: pal.accent, transparent: true, opacity: 0 })
    );
    group.add(mesh);
    group.add(highlightFrame);
    world.add(group);

    tierHitTargets.push(mesh);
    tierRecords.push({
      group,
      mesh,
      baseY,
      mats,
      normalFrontMap,
      boldFrontMap,
      frontMat,
      sideMat,
      highlightFrame,
      baseEdgeMat,
    });
  });

  /* ---------- Summit group attached above Tier 05 ---------- */
  const summitGroup = new THREE.Group();
  summitGroup.position.y = TIER_H / 2; // relative to tier 4 center
  tierRecords[TIER_W.length - 1].group.add(summitGroup);

  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.56), std({ color: pal.cream }));
  pedestal.position.y = 0.04;
  pedestal.castShadow = true;
  addEdges(pedestal);
  summitGroup.add(pedestal);

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(0.38, 0.42, 4, 1),
    new THREE.MeshBasicMaterial({ color: pal.accent, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  );
  halo.rotation.set(-Math.PI / 2, 0, Math.PI / 4);
  halo.position.y = 0.09;
  summitGroup.add(halo);

  const crystal = new THREE.Group();
  crystal.position.y = 0.65;
  const core = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.23, 0),
    std({ color: pal.accent, emissive: accentColor, emissiveIntensity: 0.25, roughness: 0.3, flatShading: true })
  );
  core.castShadow = true;
  crystal.add(core);
  const wire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.4, 0)),
    new THREE.LineBasicMaterial({ color: pal.accent, transparent: true, opacity: 0.72 })
  );
  crystal.add(wire);
  summitGroup.add(crystal);

  /* ---------- Tech cubes attached to floating tiers or plinth ---------- */
  const cubeSpecs: {
    label: string;
    bg: string;
    fg: string;
    tierIdx: number; // -1 = plinth
    pos: [number, number, number];
    rot: number;
  }[] = [
    { label: 'BOOT', bg: '#4f7d3d', fg: '#fbf7ef', tierIdx: 0, pos: [1.35, TIER_H / 2, 1.72], rot: 0.1 },
    { label: 'JAVA', bg: pal.accent, fg: '#fbf7ef', tierIdx: 1, pos: [1.05, TIER_H / 2, 1.4], rot: -0.12 },
    { label: 'SQL', bg: '#2f5a8a', fg: '#fbf7ef', tierIdx: 2, pos: [1.05, TIER_H / 2, -0.35], rot: 0.15 },
    { label: 'JUNIT', bg: '#1d1612', fg: '#f3e9dc', tierIdx: -1, pos: [2.82, PLINTH_H, 1.2], rot: 0.12 },
    { label: 'REACT', bg: '#1b2733', fg: '#61dafb', tierIdx: -1, pos: [2.85, PLINTH_H, 0.76], rot: -0.06 },
    { label: 'RAG', bg: '#d27a48', fg: '#1d1612', tierIdx: -1, pos: [2.81, PLINTH_H + CUBE, 1.16], rot: 0.32 },
  ];
  cubeSpecs.forEach((c) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(CUBE, CUBE, CUBE),
      std({ map: makeCubeFace(c.label, c.bg, c.fg, pal), roughness: 0.5 })
    );
    mesh.position.set(c.pos[0], c.pos[1] + CUBE / 2, c.pos[2]);
    mesh.rotation.y = c.rot;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    addEdges(mesh, pal.edgeOpacity + 0.1);
    if (c.tierIdx >= 0 && tierRecords[c.tierIdx]) {
      tierRecords[c.tierIdx].group.add(mesh);
    } else {
      world.add(mesh);
    }
  });

  /* ---------- Coder character ---------- */
  const coder = new THREE.Group();
  const pantsMat = std({ color: '#2a323f' });
  const shoeMat = std({ color: '#161b22' });
  const hoodieMat = std({ color: '#2f6f68', roughness: 0.75 });
  const hoodieDark = std({ color: '#24564f', roughness: 0.8 });
  const skinMat = std({ color: '#e3ae8b', roughness: 0.7 });
  const hairMat = std({ color: '#1d1714', roughness: 0.9 });
  const headsetMat = std({ color: pal.accent, roughness: 0.4 });
  const headsetDark = std({ color: '#22201e', roughness: 0.5 });
  const metalMat = std({ color: '#c3c9d2', metalness: 0.35, roughness: 0.35 });
  const inkMat = new THREE.MeshBasicMaterial({ color: '#141210' });
  const creamMat = std({ color: pal.cream });

  [-1, 1].forEach((s) => {
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.32), shoeMat);
    shoe.position.set(0.13 * s, 0.05, 0.04);
    coder.add(shoe);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.1, 0.52, 12), pantsMat);
    leg.position.set(0.13 * s, 0.36, 0);
    coder.add(leg);
  });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.72, 20), hoodieMat);
  torso.position.y = 0.96;
  coder.add(torso);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 10, 24), hoodieDark);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.31;
  coder.add(collar);
  const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.04), hoodieDark);
  pocket.position.set(0, 0.8, 0.335);
  coder.add(pocket);
  [-1, 1].forEach((s) => {
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 6), creamMat);
    string.position.set(0.07 * s, 1.18, 0.31);
    coder.add(string);
  });

  [-1, 1].forEach((s) => {
    const shoulder = new THREE.Vector3(0.33 * s, 1.22, 0.02);
    const elbow = new THREE.Vector3(0.36 * s, 0.94, 0.16);
    const hand = new THREE.Vector3(0.24 * s, 0.95, 0.44);
    coder.add(cylinderBetween(shoulder, elbow, 0.085, hoodieMat));
    coder.add(cylinderBetween(elbow, hand, 0.075, hoodieMat));
    const joint = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), hoodieMat);
    joint.position.copy(elbow);
    coder.add(joint);
    const palm = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), skinMat);
    palm.position.copy(hand);
    coder.add(palm);
  });

  const head = new THREE.Group();
  head.position.y = 1.68;
  coder.add(head);
  head.add(new THREE.Mesh(new THREE.SphereGeometry(0.31, 28, 24), skinMat));
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.325, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMat
  );
  hairCap.rotation.x = -0.32;
  hairCap.position.set(0, 0.02, -0.02);
  head.add(hairCap);

  const eyes: THREE.Mesh[] = [];
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), inkMat);
    eye.position.set(0.105 * s, 0.02, 0.29);
    eye.scale.z = 0.6;
    head.add(eye);
    eyes.push(eye);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.018, 0.02), hairMat);
    brow.position.set(0.105 * s, 0.1, 0.275);
    brow.rotation.z = -0.12 * s;
    head.add(brow);
  });
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.02, 0.02), inkMat);
  mouth.position.set(0, -0.1, 0.29);
  head.add(mouth);

  head.add(new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.028, 8, 32, Math.PI), headsetDark));
  [-1, 1].forEach((s) => {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.09, 20), headsetMat);
    cup.rotation.z = Math.PI / 2;
    cup.position.set(0.34 * s, 0, 0);
    head.add(cup);
  });
  const micEnd = new THREE.Vector3(-0.16, -0.14, 0.28);
  head.add(cylinderBetween(new THREE.Vector3(-0.36, -0.04, 0.05), micEnd, 0.012, headsetDark));
  const micTip = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), inkMat);
  micTip.position.copy(micEnd);
  head.add(micTip);

  const laptop = new THREE.Group();
  laptop.position.set(0, 0.99, 0.5);
  coder.add(laptop);
  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.035, 0.42), metalMat);
  addEdges(laptopBase, 0.35);
  laptop.add(laptopBase);
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.018, 0.21);
  lidPivot.rotation.x = 0.28;
  laptop.add(lidPivot);
  const screenMat = new THREE.MeshStandardMaterial({
    color: '#0e1622',
    emissive: new THREE.Color('#4aa8ff'),
    emissiveIntensity: 0.4,
    roughness: 0.3,
  });
  const logoMat = std({ map: makeLaptopLogo(pal), metalness: 0.3, roughness: 0.4 });
  const lid = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.42, 0.028), [
    metalMat, metalMat, metalMat, metalMat, logoMat, screenMat,
  ]);
  lid.position.y = 0.21;
  addEdges(lid, 0.35);
  lidPivot.add(lid);

  coder.scale.setScalar(0.95);
  coder.position.set(-2.05, PLINTH_H, 2.75);
  coder.rotation.y = 0.96;
  coder.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = true;
  });
  world.add(coder);

  /* ---------- AI companion bot ---------- */
  const BOT_BASE = new THREE.Vector3(3.15, 2.45, -1.65);
  const bot = new THREE.Group();
  bot.position.copy(BOT_BASE);
  const botMat = std({ color: pal.bot, roughness: 0.45 });
  bot.add(new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 24), botMat));
  const puffs: [number, number, number, number][] = [
    [-0.17, 0.25, -0.03, 0.16],
    [0.02, 0.32, -0.02, 0.18],
    [0.2, 0.23, -0.04, 0.15],
    [-0.31, 0.04, -0.05, 0.12],
    [0.31, 0.04, -0.05, 0.12],
  ];
  puffs.forEach(([x, y, z, r]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 16), botMat);
    puff.position.set(x, y, z);
    bot.add(puff);
  });

  const plateMat = std({ color: '#101521', roughness: 0.4 });
  const visorOn = makeVisor('>_');
  const visorOff = makeVisor('>');
  const visorMat = new THREE.MeshBasicMaterial({ map: visorOn });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.26, 0.06), [
    plateMat, plateMat, plateMat, plateMat, visorMat, plateMat,
  ]);
  plate.position.set(0, -0.01, 0.3);
  addEdges(plate, 0.3);
  bot.add(plate);

  const antennaTop = new THREE.Vector3(0.16, 0.66, -0.02);
  bot.add(cylinderBetween(new THREE.Vector3(0.1, 0.45, -0.02), antennaTop, 0.013, inkMat));
  const tipMat = std({ color: pal.accent, emissive: accentColor, emissiveIntensity: 0.25 });
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), tipMat);
  tip.position.copy(antennaTop);
  bot.add(tip);

  [[-0.36, -0.14, 0.06], [0.36, -0.14, 0.08]].forEach(([x, y, z]) => {
    const handM = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 12), botMat);
    handM.position.set(x, y, z);
    bot.add(handM);
  });
  const glass = new THREE.Group();
  glass.position.set(0.47, -0.02, 0.13);
  glass.rotation.y = -0.4;
  glass.add(new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.016, 8, 24), inkMat));
  glass.add(
    new THREE.Mesh(
      new THREE.CircleGeometry(0.075, 24),
      new THREE.MeshBasicMaterial({ color: '#cfe6ff', transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    )
  );
  bot.add(glass);
  bot.add(cylinderBetween(new THREE.Vector3(0.38, -0.15, 0.08), new THREE.Vector3(0.45, -0.1, 0.11), 0.016, inkMat));
  bot.traverse((o) => {
    if (o instanceof THREE.Mesh) o.castShadow = true;
  });
  world.add(bot);

  /* ---------- RAG beam + data packets ---------- */
  const beamGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
  const beamMat = new THREE.LineDashedMaterial({
    color: pal.accent,
    dashSize: 0.12,
    gapSize: 0.08,
    transparent: true,
    opacity: 0.3,
  });
  const beam = new THREE.Line(beamGeo, beamMat);
  world.add(beam);

  const packetMat = new THREE.MeshBasicMaterial({ color: pal.accent });
  const packets = [0, 1, 2].map((k) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), packetMat);
    m.scale.setScalar(1 - k * 0.25);
    m.visible = false;
    world.add(m);
    return m;
  });
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3());

  /* ---------- Interaction (Drag Rotate + Click Tier) ---------- */
  let dragging = false;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let targetRot = 0;
  let currentRot = 0;
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();

  const onDown = (e: PointerEvent) => {
    dragging = true;
    downX = e.clientX;
    downY = e.clientY;
    lastX = e.clientX;
    canvasEl.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!dragging) return;
    targetRot = clamp(targetRot + (e.clientX - lastX) * 0.006, -0.85, 0.85);
    lastX = e.clientX;
  };
  const onUp = (e: PointerEvent) => {
    const wasClick = dragging && Math.hypot(e.clientX - downX, e.clientY - downY) < 6;
    dragging = false;
    canvasEl.releasePointerCapture?.(e.pointerId);

    if (wasClick && opts.onSelectTier) {
      const rect = canvasEl.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(tierHitTargets, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.tierIdx as number;
        opts.onSelectTier(idx);
      }
    }
  };
  canvasEl.addEventListener('pointerdown', onDown);
  canvasEl.addEventListener('pointermove', onMove);
  canvasEl.addEventListener('pointerup', onUp);
  canvasEl.addEventListener('pointercancel', onUp);

  const ro = new ResizeObserver(() => {
    cw = host.clientWidth || cw;
    ch = host.clientHeight || ch;
    renderer.setSize(cw, ch);
    fitCamera();
  });
  ro.observe(host);

  let inView = true;
  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
        })
      : null;
  io?.observe(host);

  /* ---------- Speech bubble anchoring ---------- */
  const proj = new THREE.Vector3();
  const placeBubble = (el: HTMLDivElement | null, anchor: THREE.Vector3, tail: 'left' | 'right') => {
    if (!el) return;
    proj.copy(anchor).project(camera);
    const ax = ((proj.x + 1) / 2) * cw;
    const ay = ((1 - proj.y) / 2) * ch;
    const bw = el.offsetWidth;
    const bh = el.offsetHeight;
    const rawLeft = tail === 'left' ? ax - 28 : ax - bw + 44;
    const left = clamp(rawLeft, 10, Math.max(10, cw - bw - 10));
    const top = clamp(ay - bh - 16, 36, Math.max(36, ch - bh - 78));
    el.style.left = `${Math.round(left)}px`;
    el.style.top = `${Math.round(top)}px`;
    el.style.right = 'auto';
    el.style.setProperty('--tail-x', `${Math.round(clamp(ax - left, 16, bw - 16))}px`);
  };

  /* ---------- Render loop ---------- */
  const clock = new THREE.Clock();
  const anchorCoder = new THREE.Vector3();
  const anchorBot = new THREE.Vector3();
  const crystalWorld = new THREE.Vector3();
  const laptopPos = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  let nextBlink = 2.5;
  let lastAppliedTier = -99;
  let frame = 0;

  const loop = () => {
    frame = requestAnimationFrame(loop);
    if (!inView) return;
    const t = clock.getElapsedTime();
    const { speaker, talking, progress, selectedTier } = opts.live.current;
    const coderTalking = talking && speaker === 'coder';
    const botTalking = talking && speaker === 'bot';

    // Swap front plaque texture cleanly only when selection changes.
    if (selectedTier !== lastAppliedTier) {
      lastAppliedTier = selectedTier;
      tierRecords.forEach((rec, i) => {
        const isSel = selectedTier === i;
        rec.frontMat.map = isSel ? rec.boldFrontMap : rec.normalFrontMap;
        rec.frontMat.needsUpdate = true;
      });
    }

    const rotGoal = dragging ? targetRot : targetRot + Math.sin(t * 0.35) * 0.05;
    currentRot += (rotGoal - currentRot) * (dragging ? 0.18 : 0.05);
    world.rotation.y = currentRot;

    // Coder: breathing, head turns toward the bot while it answers, lip sync, blinking.
    torso.scale.y = 1 + Math.sin(t * 2.1) * 0.012;
    const headGoal = speaker === 'bot' ? 0.42 : Math.sin(t * 0.8) * 0.1;
    head.rotation.y += (headGoal - head.rotation.y) * 0.08;
    head.rotation.z = Math.sin(t * 1.1) * 0.03;
    mouth.scale.y = coderTalking ? 1 + Math.abs(Math.sin(t * 16)) * 2.6 : 1;
    if (t > nextBlink) {
      const closed = t < nextBlink + 0.12;
      eyes.forEach((e) => (e.scale.y = closed ? 0.12 : 1));
      if (!closed) nextBlink = t + 2.6 + Math.random() * 2.4;
    }
    screenMat.emissiveIntensity = coderTalking ? 0.85 + Math.sin(t * 10) * 0.2 : 0.4;

    // Bot: hover, face the coder while listening, antenna + visor react when speaking.
    bot.position.y = BOT_BASE.y + Math.sin(t * 1.7) * 0.09;
    const botGoal = speaker === 'coder' ? 0.25 : 0.65;
    bot.rotation.y += (botGoal - bot.rotation.y) * 0.07;
    bot.rotation.z = Math.sin(t * 1.3) * 0.05;
    tipMat.emissiveIntensity = botTalking ? 0.9 + Math.sin(t * 12) * 0.5 : 0.25;
    visorMat.map = (botTalking ? Math.sin(t * 14) > 0 : Math.sin(t * 3) > -0.6) ? visorOn : visorOff;

    // Floating pyramid tiers + bold selection state + dimming non-selected tiers
    tierRecords.forEach((rec, i) => {
      const hasAny = selectedTier !== -1;
      const active = selectedTier === i;
      const hoverBob = Math.sin(t * 1.35 + i * 0.65) * 0.042;
      const goalY = rec.baseY + hoverBob + (active ? 0.08 : 0);
      const goalOff = active ? 0.22 : 0;
      const goalScale = active ? 1.035 : 1;

      rec.group.position.y += (goalY - rec.group.position.y) * 0.12;
      rec.group.position.x += (goalOff - rec.group.position.x) * 0.12;
      rec.group.position.z += (goalOff - rec.group.position.z) * 0.12;
      const nextS = rec.group.scale.x + (goalScale - rec.group.scale.x) * 0.12;
      rec.group.scale.set(nextS, nextS, nextS);

      const targetOpacity = !hasAny || active ? 1 : 0.34;
      const targetGlow = active ? 0.22 : 0;
      rec.mats.forEach((m) => {
        m.opacity += (targetOpacity - m.opacity) * 0.15;
        m.emissiveIntensity += (targetGlow - m.emissiveIntensity) * 0.15;
      });
      rec.baseEdgeMat.opacity += ((active ? 0.9 : !hasAny ? pal.edgeOpacity : 0.18) - rec.baseEdgeMat.opacity) * 0.15;
      const frameMat = rec.highlightFrame.material as THREE.LineBasicMaterial;
      frameMat.opacity += ((active ? 0.95 : 0) - frameMat.opacity) * 0.18;
    });

    // RAG beam connects Bot to floating Summit Crystal
    crystal.getWorldPosition(crystalWorld);
    world.worldToLocal(crystalWorld);
    beamGeo.attributes.position.setXYZ(0, bot.position.x - 0.25, bot.position.y, bot.position.z);
    beamGeo.attributes.position.setXYZ(1, crystalWorld.x, crystalWorld.y, crystalWorld.z);
    beamGeo.attributes.position.needsUpdate = true;
    beam.computeLineDistances();
    beamMat.opacity = botTalking ? 0.75 : 0.28;

    core.rotation.y = t * 0.9;
    wire.rotation.y = -t * 0.5;
    const pulse = 1 + Math.sin(t * 2.4) * 0.08;
    halo.scale.set(pulse, pulse, 1);

    // Data packets fly between the two speakers while a line is being typed.
    laptop.getWorldPosition(laptopPos);
    world.worldToLocal(laptopPos);
    laptopPos.y += 0.25;
    const from = speaker === 'coder' ? laptopPos : bot.position;
    const to = speaker === 'coder' ? bot.position : laptopPos;
    curve.v0.copy(from);
    curve.v2.copy(to);
    curve.v1.copy(from).add(to).multiplyScalar(0.5);
    curve.v1.y += 1.65;
    packets.forEach((p, k) => {
      const u = progress - k * 0.07;
      p.visible = talking && u > 0 && u < 1;
      if (p.visible) {
        curve.getPoint(u, tmp);
        p.position.copy(tmp);
        p.rotation.set(t * 3, t * 2, 0);
      }
    });

    renderer.render(scene, camera);

    head.getWorldPosition(anchorCoder);
    anchorCoder.y += 0.42;
    bot.getWorldPosition(anchorBot);
    anchorBot.y += 0.62;
    placeBubble(opts.coderBubble.current, anchorCoder, 'left');
    placeBubble(opts.botBubble.current, anchorBot, 'right');
  };
  loop();

  return () => {
    cancelAnimationFrame(frame);
    ro.disconnect();
    io?.disconnect();
    canvasEl.removeEventListener('pointerdown', onDown);
    canvasEl.removeEventListener('pointermove', onMove);
    canvasEl.removeEventListener('pointerup', onUp);
    canvasEl.removeEventListener('pointercancel', onUp);
    scene.traverse((obj) => {
      const node = obj as unknown as {
        geometry?: THREE.BufferGeometry;
        material?: THREE.Material | THREE.Material[];
      };
      node.geometry?.dispose();
      const mats = Array.isArray(node.material) ? node.material : node.material ? [node.material] : [];
      mats.forEach((m) => {
        (m as THREE.MeshStandardMaterial).map?.dispose();
        m.dispose();
      });
    });
    tierRecords.forEach((rec) => {
      rec.normalFrontMap.dispose();
      rec.boldFrontMap.dispose();
    });
    visorOn.dispose();
    visorOff.dispose();
    renderer.dispose();
    if (canvasEl.parentElement === host) host.removeChild(canvasEl);
  };
}
