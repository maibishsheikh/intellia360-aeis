import * as THREE from 'three';
import type { Pointer, Progress } from './types';

/**
 * The WebGL depth layer for a section, written directly against three.js so the
 * page carries no React renderer dependency for its decoration.
 *
 * Two compositions share the same plumbing:
 *  - `hero`     the orbit mark from the logo, rebuilt as light and glass
 *  - `journey`  a perspective grid, glass plates and a wireframe orb
 *
 * Nothing here is content: every object is decorative and lives behind the DOM.
 */

export type DepthSceneHandle = {
  setPaused: (paused: boolean) => void;
  dispose: () => void;
};

type Options = {
  canvas: HTMLCanvasElement;
  variant: 'hero' | 'journey';
  progress: Progress;
  pointer: Pointer;
};

type Disposable = { dispose: () => void };

type PanelSpec = {
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  fillOpacity?: number;
  edgeOpacity?: number;
  drift?: number;
};

type RingSpec = {
  radius: number;
  tube: number;
  tilt: [number, number, number];
  speed: number;
  opacity: number;
  color: string;
  position?: [number, number, number];
};

type Card = {
  group: THREE.Group;
  base: THREE.Vector3;
  rotation: [number, number, number];
  phase: number;
  drift: number;
};

type Spinner = { mesh: THREE.Object3D; speed: number };

const CARD_TONE = '#cbb8ff';

/* ------------------------------------------------------------------ */
/* Builders                                                            */
/* ------------------------------------------------------------------ */

function roundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2, height / 2);

  shape.moveTo(x + r, y);
  shape.lineTo(x + width - r, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + r);
  shape.lineTo(x + width, y + height - r);
  shape.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  shape.lineTo(x + r, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

function createCardGeometry(width: number, height: number, radius = 0.12) {
  const geometry = new THREE.ExtrudeGeometry(roundedRectShape(width, height, radius), {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geometry.center();
  return geometry;
}

function createGlowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) return null;

  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
  gradient.addColorStop(0.28, 'rgba(201, 184, 255, 0.4)');
  gradient.addColorStop(0.62, 'rgba(123, 77, 255, 0.12)');
  gradient.addColorStop(1, 'rgba(72, 99, 255, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function addCard(scene: THREE.Scene, cards: Card[], disposables: Disposable[], spec: PanelSpec) {
  const { position, rotation, width, height, fillOpacity = 0.13, edgeOpacity = 0.38, drift = 1 } = spec;

  const group = new THREE.Group();
  group.position.set(position[0], position[1], position[2]);
  group.rotation.set(rotation[0], rotation[1], rotation[2]);
  scene.add(group);

  const geometry = createCardGeometry(width, height);
  const fill = new THREE.Mesh(
    geometry,
    new THREE.MeshPhysicalMaterial({
      color: CARD_TONE,
      transparent: true,
      opacity: fillOpacity,
      roughness: 0.16,
      metalness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  group.add(fill);

  const edgeGeometry = new THREE.EdgesGeometry(geometry, 24);
  const edgeMaterial = new THREE.LineBasicMaterial({
    color: '#e2d9ff',
    transparent: true,
    opacity: edgeOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  group.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

  disposables.push(geometry, fill.material, edgeGeometry, edgeMaterial);
  cards.push({
    group,
    base: new THREE.Vector3(position[0], position[1], position[2]),
    rotation,
    phase: cards.length * 1.7,
    drift,
  });
}

function addDust(scene: THREE.Scene, count: number, spread: [number, number, number], disposables: Disposable[]) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const white = new THREE.Color('#ffffff');
  const lavender = new THREE.Color('#b294ff');
  const blue = new THREE.Color('#7b8bff');

  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * spread[0];
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread[1];
    positions[i * 3 + 2] = -spread[2] / 2 + Math.random() * spread[2];

    const mix = Math.random();
    const color = mix > 0.72 ? blue : white.clone().lerp(lavender, mix);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: 0.028,
    sizeAttenuation: true,
    vertexColors: true,
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);
  disposables.push(geometry, material);
  return points;
}

const gridVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const gridFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uOpacity;
  uniform float uDensity;
  uniform vec3 uColor;
  uniform vec2 uResolution;

  void main() {
    vec2 cells = vUv * uDensity;
    vec2 grid = abs(fract(cells) - 0.5) / fwidth(cells);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    float distance = length(vUv - 0.5) * 2.0;
    float fade = smoothstep(1.0, 0.06, distance);

    // The grid only exists in the strip below the step row: nothing may reach the copy.
    float screenY = gl_FragCoord.y / max(uResolution.y, 1.0);
    float band = smoothstep(0.2, 0.08, screenY);

    float alpha = line * fade * band * uOpacity;

    if (alpha < 0.003) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function addGridFloor(
  scene: THREE.Scene,
  disposables: Disposable[],
  track: ((w: number, h: number) => void)[],
  opacitySink?: ((value: number) => void)[],
) {
  const geometry = new THREE.PlaneGeometry(44, 44);
  const material = new THREE.ShaderMaterial({
    vertexShader: gridVertex,
    fragmentShader: gridFragment,
    uniforms: {
      uOpacity: { value: 0.5 },
      uDensity: { value: 30 },
      uColor: { value: new THREE.Color('#9d7bff') },
      uResolution: { value: new THREE.Vector2(1, 1) },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const floor = new THREE.Mesh(geometry, material);
  floor.position.set(0, -3.7, -4);
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  disposables.push(geometry, material);

  track.push((width: number, height: number) => {
    material.uniforms.uResolution.value.set(width, height);
  });

  if (typeof opacitySink !== 'undefined') opacitySink.push((value: number) => {
    material.uniforms.uOpacity.value = value;
  });
}

function addRing(scene: THREE.Scene, spinners: Spinner[], disposables: Disposable[], spec: RingSpec) {
  const geometry = new THREE.TorusGeometry(spec.radius, spec.tube, 10, 180);
  const material = new THREE.MeshBasicMaterial({
    color: spec.color,
    transparent: true,
    opacity: spec.opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.rotation.set(spec.tilt[0], spec.tilt[1], spec.tilt[2]);
  if (spec.position) mesh.position.set(spec.position[0], spec.position[1], spec.position[2]);
  scene.add(mesh);
  spinners.push({ mesh, speed: spec.speed });
  disposables.push(geometry, material);
}

function addGlowSprite(
  scene: THREE.Scene,
  texture: THREE.Texture | null,
  disposables: Disposable[],
  scale: number,
  opacity: number,
  position: [number, number, number],
) {
  if (!texture) return;
  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(scale, scale, 1);
  sprite.position.set(position[0], position[1], position[2]);
  scene.add(sprite);
  disposables.push(material);
}

/* ------------------------------------------------------------------ */
/* Compositions                                                        */
/* ------------------------------------------------------------------ */

function buildHero(
  scene: THREE.Scene,
  glowTexture: THREE.Texture | null,
  spinners: Spinner[],
  cards: Card[],
  disposables: Disposable[],
) {
  addGlowSprite(scene, glowTexture, disposables, 8, 0.3, [-0.45, -1.2, -0.8]);

  addRing(scene, spinners, disposables, { radius: 2.0, tube: 0.012, tilt: [1.46, 0.12, 0.08], speed: 0.07, opacity: 0.48, color: '#ffffff', position: [-0.45, -1.2, -0.8] });
  addRing(scene, spinners, disposables, { radius: 2.85, tube: 0.009, tilt: [1.3, -0.3, 0.48], speed: -0.05, opacity: 0.34, color: '#ded2ff', position: [-0.45, -1.2, -0.8] });
  addRing(scene, spinners, disposables, { radius: 3.75, tube: 0.007, tilt: [1.6, 0.42, -0.24], speed: 0.032, opacity: 0.2, color: '#b294ff', position: [-0.45, -1.2, -0.8] });

  // No plates in the hero: at this scale they read as stray panels, not depth.
}

function buildJourney(
  scene: THREE.Scene,
  glowTexture: THREE.Texture | null,
  spinners: Spinner[],
  cards: Card[],
  disposables: Disposable[],
  resizers: ((width: number, height: number) => void)[],
  floorOpacity: ((value: number) => void)[],
) {
  addGridFloor(scene, disposables, resizers, floorOpacity);
  // A soft light sits in the same bottom strip as the grid, never behind the copy.
  addGlowSprite(scene, glowTexture, disposables, 6, 0.22, [0, -3.1, -2.4]);

  const orbGeometry = new THREE.IcosahedronGeometry(1.65, 1);
  const orbMaterial = new THREE.MeshBasicMaterial({
    color: '#c9b8ff',
    wireframe: true,
    transparent: true,
    opacity: 0.09,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const orb = new THREE.Mesh(orbGeometry, orbMaterial);
  orb.position.set(6.2, 2.5, -3.4);
  scene.add(orb);
  spinners.push({ mesh: orb, speed: 0.09 });
  disposables.push(orbGeometry, orbMaterial);

  // No glass in this section: the five step columns fill the width, so any plate
  // would end up sitting on copy. Depth here comes from the grid and the orb only.
  const panels: PanelSpec[] = [];
  panels.forEach((panel) => addCard(scene, cards, disposables, panel));
}

/* ------------------------------------------------------------------ */
/* Scene lifecycle                                                     */
/* ------------------------------------------------------------------ */

export function createDepthScene({ canvas, variant, progress, pointer }: Options): DepthSceneHandle {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.set(0, 0.2, 9);

  scene.add(new THREE.AmbientLight(0xffffff, 0.9));
  const key = new THREE.DirectionalLight(0xefe6ff, 2.4);
  key.position.set(3, 5, 6);
  scene.add(key);
  const violet = new THREE.PointLight(0x7b4dff, 42, 26, 2);
  violet.position.set(-7, -2, 4);
  scene.add(violet);
  const blue = new THREE.PointLight(0x4863ff, 34, 28, 2);
  blue.position.set(7, 3, -2);
  scene.add(blue);

  const disposables: Disposable[] = [];
  const cards: Card[] = [];
  const spinners: Spinner[] = [];

  const glowTexture = createGlowTexture();
  if (glowTexture) disposables.push(glowTexture);

  const resizers: ((width: number, height: number) => void)[] = [];
  const floorOpacity: ((value: number) => void)[] = [];
  // Dust is a hero-only field: in the journey section it would settle on the step copy.
  const dust = variant === 'hero' ? addDust(scene, 1100, [19, 13, 10], disposables) : null;

  if (variant === 'hero') {
    buildHero(scene, glowTexture, spinners, cards, disposables);
  } else {
    buildJourney(scene, glowTexture, spinners, cards, disposables, resizers, floorOpacity);
  }

  const isHero = variant === 'hero';
  const resize = () => {
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    const ratio = renderer.getPixelRatio();
    for (const resizer of resizers) resizer(width * ratio, height * ratio);
    // Narrow layouts stack the steps and fill the section: no floor there.
    for (const setter of floorOpacity) setter(width < 768 ? 0 : 0.5);
  };
  resize();

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);

  const clock = new THREE.Clock();
  const lookAt = new THREE.Vector3();

  const frame = () => {
    const delta = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const p = progress.current;

    const ease = 1 - Math.pow(isHero ? 0.0016 : 0.0022, delta);
    const targetX = pointer.x * (isHero ? 0.55 : 0.7);
    const targetY = isHero ? 0.2 - pointer.y * 0.32 + p * 1.3 : 0.35 - pointer.y * 0.3 - p * 0.9;
    const targetZ = isHero ? 9 + p * 2.8 : 8.6 + p * 1.6;

    camera.position.x += (targetX - camera.position.x) * ease;
    camera.position.y += (targetY - camera.position.y) * ease;
    camera.position.z += (targetZ - camera.position.z) * ease;
    lookAt.set(pointer.x * 0.22, -pointer.y * 0.18 + (isHero ? p * 0.55 : -p * 0.3), isHero ? 0 : -1);
    camera.lookAt(lookAt);

    for (const card of cards) {
      const depth = 0.55 + Math.abs(card.base.z) * 0.16;
      card.group.position.set(
        card.base.x + pointer.x * depth * 0.42,
        card.base.y - pointer.y * depth * 0.3 + Math.sin(t * 0.36 + card.phase) * 0.14 * card.drift,
        card.base.z + Math.cos(t * 0.28 + card.phase) * 0.18 * card.drift,
      );
      card.group.rotation.set(
        card.rotation[0] - pointer.y * 0.06,
        card.rotation[1] + pointer.x * 0.08,
        card.rotation[2] + Math.sin(t * 0.22 + card.phase) * 0.025,
      );
    }

    for (const spinner of spinners) spinner.mesh.rotation.z += delta * spinner.speed;

    if (dust) {
      dust.rotation.y += delta * 0.012;
      dust.rotation.x = Math.sin(t * 0.09) * 0.05;
      dust.position.x = pointer.x * 0.5;
      dust.position.y = -pointer.y * 0.35;
    }

    renderer.render(scene, camera);
  };

  renderer.setAnimationLoop(frame);

  return {
    setPaused(paused: boolean) {
      renderer.setAnimationLoop(paused ? null : frame);
    },
    dispose() {
      renderer.setAnimationLoop(null);
      observer.disconnect();
      for (const item of disposables) item.dispose();
      renderer.dispose();
    },
  };
}
