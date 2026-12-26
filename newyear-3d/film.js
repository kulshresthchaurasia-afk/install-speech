// "Drone PAGAL HAI! 2027 Prediction" in 3D: an 8 s pause game, 1080x1920, 30 fps.
// A party drone carries a golden 2027 crown over a family on a rooftop New Year party. Frames 14-16 of every second
// cut to a bright close-up of whoever got the crown, with their 2027 prediction. One of the 8 is the jackpot (the cake).
// Built on the 3d-animator kit: every frame is a pure function of t; sub-frames give motion blur, soft shadows and depth of field.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { setStyle } from './styles.js';
import { W, H, clamp, lerp, seg, smooth, easeInOut, backOut, spring, halton, hash } from './lib.js';

export const total = 11.6;
const G0 = 3.6;          // the pause game starts here; before it: plug in (0.95 s), switch ON (2.85 s), lights come on
const PLUG_IN = 0.95, SWITCH_ON = 2.85;
const STYLE_SEQ = ['lit', 'clay', 'toon', 'paper', 'thermal', 'synth', 'chrome', 'blueprint'];
const STYLE_NAME = { lit: '3D', clay: 'CLAY', toon: 'CARTOON', paper: 'PAPER', thermal: 'HEAT CAMERA', synth: 'SYNTHWAVE', chrome: 'CHROME', blueprint: 'BLUEPRINT' };
const gameK = (t) => Math.floor((t - G0 + 0.43));
const styleAt = (t) => (t < G0 - 0.43 ? 'lit' : STYLE_SEQ[((gameK(t) % 8) + 8) % 8]);
const lightsOn = (t) => smooth(seg(t, SWITCH_ON, SWITCH_ON + 0.35));
const FPSR = 30, SHUTTER = 0.5 / 30;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const CAKE_TEX = [], HAT = [], CITY = [];   // canvas textures drawn once the font has loaded

// ---------- renderer ----------
const stage = document.getElementById('stage');
const renderer = new THREE.WebGLRenderer({ canvas: stage, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.toneMapping = THREE.NoToneMapping; renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const rt = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
const accum = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, depthBuffer: false });

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070a1c);
const mat = (color, roughness = 0.6, metalness = 0, extra = {}) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness, ...extra });
const glow = (r, g, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, g, b) });
function add(geo, material, x, y, z, parent = scene) { const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; }
const sph = (r, ws = 32, hs = 24) => new THREE.SphereGeometry(r, ws, hs);
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 24);
function rod(a, b, r, material, parent = scene) { const d = b.clone().sub(a), m = add(new THREE.CylinderGeometry(r, r, d.length(), 10), material, 0, 0, 0, parent); m.position.copy(a).lerp(b, 0.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return m; }

// ---------- sky, city, rooftop ----------
{ // sky dome: deep blue to a warm city haze at the horizon
  const c = Object.assign(document.createElement('canvas'), { width: 4, height: 256 }), x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#04061a'); g.addColorStop(0.55, '#141a4a'); g.addColorStop(0.8, '#3b2350'); g.addColorStop(1, '#6a3a4a'); x.fillStyle = g; x.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16, 0, Math.PI * 2, 0, Math.PI / 1.9), new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide }));
  dome.position.y = -6; scene.add(dome);
}
const STARS = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => { const k = Math.floor(i / 3), c = i % 3; return c === 0 ? (hash(k) - 0.5) * 70 : c === 1 ? 6 + hash(k + 7) * 22 : -30 - hash(k + 3) * 10; }), 3)),
  new THREE.PointsMaterial({ color: new THREE.Color(1.2, 1.2, 1.4), size: 0.09, sizeAttenuation: true }));
scene.add(STARS);
{ // city: towers with lit windows, far behind, thrown out of focus by the lens
  const c = Object.assign(document.createElement('canvas'), { width: 64, height: 128 }), x = c.getContext('2d');
  x.fillStyle = '#0b0d1e'; x.fillRect(0, 0, 64, 128);
  for (let r = 0; r < 16; r++) for (let q = 0; q < 6; q++) if (hash(r * 7 + q * 13) < 0.45) { x.fillStyle = hash(r + q * 3) < 0.7 ? '#ffcf7a' : '#9fd0ff'; x.fillRect(4 + q * 10, 4 + r * 8, 6, 4); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.magFilter = THREE.NearestFilter;
  const tm = new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1.6, 1.6, 1.6) }); CITY.push(tm);
  for (let i = 0; i < 26; i++) { const w = 1.2 + 2 * hash(i + 50), h = 2 + 7 * hash(i + 60); const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), tm); m.position.set(-22 + i * 1.75 + hash(i) * 0.8, -2 + h / 2, -14 - 6 * hash(i + 70)); scene.add(m); }
}
// rooftop floor (terracotta tiles) and the parapet behind the family
{ const c = Object.assign(document.createElement('canvas'), { width: 256, height: 256 }), x = c.getContext('2d');
  for (let r = 0; r < 8; r++) for (let q = 0; q < 8; q++) { const v = 0.85 + 0.15 * hash(r * 9 + q); x.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(78 * v)},${Math.round(56 * v)})`; x.fillRect(q * 32 + 1, r * 32 + 1, 30, 30); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 6);
  add(new THREE.PlaneGeometry(14, 14), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 }), 0, 0, 0).rotation.x = -Math.PI / 2; }
add(new RoundedBoxGeometry(8, 0.95, 0.3, 3, 0.04), mat(0xd9c3a3, 0.9), 0, 0.475, -1.35);
add(new RoundedBoxGeometry(8.1, 0.08, 0.4, 3, 0.03), mat(0xe8d6b8, 0.8), 0, 0.97, -1.35);

// switchboard on the parapet and the plug that goes into it (the opening hook)
const darkM = mat(0x1a1210, 0.5);
const SB = V(-1.12, 0.62, -1.195);
const board = new THREE.Group(); board.position.copy(SB); scene.add(board);
add(new RoundedBoxGeometry(0.26, 0.15, 0.03, 3, 0.01), mat(0xf6f4ee, 0.4, 0, { clearcoat: 0.6 }), 0, 0, 0.015, board);
for (const sx of [-0.06]) { add(new THREE.CylinderGeometry(0.035, 0.035, 0.006, 32), mat(0xe8e4da, 0.5), sx, 0, 0.033, board).rotation.x = Math.PI / 2; for (const hx of [-0.012, 0.012]) add(new THREE.CylinderGeometry(0.004, 0.004, 0.008, 10), darkM, sx + hx, 0.004, 0.036, board).rotation.x = Math.PI / 2; }
const rocker = new THREE.Group(); rocker.position.set(0.06, 0, 0.034); board.add(rocker); add(new RoundedBoxGeometry(0.04, 0.07, 0.016, 2, 0.005), mat(0xffffff, 0.35), 0, 0, 0.006, rocker);
add(new RoundedBoxGeometry(0.05, 0.08, 0.008, 2, 0.003), mat(0xd9d4c8, 0.5), 0.06, 0, 0.031, board);
const ledM = glow(0.2, 0.02, 0.02), led = new THREE.Mesh(sph(0.005, 8, 6), ledM); led.position.set(0.105, 0.05, 0.034); board.add(led);
const plug = new THREE.Group(); scene.add(plug);
add(new RoundedBoxGeometry(0.05, 0.06, 0.07, 3, 0.012), mat(0xff5a3c, 0.35, 0, { clearcoat: 0.6 }), 0, 0, 0.035, plug);
for (const hx of [-0.012, 0.012]) add(new THREE.CylinderGeometry(0.0035, 0.0035, 0.03, 10), mat(0xd9b86a, 0.25, 1), hx, 0.004, -0.012, plug).rotation.x = Math.PI / 2;
{ const pts = [V(0, 0, 0.07), V(0, -0.01, 0.16), V(0.04, -0.15, 0.3), V(0.1, -0.5, 0.45), V(0.2, -0.6, 0.8)]; add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.006, 8), mat(0xf2f2f2, 0.5), 0, 0, 0, plug); }
const spark = new THREE.Mesh(sph(0.02, 10, 8), glow(6, 4.5, 2)); scene.add(spark);
const introLamp = new THREE.PointLight(0x9fb8ff, 0.5, 2.5, 1.5); introLamp.position.set(-0.85, 1.0, -0.6); scene.add(introLamp);

// string lights: two sagging strands of glowing bulbs (practicals) + warm lights that do the actual lighting
const BULBS = []; const bulbCols = [[2.6, 1.7, 0.7], [2.6, 0.9, 0.6], [1.0, 1.8, 2.6], [2.4, 2.2, 1.0]];
for (const [y0, z0, sag] of [[2.25, -1.2, 0.35], [2.9, -2.0, 0.45]]) {
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = -3 + 6 * u; pts.push(V(x, y0 - sag * 4 * u * (1 - u), z0)); }
  const curve = new THREE.CatmullRomCurve3(pts); const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.004, 4), mat(0x111111)); scene.add(wire);
  for (let i = 1; i < 40; i += 2) { const m = glow(...bulbCols[(i >> 1) % 4]); const b = new THREE.Mesh(sph(0.026, 12, 8), m); b.position.copy(pts[i]).add(V(0, -0.03, 0)); scene.add(b); BULBS.push([m, bulbCols[(i >> 1) % 4], i]); }
}

// ---------- the family ----------
const SKIN = [0xc58a62, 0xa86b45, 0xdcae88, 0xb97b52];
const whiteM = mat(0xffffff, 0.15, 0, { clearcoat: 1 }), mouthM = mat(0x5a1220, 0.5), tongueM = mat(0xff6d84, 0.5);
const PEOPLE = {};
function face(head, R, o) {
  const f = { pupils: [], eyes: [] };
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * 0.37 * R, 0.08 * R, 0.84 * R); head.add(e); f.eyes.push(e);
    add(sph(0.25 * R), whiteM, 0, 0, 0, e).scale.z = 0.7;
    const p = new THREE.Group(); e.add(p); f.pupils.push(p);
    add(sph(0.14 * R, 20, 14), mat(0x3b2312, 0.3, 0, { clearcoat: 1 }), 0, 0, 0.13 * R, p).scale.z = 0.5;
    add(sph(0.08 * R, 16, 12), darkM, 0, 0, 0.18 * R, p).scale.z = 0.5;
    add(sph(0.035 * R, 8, 6), glow(3, 3, 3), 0.04 * R, 0.05 * R, 0.215 * R, p);
    const brow = add(cap(0.035 * R, 0.22 * R), o.browM || darkM, s * 0.38 * R, 0.4 * R, 0.83 * R, head); brow.rotation.z = Math.PI / 2 + s * 0.25; f[s < 0 ? 'browL' : 'browR'] = brow;
  }
  add(sph(0.13 * R, 16, 12), mat(o.skin, 0.5), 0, -0.12 * R, 0.98 * R, head);   // nose
  f.sad = add(new THREE.TorusGeometry(0.13 * R, 0.03 * R, 8, 20, Math.PI * 0.8), mouthM, 0, -0.5 * R, 0.86 * R, head); f.sad.rotation.z = Math.PI * 0.1;
  f.happy = add(new THREE.SphereGeometry(0.26 * R, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mouthM, 0, -0.36 * R, 0.82 * R, head); f.happy.scale.set(1, 0.9, 0.45);
  add(sph(0.12 * R, 12, 8), tongueM, 0, -0.18 * R, 0.07 * R, f.happy).scale.set(1.2, 0.5, 1);
  return f;
}
function person(name, o) {
  const g = new THREE.Group(); g.position.set(o.x, 0, o.z); scene.add(g);
  const r = o.r, L = o.L, R = o.R, top = 2 * r + L, skinM = mat(o.skin, 0.5, 0, { sheen: 0.4, sheenColor: new THREE.Color(1, 0.7, 0.6) });
  add(cap(r, L), mat(o.shirt, 0.75), 0, r + L / 2, 0, g);
  if (o.trim) add(new THREE.CylinderGeometry(0.03, 0.03, L * 0.9, 10), mat(o.trim, 0.3, 0.6), 0, r + L * 0.55, r * 0.97, g);
  const arms = [];
  for (const s of [-1, 1]) { const sh = new THREE.Group(); sh.position.set(s * (r + 0.02), top - 0.12, 0); g.add(sh); add(cap(0.065, L * 0.62), mat(o.shirt, 0.75), 0, -L * 0.34, 0, sh); add(sph(0.075), skinM, 0, -L * 0.7, 0, sh); arms.push(sh); }
  const head = new THREE.Group(); head.position.set(0, top + R * 0.82, 0); g.add(head);
  add(sph(R, 40, 30), skinM, 0, 0, 0, head);
  for (const s of [-1, 1]) add(sph(0.2 * R), skinM, s * 0.97 * R, 0, 0, head).scale.set(0.6, 1, 1);
  const f = face(head, R, o);
  if (o.mous) { for (const s of [-1, 1]) add(cap(0.06 * R, 0.32 * R), mat(o.mousC || 0x1a1210, 0.7), s * 0.2 * R, -0.3 * R, 0.95 * R, head).rotation.z = Math.PI / 2 - s * 0.35; }
  o.dress?.(head, R, g, top);
  PEOPLE[name] = { g, head, arms, f, R, crownY: o.crownY ?? R * 0.98, kind: 'person' };
}
const turbanM = mat(0xe8457b, 0.7), goldM = mat(0xffc24a, 0.25, 1);
person('papa', { x: -0.72, z: -0.35, r: 0.23, L: 0.72, R: 0.2, skin: SKIN[0], shirt: 0xf3e6d0, trim: 0xd8a23a, mous: true, crownY: 0.25,
  dress: (h, R) => { const t = add(sph(R * 1.08), turbanM, 0, R * 0.32, -0.02, h); t.scale.set(1, 0.72, 1); add(new THREE.TorusGeometry(R * 0.86, R * 0.18, 12, 32), turbanM, 0, R * 0.42, 0, h).rotation.x = Math.PI / 2 + 0.2; add(sph(R * 0.13), goldM, 0, R * 0.62, R * 0.92, h); add(new THREE.ConeGeometry(R * 0.12, R * 0.6, 12), mat(0xffffff, 0.5), 0, R * 1.0, R * 0.7, h).rotation.x = 0.3; } });
person('mummy', { x: -0.24, z: -0.4, r: 0.22, L: 0.66, R: 0.19, skin: SKIN[2], shirt: 0xd62f4f, trim: 0xffc24a,
  dress: (h, R) => { const hair = add(sph(R * 1.05), darkM, 0, R * 0.14, -R * 0.12, h); hair.scale.set(1, 0.95, 0.95); add(sph(R * 0.42), darkM, 0, R * 0.55, -R * 0.95, h); add(sph(R * 0.07, 10, 8), glow(2.2, 0.2, 0.3), 0, R * 0.36, R * 0.95, h); for (const s of [-1, 1]) add(new THREE.TorusGeometry(R * 0.12, R * 0.03, 8, 16), goldM, s * R * 1.0, -R * 0.3, 0, h).rotation.y = Math.PI / 2; } });
person('phupha', { x: 0.24, z: -0.38, r: 0.25, L: 0.66, R: 0.2, skin: SKIN[1], shirt: 0x3f6f52, mous: true, mousC: 0x8a8a8a, browM: mat(0x8a8a8a, 0.7), crownY: 0.21,
  dress: (h, R) => { for (const s of [-1, 1]) add(sph(R * 0.3), mat(0x9a9a9a, 0.8), s * R * 0.88, R * 0.12, -R * 0.15, h).scale.set(0.6, 1, 1.2); } });
person('camera', { x: 0.72, z: -0.33, r: 0.23, L: 0.7, R: 0.19, skin: SKIN[3], shirt: 0x24283a, crownY: 0.27,
  dress: (h, R, g, top) => { const c = add(sph(R * 1.04), mat(0x2d6fd6, 0.6), 0, R * 0.2, 0, h); c.scale.set(1, 0.75, 1); add(new RoundedBoxGeometry(R * 1.2, R * 0.08, R * 0.8, 2, 0.02), mat(0x2d6fd6, 0.6), 0, R * 0.38, R * 0.95, h).rotation.x = 0.2;
    const cam = new THREE.Group(); cam.position.set(0, top - 0.36, 0.25); g.add(cam); add(new RoundedBoxGeometry(0.2, 0.13, 0.1, 2, 0.015), mat(0x16171f, 0.4), 0, 0, 0, cam); add(new THREE.CylinderGeometry(0.045, 0.05, 0.09, 24), mat(0x0e0e12, 0.3, 0.4), 0, 0, 0.08, cam).rotation.x = Math.PI / 2; add(new THREE.CircleGeometry(0.036, 24), mat(0x3b7bff, 0.05, 0.5, { clearcoat: 1 }), 0, 0, 0.126, cam); } });
person('dadi', { x: -0.66, z: 0.45, r: 0.25, L: 0.3, R: 0.19, skin: SKIN[2], shirt: 0xb39ddb, browM: mat(0xeeeeee, 0.8),
  dress: (h, R) => { const hair = add(sph(R * 1.05), mat(0xf2f0f4, 0.8), 0, R * 0.16, -R * 0.12, h); hair.scale.set(1, 0.95, 0.95); add(sph(R * 0.38), mat(0xf2f0f4, 0.8), 0, R * 0.4, -R * 0.95, h);
    for (const s of [-1, 1]) add(new THREE.TorusGeometry(R * 0.3, R * 0.04, 8, 24), mat(0x6b4a2a, 0.3, 0.5), s * 0.37 * R, 0.08 * R, 0.98 * R, h); add(sph(R * 0.06, 10, 8), glow(2.2, 0.2, 0.3), 0, R * 0.36, R * 0.95, h); } });
person('chintu', { x: -0.2, z: 0.5, r: 0.17, L: 0.28, R: 0.19, skin: SKIN[0], shirt: 0xff8a3d, crownY: 0.3,
  dress: (h, R) => { for (let i = 0; i < 9; i++) add(sph(R * 0.38), darkM, Math.cos(i * 0.8) * R * 0.6, R * 0.6 + hash(i) * R * 0.2, Math.sin(i * 0.8) * R * 0.5 - R * 0.2, h);
    const hat = new THREE.Group(); h.add(hat); HAT.push(hat); add(new THREE.ConeGeometry(R * 0.45, R * 1.2, 24), mat(0x3bd1c3, 0.5), R * 0.25, R * 1.35, 0, hat).rotation.z = -0.25; add(sph(R * 0.13), mat(0xffd54d, 0.5), R * 0.42, R * 1.95, 0, hat); } });
// Tommy the dog
{ const g = new THREE.Group(); g.position.set(0.28, 0, 0.55); scene.add(g); const fur = mat(0xc48a4a, 0.85, 0, { sheen: 0.6, sheenColor: new THREE.Color(1, 0.8, 0.5) }), light = mat(0xf2d1a6, 0.85);
  add(cap(0.14, 0.18), fur, 0, 0.2, -0.08, g).rotation.x = 0.3; for (const s of [-1, 1]) add(cap(0.045, 0.14), fur, s * 0.08, 0.1, 0.05, g);
  const head = new THREE.Group(); head.position.set(0, 0.47, 0.05); g.add(head); const R = 0.16;
  add(sph(R), fur, 0, 0, 0, head); add(sph(R * 0.55), light, 0, -0.35 * R, 0.8 * R, head).scale.set(1.2, 0.8, 0.9); add(sph(R * 0.16), darkM, 0, -0.18 * R, 1.25 * R, head);
  const ears = []; for (const s of [-1, 1]) { const e = add(sph(R * 0.5), mat(0x7a4a22, 0.85), s * R * 0.95, -R * 0.1, -R * 0.1, head); e.scale.set(0.45, 1.2, 0.8); e.rotation.z = s * 0.4; ears.push(e); }
  const f = face(head, R, { skin: 0xc48a4a }); f.sad.visible = false; f.sad = new THREE.Object3D(); f.happy.position.y -= 0.03;
  const tail = new THREE.Group(); tail.position.set(0, 0.25, -0.25); g.add(tail); add(cap(0.03, 0.16), fur, 0, 0.1, 0, tail).rotation.x = -0.5;
  PEOPLE.tommy = { g, head, arms: [], f, R, crownY: R * 1.0, kind: 'dog', tail, ears };
}
// the cake on a little table, candles are practical lights
{ const g = new THREE.Group(); g.position.set(0.7, 0, 0.5); scene.add(g);
  add(new THREE.CylinderGeometry(0.03, 0.04, 0.5, 16), mat(0x5a3a2a, 0.5), 0, 0.25, 0, g); add(new THREE.CylinderGeometry(0.26, 0.26, 0.04, 40), mat(0x6b4630, 0.4), 0, 0.52, 0, g);
  add(new THREE.CylinderGeometry(0.29, 0.29, 0.012, 48), mat(0xf4f0ff, 0.2), 0, 0.55, 0, g);
  add(new THREE.CylinderGeometry(0.2, 0.2, 0.14, 48), mat(0xff8fb1, 0.45, 0, { clearcoat: 0.6 }), 0, 0.626, 0, g);
  add(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 48), mat(0xffd54d, 0.45, 0, { clearcoat: 0.6 }), 0, 0.746, 0, g);
  for (let i = 0; i < 14; i++) add(sph(0.022, 10, 8), mat(0xffffff, 0.4), Math.cos(i / 14 * 6.283) * 0.2, 0.7, Math.sin(i / 14 * 6.283) * 0.2, g);
  const c = Object.assign(document.createElement('canvas'), { width: 256, height: 96 }), x = c.getContext('2d'); x.font = '800 80px B2'; x.textAlign = 'center'; x.fillStyle = '#7a1f3d'; x.fillText('2027', 128, 78);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; CAKE_TEX.push([tex, x]);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.2015, 0.2015, 0.1, 48, 1, true, -0.9, 1.8), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.5 })); label.position.set(0, 0.626, 0); label.rotation.y = 0; g.add(label);
  const flames = [];
  for (const k of [-1, 0, 1]) { add(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 8), mat(0x7ad3ff, 0.4), k * 0.06, 0.836, 0, g); const fl = new THREE.Mesh(sph(0.012, 10, 8), glow(4, 2.2, 0.6)); fl.position.set(k * 0.06, 0.888, 0); fl.scale.set(1, 1.8, 1); g.add(fl); flames.push(fl); }
  const head = new THREE.Group(); head.position.set(0, 0.8, 0); g.add(head);
  PEOPLE.cake = { g, head, arms: [], f: null, R: 0.14, crownY: 0.03, kind: 'cake', flames };
}

// ---------- drone and crown ----------
const drone = new THREE.Group(); scene.add(drone);
{ const shell = mat(0xf4f4f8, 0.25, 0, { clearcoat: 1 }), pink = mat(0xff5d86, 0.3, 0, { clearcoat: 1 }), dark = mat(0x26272e, 0.4, 0.3);
  add(new RoundedBoxGeometry(0.34, 0.12, 0.24, 4, 0.05), shell, 0, 0, 0, drone); add(new RoundedBoxGeometry(0.3, 0.05, 0.2, 4, 0.025), pink, 0, 0.065, 0, drone);
  add(sph(0.05), dark, 0, -0.07, 0.1, drone); add(sph(0.03), mat(0x2aa8ff, 0.05, 0.2, { clearcoat: 1 }), 0, -0.075, 0.14, drone);
  drone.userData.rotors = [];
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const a = V(sx * 0.12, 0.01, sz * 0.08), b = V(sx * 0.28, 0.03, sz * 0.2); rod(a, b, 0.015, dark, drone);
    add(new THREE.CylinderGeometry(0.03, 0.03, 0.05, 16), dark, b.x, b.y + 0.02, b.z, drone);
    const rot = new THREE.Group(); rot.position.set(b.x, b.y + 0.055, b.z); drone.add(rot); for (const k of [0, 1]) { const bl = add(new RoundedBoxGeometry(0.26, 0.006, 0.03, 1, 0.003), mat(0xd9dde8, 0.3, 0, { transparent: true, opacity: 0.85 }), 0, 0, 0, rot); bl.rotation.y = k * Math.PI / 2; bl.castShadow = false; }
    drone.userData.rotors.push(rot);
    const led = new THREE.Mesh(sph(0.014, 8, 6), glow(...(sz < 0 ? [3, 0.3, 0.3] : [0.3, 3, 0.6]))); led.position.set(b.x, b.y - 0.01, b.z); drone.add(led); }
}
const crown = new THREE.Group(); scene.add(crown);
{ const gold = mat(0xffc24a, 0.22, 1, { clearcoat: 0.5 }), ruby = mat(0xff2d55, 0.05, 0, { transmission: 0, clearcoat: 1 });
  add(new THREE.CylinderGeometry(0.13, 0.12, 0.07, 48, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xffc24a, roughness: 0.22, metalness: 1, side: THREE.DoubleSide }), 0, 0, 0, crown);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2, sp = add(new THREE.ConeGeometry(0.03, i % 2 ? 0.07 : 0.11, 12), gold, Math.sin(a) * 0.128, 0.065 + (i % 2 ? 0 : 0.02), Math.cos(a) * 0.128, crown); add(sph(0.017, 10, 8), i % 2 ? mat(0x2aa8ff, 0.05, 0, { clearcoat: 1 }) : ruby, Math.sin(a) * 0.13, i % 2 ? 0.11 : 0.14, Math.cos(a) * 0.13, crown); }
  add(new THREE.TorusGeometry(0.127, 0.012, 10, 48), gold, 0, -0.035, 0, crown).rotation.x = Math.PI / 2;
  const c = Object.assign(document.createElement('canvas'), { width: 256, height: 64 }), x = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; CAKE_TEX.push([tex, x, 'crown']);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1305, 0.1205, 0.05, 48, 1, true, -0.7, 1.4), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.3, metalness: 0.2 })); crown.add(band);
}
const string = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1, 6), mat(0xe8e8f0, 0.5)); scene.add(string);

// fireworks + confetti: deterministic points
const FW = 3 * 70, fwPos = new Float32Array(FW * 3), fwCol = new Float32Array(FW * 3), fwGeo = new THREE.BufferGeometry();
fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPos, 3)); fwGeo.setAttribute('color', new THREE.BufferAttribute(fwCol, 3));
const FWP = new THREE.Points(fwGeo, new THREE.PointsMaterial({ size: 0.12, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); scene.add(FWP);
const CF = 240, cfPos = new Float32Array(CF * 3), cfCol = new Float32Array(CF * 3), cfGeo = new THREE.BufferGeometry();
cfGeo.setAttribute('position', new THREE.BufferAttribute(cfPos, 3)); cfGeo.setAttribute('color', new THREE.BufferAttribute(cfCol, 3));
const confetti = new THREE.Points(cfGeo, new THREE.PointsMaterial({ size: 0.016, vertexColors: true })); scene.add(confetti);
const CFC = [[1, 0.25, 0.45], [1, 0.8, 0.2], [0.2, 0.85, 0.8], [0.55, 0.35, 1], [1, 1, 1]];
for (let i = 0; i < CF; i++) cfCol.set(CFC[i % 5], i * 3);

// ---------- lights ----------
const key = new THREE.SpotLight(0xffd2a0, 60, 14, 0.55, 0.5, 1.6); key.position.set(-2.4, 4.2, 4.2); key.target.position.set(0, 1, 0); scene.add(key, key.target);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004;
const rim = new THREE.DirectionalLight(0x7f9cff, 2.4); rim.position.set(3, 4, -4); rim.target.position.set(0, 1, 0); scene.add(rim, rim.target);
rim.castShadow = true; rim.shadow.mapSize.set(1024, 1024); Object.assign(rim.shadow.camera, { left: -3, right: 3, top: 3, bottom: -1, near: 0.5, far: 12 }); rim.shadow.bias = -0.0006;
const sky = new THREE.HemisphereLight(0x4a5fb0, 0x3a2018, 0.55); scene.add(sky);
const warm1 = new THREE.PointLight(0xffb36b, 2.2, 5, 1.5); warm1.position.set(-1.2, 2.1, -0.6); const warm2 = new THREE.PointLight(0xff7a9a, 1.6, 5, 1.5); warm2.position.set(1.3, 2.2, -0.6); scene.add(warm1, warm2);
const candle = new THREE.PointLight(0xffa040, 0.6, 1.2, 2); candle.position.set(0.7, 0.95, 0.55); scene.add(candle);
const spot = new THREE.SpotLight(0xffe2a0, 0, 6, 0.35, 0.6, 1.2); scene.add(spot, spot.target);

// ---------- the game ----------
const ORDER = ['tommy', 'papa', 'camera', 'dadi', 'chintu', 'cake', 'phupha', 'mummy'];
const REVEALS = {
  tommy: ['NEEND SAAL', 'Khao. So jao. Repeat.', 'Tommy wali life!'],
  papa: ['GYM SAAL', 'Joining: 1 January.', 'Last visit: 3 January.'],
  camera: ['VIRAL SAAL', 'Tumhari reel viral hogi...', 'galat wali.'],
  dadi: ['SHAADI SAAL', 'Dadi ne rishta dekh liya hai.', 'Bas tumhe batana baaki hai.'],
  chintu: ['COMPARE SAAL', 'Sharma ji ka beta', 'is saal bhi aage rahega.'],
  cake: ['JACKPOT SAAL', 'Paisa, pyaar, chhutti...', 'sab DOUBLE milega!'],
  phupha: ['NARAZGI SAAL', 'Tum kuch bhi karo,', 'phupha naraz hi rahenge.'],
  mummy: ['BACHAT SAAL', 'Salary aayegi...', 'seedha mummy ke purse mein.'],
};
const headWorld = (name, out) => { PEOPLE[name].head.getWorldPosition(out); return out; };
const tmp = V(0, 0, 0), tmp2 = V(0, 0, 0);
// which pick a time belongs to: frames 14-16 of second k reveal ORDER[k]; the drone arrives over it at frame 15
function game(t) { if (t < G0 + 0.4) { return { k: 0, tgt: ORDER[0], prev: ORDER[7], left: 30 * (G0 + 0.5 - t), reveal: false }; } t -= G0; const fc = t * FPSR, k = Math.floor((Math.round(fc) + 13) / 30), left = 30 * k + 15 - fc; return { k, tgt: ORDER[k % 8], prev: ORDER[(k + 7) % 8], left, reveal: [14, 15, 16].includes(((Math.round(fc) % 30) + 30) % 30) }; }
const HOME = {}; for (const n of ORDER) HOME[n] = headWorld(n, V(0, 0, 0)).clone();
const overHead = (n) => V(HOME[n].x, 2.55, HOME[n].z * 0.6);
function droneAt(t) {
  const { tgt, prev, left, k } = game(t), u = easeInOut(clamp(1 - left / 26)), a = overHead(prev), b = overHead(tgt);
  const p = a.clone().lerp(b, u); p.y += Math.sin(u * Math.PI) * 0.18 + 0.025 * Math.sin(t * 5.1); p.z += Math.sin(u * Math.PI) * 0.15 * (k % 2 ? 1 : -1);
  return p;
}

function setFace(P, happy, look) {
  if (!P.f) return;
  P.f.happy.visible = happy; P.f.sad.visible = !happy;
  for (const p of P.f.pupils) p.position.set(look.x * 0.05 * P.R, look.y * 0.05 * P.R, 0);
  if (P.f.browL) { P.f.browL.rotation.z = Math.PI / 2 - (happy ? -0.1 : 0.35); P.f.browR.rotation.z = Math.PI / 2 + (happy ? -0.1 : 0.35); }
}
function pose(t, tb) {
  const on = lightsOn(t);
  key.intensity = BASE.key * on; rim.intensity = BASE.rim * (0.35 + 0.65 * on); warm1.intensity = 2.2 * on; warm2.intensity = 1.6 * on; sky.intensity = 0.25 + 0.3 * on; introLamp.intensity = 1.3 * (1 - on);
  CITY.forEach((m) => m.color.setScalar(0.35 + 1.25 * on));
  STARS.visible = true; FWP.visible = on > 0;
  const pz = lerp(0.22, 0.034, easeInOut(seg(t, 0.4, PLUG_IN))) + 0.004 * spring(t, PLUG_IN, 9, 10); plug.position.set(SB.x - 0.06, SB.y, SB.z + pz);
  spark.visible = t > PLUG_IN && t < PLUG_IN + 0.08; spark.position.set(SB.x - 0.06, SB.y, SB.z + 0.05);
  rocker.rotation.x = t < SWITCH_ON ? 0.22 : -0.22 + 0.04 * spring(t, SWITCH_ON, 8, 12); ledM.color.setRGB(t > PLUG_IN ? 3 : 0.2, t > PLUG_IN ? 0.25 : 0.02, 0.02);
  const G = game(tb), D = droneAt(t), v = droneAt(t + 0.03).sub(droneAt(t - 0.03)).multiplyScalar(1 / 0.06);
  drone.position.copy(D); drone.rotation.set(v.z * 0.12, 0, -v.x * 0.12);
  drone.userData.rotors.forEach((r, i) => { r.rotation.y = t * 90 + i; });
  const swing = clamp(-v.x * 0.22, -0.6, 0.6) + 0.06 * Math.sin(t * 6.3), L = 0.55;
  const cTop = D.clone().add(V(0, -0.06, 0)), cPos = cTop.clone().add(V(Math.sin(swing) * L, -Math.cos(swing) * L, 0));
  // everyone watches the crown, worried, head turned a little toward it
  for (const n of ORDER) {
    const P = PEOPLE[n]; if (P.kind === 'cake') continue; headWorld(n, tmp); const d = tmp2.copy(cPos).sub(tmp).normalize();
    P.head.rotation.set(-0.25 * clamp(d.y, 0, 1), clamp(d.x * 0.5, -0.4, 0.4), 0); setFace(P, false, V(d.x * 1.6, 1, 0));
    P.arms.forEach((a, i) => { a.rotation.set(0, 0, (i ? 1 : -1) * -0.12); });
    P.g.position.y = 0.006 * Math.sin(t * 3 + n.length);
  }
  PEOPLE.tommy.tail.rotation.z = 0.5 * Math.sin(t * 18); PEOPLE.tommy.ears.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * (0.4 + 0.05 * Math.sin(t * 7)));
  PEOPLE.cake.flames.forEach((f, i) => { f.visible = on > 0.5; f.scale.set(1, 1.8 + 0.3 * Math.sin(t * 23 + i * 2), 1); });
  candle.intensity = (0.6 + 0.1 * Math.sin(t * 19)) * on;
  BULBS.forEach(([m, c, i], j) => { const k = (0.75 + 0.25 * Math.sin(t * 2.2 + i * 0.7)) * (t > SWITCH_ON + j * 0.012 ? 1 : 0.04); m.color.setRGB(c[0] * k, c[1] * k, c[2] * k); });
  // crown: hanging under the drone, or (reveal) sitting on the winner's head
  string.visible = !G.reveal; HAT[0].visible = !(G.reveal && G.tgt === 'chintu');
  if (G.reveal) {
    const P = PEOPLE[G.tgt]; P.head.rotation.set(0.05, 0, 0); P.head.localToWorld(tmp.set(0, P.crownY, 0)); crown.position.copy(tmp); crown.rotation.set(0.12, 0, P.kind === 'cake' ? 0 : -0.12); crown.scale.setScalar(P.kind === 'cake' ? 1.12 : P.R / 0.2 * 1.05);
    setFace(P, true, V(0, 0.2, 0)); P.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * 2.5));
    P.g.position.y = 0.04;
    drone.position.y += 0.6;
  } else {
    crown.position.copy(cPos); crown.rotation.set(0, t * 0.6, swing * 0.5); crown.scale.setScalar(1);
    string.position.copy(cTop).lerp(cPos, 0.5).add(V(0, 0.04, 0)); string.scale.y = L - 0.06; string.rotation.set(0, 0, swing);
  }
  // fireworks: three bursts on a loop
  for (let b = 0; b < 3; b++) {
    const ph = (((t - SWITCH_ON) * 0.45 + b / 3 + 10) % 1), cx = [-2.6, 2.4, 0.4][b], cy = [5.2, 4.6, 6.1][b], cz = -9, r = 2.2 * Math.sqrt(clamp(ph / 0.55)), a = ph < 0.6 ? 1 - ph / 0.6 : 0;
    const col = [[3, 0.6, 1.2], [1, 2.4, 3], [3, 2.2, 0.6]][b];
    for (let i = 0; i < 70; i++) { const j = b * 70 + i, th = hash(j) * 6.283, ph2 = Math.acos(2 * hash(j + 1) - 1); fwPos.set([cx + r * Math.sin(ph2) * Math.cos(th), cy + r * Math.cos(ph2) - ph * ph * 1.2, cz + r * Math.sin(ph2) * Math.sin(th) * 0.3], j * 3); fwCol.set([col[0] * a, col[1] * a, col[2] * a], j * 3); }
  }
  fwGeo.attributes.position.needsUpdate = fwGeo.attributes.color.needsUpdate = true;
  // confetti only in the reveal, falling around the winner
  confetti.visible = G.reveal;
  if (G.reveal) { headWorld(G.tgt, tmp); for (let i = 0; i < CF; i++) cfPos.set([tmp.x + (hash(i) - 0.5) * 1.6, tmp.y - 0.5 + ((hash(i + 3) * 1.6 - (t % 1) * 0.6) % 1.6 + 1.6) % 1.6, tmp.z + 0.1 + hash(i + 9) * 0.6], i * 3); cfGeo.attributes.position.needsUpdate = true; }
  spot.intensity = G.reveal ? 6 : 0;
  if (G.reveal) { headWorld(G.tgt, tmp); spot.position.set(tmp.x + 0.6, tmp.y + 2.4, tmp.z + 1.6); spot.target.position.copy(tmp); }
}

// ---------- camera: one lens. Wide shot with a slow push; the reveal cuts to a close-up of the winner ----------
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 120);
const RAIL = new THREE.CubicBezierCurve3(V(0.25, 1.62, 5.35), V(0.15, 1.6, 5.2), V(-0.05, 1.56, 5.05), V(-0.15, 1.54, 4.95));
const PULL = new THREE.CubicBezierCurve3(V(-1.03, 0.74, -0.435), V(-1.22, 0.95, 1.6), V(-0.6, 1.6, 4.6), V(0.25, 1.62, 5.35));
const eye = V(0, 0, 0), look = V(0, 0, 0), right = V(0, 0, 0), up = V(0, 0, 0); let focus = V(0, 1.2, 0);
function shoot(t, tb, k, n) {
  const G = game(tb);
  if (G.reveal) { headWorld(G.tgt, tmp); const c = G.tgt === 'cake'; eye.set(tmp.x * 0.85 + 0.12, tmp.y + (c ? 0.3 : 0.2), tmp.z + (c ? 1.55 : 1.7)); look.set(tmp.x, tmp.y + (c ? 0.05 : 0.08), tmp.z); focus = tmp.clone(); }
  else if (t < 3.0) { eye.set(SB.x + 0.06 + 0.01 * t, SB.y + 0.12, SB.z + 0.85 - 0.03 * t); look.set(SB.x - 0.015, SB.y - 0.01, SB.z); focus = SB.clone(); }
  else if (t < 3.9) { const p = easeInOut(seg(t, 3.0, 3.9)); PULL.getPoint(p, eye); look.copy(SB).lerp(V(0, 1.42, 0), p); focus = SB.clone().lerp(V(0, 1.1, 0.1), p); }
  else { const p = easeInOut(seg(t, 3.9, total)); RAIL.getPoint(p, eye); look.set(0, 1.42, 0); focus = V(0, 1.1, 0.1); }
  camera.position.copy(eye); camera.up.set(0, 1, 0); camera.lookAt(look); camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  if (n === 1) return;
  const F = eye.distanceTo(focus), lens = G.reveal ? 0.012 : t < 3.0 ? 0.004 : 0.02;
  const a = Math.sqrt(halton(k + 1, 2)) * lens, b = halton(k + 1, 3) * Math.PI * 2, lx = Math.cos(b) * a, ly = Math.sin(b) * a;
  right.setFromMatrixColumn(camera.matrixWorld, 0); up.setFromMatrixColumn(camera.matrixWorld, 1);
  camera.position.addScaledVector(right, lx).addScaledVector(up, ly); camera.updateMatrixWorld();
  const e = camera.projectionMatrix.elements, jx = halton(k + 1, 5) - 0.5, jy = halton(k + 1, 7) - 0.5;
  e[8] += -e[0] * lx / F + 2 * jx / W; e[9] += -e[5] * ly / F + 2 * jy / H;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}
function jitterLights(k, n) { const s = n > 1 ? 0.35 : 0; key.position.set(-2.4 + (halton(k + 1, 11) - 0.5) * s, 4.2 + (halton(k + 1, 13) - 0.5) * s, 4.2); rim.position.set(3 + (halton(k + 1, 17) - 0.5) * s, 4, -4); }

// ---------- text: drawn in the grade pass ----------
const capCanvas = Object.assign(document.createElement('canvas'), { width: W, height: H }), cg = capCanvas.getContext('2d');
const capTex = new THREE.CanvasTexture(capCanvas); capTex.colorSpace = THREE.SRGBColorSpace;
function label(s, x, y, size, fill, w = 800) { cg.font = `${w} ${size}px B2`; cg.textAlign = 'center'; cg.lineJoin = 'round'; cg.shadowColor = 'rgba(0,0,0,.55)'; cg.shadowBlur = size * 0.25; cg.shadowOffsetY = size * 0.06; cg.fillStyle = fill; cg.fillText(s, x, y); cg.shadowBlur = 0; cg.shadowOffsetY = 0; }
function drawText(tb) {
  cg.clearRect(0, 0, W, H); const G = game(tb);
  const t = tb;
  if (t < G0 - 0.2) {
    if (t > 0.25 && t < SWITCH_ON - 0.1) label('PLUG LAGAO...', W / 2, 300, 96, '#ffffff');
    if (t > SWITCH_ON - 0.1) label('2027 ON!', W / 2, 430, 150, '#ffd54d');
    capTex.needsUpdate = true; return;
  }
  const sty = STYLE_NAME[styleAt(t)];
  if (!G.reveal) {
    cg.font = '800 34px B2'; const sw = cg.measureText('STYLE: ' + sty).width + 50; cg.fillStyle = 'rgba(20,12,40,.6)'; cg.beginPath(); cg.roundRect(W / 2 - sw / 2, 300, sw, 52, 26); cg.fill(); label('STYLE: ' + sty, W / 2, 338, 34, '#7ff3ff');
    label('PAUSE karo!', W / 2, 190, 112, '#ffd54d');
    label('Drone batayega tumhara 2027 kaisa hoga', W / 2, 262, 42, '#ffffff', 600);
    label('JACKPOT 8 mein se sirf 1 baar', W / 2, 1760, 40, 'rgba(255,255,255,.92)', 600);
    label('@kulmation', W / 2, 1830, 32, 'rgba(255,255,255,.6)', 600);
  } else {
    const [h, l1, l2] = REVEALS[G.tgt], win = G.tgt === 'cake';
    label('TUMHARA 2027:', W / 2, 170, 54, '#ffffff');
    label(h, W / 2, 285, h.length > 11 ? 116 : 132, win ? '#ffd54d' : '#ffffff');
    cg.fillStyle = 'rgba(255,248,236,.95)'; cg.beginPath(); cg.roundRect(110, 1520, W - 220, 190, 40); cg.fill();
    cg.font = '800 50px B2'; cg.textAlign = 'center'; cg.fillStyle = '#2a1430'; cg.fillText(l1, W / 2, 1600); cg.fillStyle = '#d8243c'; cg.fillText(l2, W / 2, 1668);
    label(win ? 'JACKPOT! 8 mein se sirf 1' : 'Pasand nahi aaya? Phir se PAUSE karo', W / 2, 1790, 40, win ? '#ffd54d' : '#ffffff');
  }
  capTex.needsUpdate = true;
}

// ---------- post ----------
const vert = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const addPass = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { tex: { value: null }, w: { value: 1 } }, vertexShader: vert,
  fragmentShader: 'uniform sampler2D tex; uniform float w; varying vec2 vUv; void main() { gl_FragColor = vec4(texture2D(tex, vUv).rgb * w, 1.0); }',
  blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendEquation: THREE.AddEquation, depthTest: false, depthWrite: false, transparent: true }));
const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.45, 0.5, 0.95);
const grade = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { tex: { value: accum.texture }, cap: { value: capTex }, seed: { value: 0 }, exposure: { value: 1 }, warm: { value: 0 }, graphic: { value: 0 } }, vertexShader: vert,
  fragmentShader: `uniform sampler2D tex, cap; uniform float seed, exposure, warm, graphic; varying vec2 vUv;
    float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233)) + seed) * 43758.5453); }
    vec3 aces(vec3 x) { return clamp(x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
    vec3 srgb(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
    void main() {
      vec2 d = vUv - 0.5; float ca = dot(d, d) * 0.008;
      vec3 c = vec3(texture2D(tex, vUv + d * ca).r, texture2D(tex, vUv).g, texture2D(tex, vUv - d * ca).b) * exposure;
      c += warm * vec3(0.35, 0.22, 0.05) * (1.0 - smoothstep(0.0, 0.75, length(d * vec2(1.0, 0.6))));
      c = mix(aces(c), c / max(1.0, max(c.r, max(c.g, c.b))), graphic);
      c *= mix(1.0, 0.55, smoothstep(0.35, 0.95, length(d * vec2(1.0, 0.65)) * 1.4));
      c = srgb(c);
      c += (h(vUv * 1000.0) - 0.5) * 0.025;
      vec4 k = texture2D(cap, vUv); c = c * (1.0 - k.a) + k.rgb;
      gl_FragColor = vec4(c, 1.0); }`, depthTest: false, depthWrite: false }));

await document.fonts.load('800 40px B2'); await document.fonts.load('600 40px B2');
for (const [tex, x, kind] of CAKE_TEX) { if (kind === 'crown') { x.clearRect(0, 0, 256, 64); x.font = '800 50px B2'; x.textAlign = 'center'; x.fillStyle = '#5a2a00'; x.fillText('2027', 128, 50); } else { x.clearRect(0, 0, 256, 96); x.font = '800 80px B2'; x.textAlign = 'center'; x.fillStyle = '#7a1f3d'; x.fillText('2027', 128, 78); } tex.needsUpdate = true; }

const BASE = {};
export function renderAt(t, n = 1) {
  setStyle(styleAt(t), { scene, key, fill: rim, bloom, renderer, grade: grade.material.uniforms, neonAt: V(0.9, 0.7, -1.19) });
  BASE.key = key.intensity; BASE.rim = rim.intensity;
  const tb = t; drawText(tb); const G = game(tb);
  renderer.setRenderTarget(accum); renderer.setClearColor(0x000000, 1); renderer.clear();
  for (let k = 0; k < n; k++) {
    const ts = n === 1 ? t : t + ((k + 0.5) / n - 0.5) * SHUTTER;
    pose(ts, tb); shoot(ts, tb, k, n); jitterLights(k, n);
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    addPass.material.uniforms.tex.value = rt.texture; addPass.material.uniforms.w.value = 1 / n;
    renderer.setRenderTarget(accum); renderer.autoClear = false; addPass.render(renderer); renderer.autoClear = true;
  }
  bloom.render(renderer, accum, accum, 0, false);
  grade.material.uniforms.seed.value = (t * 30) % 97;
  grade.material.uniforms.exposure.value = (G.reveal ? 1.0 : 1.0) * (0.75 + 0.25 * lightsOn(t)) * smooth(seg(t, 0, 0.2));
  grade.material.uniforms.warm.value = G.reveal ? (G.tgt === 'cake' ? 0.22 : 0.12) : 0;
  renderer.setRenderTarget(null); grade.render(renderer);
}
window.renderAt = renderAt; window.total = total;
