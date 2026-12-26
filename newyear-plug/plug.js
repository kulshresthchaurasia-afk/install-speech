// "2027 ko ON karo!" plug pause game (paper look), after the drone 2027 film: an 8 s pause game, 1080x1920, 30 fps.
// A party drone carries a golden 2027 crown over a family on a rooftop New Year party. Frames 14-16 of every second
// cut to a bright close-up of whoever got the crown, with their 2027 prediction. One of the 8 is the jackpot (the cake).
// Built on the 3d-animator kit: every frame is a pure function of t; sub-frames give motion blur, soft shadows and depth of field.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { setStyle } from './styles.js';
import { W, H, clamp, lerp, seg, smooth, easeInOut, backOut, spring, halton, hash } from './lib.js';

export const total = 7;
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

// string lights: two sagging strands of glowing bulbs (practicals) + warm lights that do the actual lighting
const BULBS = []; const bulbCols = [[2.6, 1.7, 0.7], [2.6, 0.9, 0.6], [1.0, 1.8, 2.6], [2.4, 2.2, 1.0]];
for (const [y0, z0, sag] of [[2.25, -1.2, 0.35], [2.9, -2.0, 0.45]]) {
  const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = -3 + 6 * u; pts.push(V(x, y0 - sag * 4 * u * (1 - u), z0)); }
  const curve = new THREE.CatmullRomCurve3(pts); const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.004, 4), mat(0x111111)); scene.add(wire);
  for (let i = 1; i < 40; i += 2) { const m = glow(...bulbCols[(i >> 1) % 4]); const b = new THREE.Mesh(sph(0.026, 12, 8), m); b.position.copy(pts[i]).add(V(0, -0.03, 0)); scene.add(b); BULBS.push([m, bulbCols[(i >> 1) % 4], i]); }
}

// ---------- the family ----------
const SKIN = [0xc58a62, 0xa86b45, 0xdcae88, 0xb97b52];
const darkM = mat(0x1a1210, 0.5), whiteM = mat(0xffffff, 0.15, 0, { clearcoat: 1 }), mouthM = mat(0x5a1220, 0.5), tongueM = mat(0xff6d84, 0.5);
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

// ---------- the game: a plug swings on its cable; frames 14-16 of each second it is IN the 2027 board ----------
const isOn = (t) => [14, 15, 16].includes(((Math.round(t * FPSR) % 30) + 30) % 30);
const revealK = (t) => Math.floor((Math.round(t * FPSR) + 13) / 30);
// the 2027 power board on a gold pole, centre stage
const BOARD_Y = 1.95;
add(new THREE.CylinderGeometry(0.025, 0.03, BOARD_Y - 0.05, 16), mat(0xffc24a, 0.3, 1), 0, (BOARD_Y - 0.05) / 2, 0.05);
const board = new THREE.Group(); board.position.set(0, BOARD_Y, 0.05); scene.add(board);
add(new RoundedBoxGeometry(0.62, 0.1, 0.18, 3, 0.03), mat(0xf6f4ee, 0.4, 0, { clearcoat: 0.6 }), 0, 0, 0, board);
for (const sx of [-0.2, 0]) { add(new THREE.CylinderGeometry(0.045, 0.045, 0.008, 32), mat(0xe2ddd0, 0.5), sx, 0.05, 0, board); for (const hx of [-0.014, 0.014]) add(new THREE.CylinderGeometry(0.006, 0.006, 0.01, 10), darkM, sx + hx, 0.052, 0, board); }
const boardLed = glow(3, 0.2, 0.2), bl = new THREE.Mesh(sph(0.012, 10, 8), boardLed); bl.position.set(0.25, 0.02, 0.092); board.add(bl);
{ const c = Object.assign(document.createElement('canvas'), { width: 256, height: 64 }), x = c.getContext('2d'); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  CAKE_TEX.push([tex, x, 'board']); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.075), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.5 })); m.position.set(0.02, 0, 0.091); board.add(m); }
// pendulum: cable + plug, pivot above the frame
const PIVOT = V(0, 4.6, 0.05), L = 2.5, A = 0.42;
const pend = new THREE.Group(); pend.position.copy(PIVOT); scene.add(pend);
const cable = add(new THREE.CylinderGeometry(0.009, 0.009, 1, 10), mat(0xff8a1f, 0.5), 0, 0, 0, pend);
const plug = new THREE.Group(); pend.add(plug);
add(new RoundedBoxGeometry(0.13, 0.17, 0.1, 3, 0.03), mat(0xffc23a, 0.35, 0, { clearcoat: 0.6 }), 0, 0.125, 0, plug);
add(new THREE.CylinderGeometry(0.03, 0.045, 0.06, 20), mat(0xffc23a, 0.4), 0, 0.235, 0, plug);
for (const hx of [-0.014, 0.014]) add(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 10), mat(0xd9b86a, 0.25, 1), hx, 0.02, 0, plug);
{ const bolt = new THREE.Shape(); [[0.012, 0.05], [-0.02, 0.0], [0.002, 0.0], [-0.012, -0.05], [0.022, 0.008], [0.0, 0.008]].forEach(([x, y], i) => i ? bolt.lineTo(x, y) : bolt.moveTo(x, y));
  const bm = new THREE.Mesh(new THREE.ShapeGeometry(bolt), new THREE.MeshStandardMaterial({ color: 0xd96a00, roughness: 0.5 })); bm.position.set(0, 0.125, 0.0505); plug.add(bm); }
// the culprit: drone wale bhaiya's drone, small, hiding in 3 places, glowing eyes in the dark
drone.scale.setScalar(0.62);
const eyeM = glow(3, 3, 0.6);
for (const s of [-1, 1]) { const e = new THREE.Mesh(sph(0.022, 12, 8), eyeM); e.position.set(s * 0.06, 0.0, 0.125); drone.add(e); }
const SPOTS = [ { p: V(0.93, 0.98, 0.32), r: V(0, -0.5, 0.25) },      // behind the cake
                { p: V(1.02, 2.62, -1.15), r: V(0, -0.3, -0.35) },    // up in the string lights
                { p: V(-1.08, 1.78, -1.3), r: V(0, 0.4, 0.2) } ];     // peeking over the parapet, top left
const tmp = V(0, 0, 0), tmp2 = V(0, 0, 0);
const headWorld = (name, out) => { PEOPLE[name].head.getWorldPosition(out); return out; };
function setFace(P, happy, look) {
  if (!P.f) return;
  P.f.happy.visible = happy; P.f.sad.visible = !happy;
  for (const p of P.f.pupils) p.position.set(look.x * 0.05 * P.R, look.y * 0.05 * P.R, 0);
  if (P.f.browL) { P.f.browL.rotation.z = Math.PI / 2 - (happy ? -0.1 : 0.35); P.f.browR.rotation.z = Math.PI / 2 + (happy ? -0.1 : 0.35); }
}
const ALL = ['papa', 'mummy', 'phupha', 'camera', 'dadi', 'chintu', 'tommy', 'cake'];
function pose(t, tb) {
  const on = isOn(tb) ? 1 : 0, k = revealK(tb), spot = SPOTS[((k % 3) + 3) % 3];
  // lights: party OFF (moonlight only) or ON (everything) in the plugged frames
  key.intensity = BASE.key * (0.12 + 0.88 * on); rim.intensity = BASE.rim * (0.45 + 0.55 * on);
  warm1.intensity = 2.2 * on; warm2.intensity = 1.6 * on; sky.intensity = 0.3 + 0.3 * on; candle.intensity = 0.6 * on;
  CITY.forEach((m) => m.color.setScalar(0.3 + 1.3 * on));
  BULBS.forEach(([m, c, i]) => { const q = on ? 1 : 0.035; m.color.setRGB(c[0] * q, c[1] * q, c[2] * q); });
  boardLed.color.setRGB(on ? 0.2 : 3, on ? 3 : 0.2, 0.2);
  STARS.visible = true; FWP.visible = !!on;
  PEOPLE.cake.flames.forEach((f, i) => { f.visible = !!on; f.scale.set(1, 1.8 + 0.3 * Math.sin(t * 23 + i * 2), 1); });
  // the plug swings through the bottom every second; plugged in during frames 14-16
  const th = on ? 0 : A * Math.sin(Math.PI * (t - 0.5)), len = on ? L + 0.07 : L;
  pend.rotation.z = th; plug.position.set(0, -len, 0); cable.position.set(0, -len / 2 + 0.13, 0); cable.scale.y = len - 0.26;
  pend.updateMatrixWorld(true); plug.getWorldPosition(tmp2); tmp2.y += 0.12;
  for (const n of ALL) {
    const P = PEOPLE[n]; if (P.kind === 'cake') continue; headWorld(n, tmp); const d = tmp.clone().negate().add(tmp2).normalize();
    P.head.rotation.set(on ? 0.05 : -0.3 * clamp(d.y, 0, 1), on ? 0.12 * Math.sin(n.length * 3) : clamp(d.x * 0.5, -0.4, 0.4), 0);
    setFace(P, !!on, on ? V(0, 0.3, 0) : V(d.x * 1.6, 1, 0));
    P.arms.forEach((a, i) => a.rotation.set(0, 0, (i ? 1 : -1) * (on ? 2.5 : 0.12)));
    P.g.position.y = on ? 0.05 : 0.006 * Math.sin(t * 3 + n.length);
  }
  PEOPLE.tommy.tail.rotation.z = (on ? 0.8 : 0.15) * Math.sin(t * 18); PEOPLE.tommy.ears.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * (0.4 + 0.05 * Math.sin(t * 7)));
  // the drone in its hiding spot: eyes glow in the dark, it waves when caught
  drone.position.copy(spot.p); drone.rotation.set(spot.r.x, spot.r.y, spot.r.z + (on ? 0.15 * Math.sin(t * 40) : 0)); drone.position.y += 0.015 * Math.sin(t * 5);
  drone.userData.rotors.forEach((r, i) => { r.rotation.y = t * 90 + i; });
  eyeM.color.setScalar(on ? 1.2 : 3.2); eyeM.color.b = on ? 0.3 : 0.6;
  // fireworks and confetti when the party is on
  for (let b = 0; b < 3; b++) {
    const cx = [-2.6, 2.4, 0.4][b], cy = [5.0, 4.4, 6.0][b], cz = -9, r = 2.0 + 0.3 * hash(k * 3 + b), col = [[3, 0.6, 1.2], [1, 2.4, 3], [3, 2.2, 0.6]][(b + k) % 3];
    for (let i = 0; i < 70; i++) { const j = b * 70 + i, a1 = hash(j) * 6.283, a2 = Math.acos(2 * hash(j + 1) - 1); fwPos.set([cx + r * Math.sin(a2) * Math.cos(a1), cy + r * Math.cos(a2), cz + r * Math.sin(a2) * Math.sin(a1) * 0.3], j * 3); fwCol.set(col, j * 3); }
  }
  fwGeo.attributes.position.needsUpdate = fwGeo.attributes.color.needsUpdate = true;
  confetti.visible = !!on;
  if (on) { for (let i = 0; i < CF; i++) cfPos.set([(hash(i + k) - 0.5) * 2.6, 0.3 + hash(i + 3 + k) * 3.0, -0.4 + hash(i + 9) * 1.4], i * 3); cfGeo.attributes.position.needsUpdate = true; }
}

// ---------- camera: one lens, a fixed front view with a tiny drift ----------
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 120);
const eye = V(0, 0, 0), look = V(0, 0, 0), right = V(0, 0, 0), up = V(0, 0, 0), focus = V(0, 1.4, 0);
function shoot(t, k, n) {
  eye.set(0.04 * Math.sin(t * 0.7), 1.78 + 0.01 * Math.sin(t), 5.75); look.set(0, 1.66, 0);
  camera.position.copy(eye); camera.up.set(0, 1, 0); camera.lookAt(look); camera.updateMatrixWorld(); camera.updateProjectionMatrix();
  if (n === 1) return;
  const F = eye.distanceTo(focus), lens = 0.012;
  const a = Math.sqrt(halton(k + 1, 2)) * lens, b = halton(k + 1, 3) * Math.PI * 2, lx = Math.cos(b) * a, ly = Math.sin(b) * a;
  right.setFromMatrixColumn(camera.matrixWorld, 0); up.setFromMatrixColumn(camera.matrixWorld, 1);
  camera.position.addScaledVector(right, lx).addScaledVector(up, ly); camera.updateMatrixWorld();
  const e = camera.projectionMatrix.elements, jx = halton(k + 1, 5) - 0.5, jy = halton(k + 1, 7) - 0.5;
  e[8] += -e[0] * lx / F + 2 * jx / W; e[9] += -e[5] * ly / F + 2 * jy / H;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}
function jitterLights(k, n) { const s = n > 1 ? 0.35 : 0; key.position.set(-2.4 + (halton(k + 1, 11) - 0.5) * s, 4.2 + (halton(k + 1, 13) - 0.5) * s, 4.2); rim.position.set(3 + (halton(k + 1, 17) - 0.5) * s, 4, -4); }

// ---------- text ----------
const capCanvas = Object.assign(document.createElement('canvas'), { width: W, height: H }), cg = capCanvas.getContext('2d');
const capTex = new THREE.CanvasTexture(capCanvas); capTex.colorSpace = THREE.SRGBColorSpace;
function label(s, x, y, size, fill, w = 800) { cg.font = `${w} ${size}px B2`; cg.textAlign = 'center'; cg.lineJoin = 'round'; cg.shadowColor = 'rgba(0,0,0,.6)'; cg.shadowBlur = size * 0.25; cg.shadowOffsetY = size * 0.06; cg.fillStyle = fill; cg.fillText(s, x, y); cg.shadowBlur = 0; cg.shadowOffsetY = 0; }
function pill(s, y, bg, fg, size = 42) { cg.font = `800 ${size}px B2`; const w = cg.measureText(s).width + 70; cg.fillStyle = bg; cg.beginPath(); cg.roundRect(W / 2 - w / 2, y - size * 0.95, w, size * 1.5, size * 0.75); cg.fill(); cg.textAlign = 'center'; cg.fillStyle = fg; cg.fillText(s, W / 2, y + size * 0.08); }
function drawText(t) {
  cg.clearRect(0, 0, W, H); const on = isOn(t), k = revealK(t);
  if (!on) {
    cg.font = '800 104px B2'; cg.textAlign = 'left'; const w1 = cg.measureText('2027 ').width, w2 = cg.measureText('ko ON karo!').width, x0 = W / 2 - (w1 + w2) / 2;
    cg.shadowColor = 'rgba(0,0,0,.6)'; cg.shadowBlur = 26; cg.fillStyle = '#ffd54d'; cg.fillText('2027', x0, 190); cg.fillStyle = '#fff7ea'; cg.fillText('ko ON karo!', x0 + w1, 190); cg.shadowBlur = 0;
    label('PAUSE karo jab plug lag jaaye', W / 2, 262, 46, '#ffffff', 600);
    pill('PARTY: OFF', 1700, 'rgba(20,14,40,.85)', '#ff6b6b');
  } else {
    label('HAPPY NEW YEAR!', W / 2, 200, 108, '#ffd54d');
    pill('PARTY: ON!', 1660, '#1f9d4a', '#ffffff');
    pill(`DRONE MILA: ${((k % 3) + 3) % 3 + 1} OF 3`, 1760, 'rgba(255,248,236,.95)', '#2a1430', 38);
    drone.getWorldPosition(tmp).add(V(0, 0.16, 0)); tmp.project(camera); const sx = clamp((tmp.x + 1) / 2 * W, 190, W - 190), sy = (1 - tmp.y) / 2 * H - 40;
    cg.font = '800 36px B2'; const s = 'Plug maine nikala tha!', w = cg.measureText(s).width + 44; cg.fillStyle = '#fff'; cg.beginPath(); cg.roundRect(sx - w / 2, sy - 44, w, 60, 30); cg.fill();
    cg.beginPath(); cg.moveTo(sx - 14, sy + 14); cg.lineTo(sx, sy + 34); cg.lineTo(sx + 14, sy + 14); cg.fill(); cg.textAlign = 'center'; cg.fillStyle = '#d8243c'; cg.fillText(s, sx, sy - 2);
  }
  label('@kulmation', W / 2, 1850, 32, 'rgba(255,255,255,.65)', 600);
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
for (const [tex, x, kind] of CAKE_TEX) { if (kind === 'crown') { x.clearRect(0, 0, 256, 64); x.font = '800 50px B2'; x.textAlign = 'center'; x.fillStyle = '#5a2a00'; x.fillText('2027', 128, 50); } else if (kind === 'board') { x.clearRect(0, 0, 256, 64); x.font = '800 52px B2'; x.textAlign = 'center'; x.fillStyle = '#d8243c'; x.fillText('2027', 128, 50); } else { x.clearRect(0, 0, 256, 96); x.font = '800 80px B2'; x.textAlign = 'center'; x.fillStyle = '#7a1f3d'; x.fillText('2027', 128, 78); } tex.needsUpdate = true; }

const BASE = {};
export function renderAt(t, n = 1) {
  setStyle('paper', { scene, key, fill: rim, bloom, renderer, grade: grade.material.uniforms });
  BASE.key = key.intensity; BASE.rim = rim.intensity;
  const on = isOn(t);
  pose(t, t); shoot(t, 0, 1); drawText(t);
  renderer.setRenderTarget(accum); renderer.setClearColor(0x000000, 1); renderer.clear();
  for (let k = 0; k < n; k++) {
    const ts = n === 1 ? t : t + ((k + 0.5) / n - 0.5) * SHUTTER;
    pose(ts, t); shoot(ts, k, n); jitterLights(k, n);
    renderer.setRenderTarget(rt); renderer.render(scene, camera);
    addPass.material.uniforms.tex.value = rt.texture; addPass.material.uniforms.w.value = 1 / n;
    renderer.setRenderTarget(accum); renderer.autoClear = false; addPass.render(renderer); renderer.autoClear = true;
  }
  bloom.render(renderer, accum, accum, 0, false);
  grade.material.uniforms.seed.value = (t * 30) % 97;
  grade.material.uniforms.exposure.value = on ? 0.9 : 0.95;
  grade.material.uniforms.warm.value = on ? 0.12 : 0;
  renderer.setRenderTarget(null); grade.render(renderer);
}
window.renderAt = renderAt; window.total = total;

