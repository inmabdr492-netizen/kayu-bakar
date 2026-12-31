// SET - desa tropis Indonesia: halaman Sugeng, warung Bu Tini, rumah genteng, kebun teh, gunung.
// Built in the kit style: flat toon solids, ink outlines from the post pass, painted canvas signs (Bahasa Indonesia).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon} from '../../engine/look/look';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'kayu/voice.mp3', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const M = (c: string) => lookToon({color: c});
const MATS: Record<string, THREE.Material> = {};
const mat = (c: string) => (MATS[c] ??= M(c));
type V3 = [number, number, number];
const B: React.FC<{p: V3; s: V3; c: string; r?: V3; tex?: string; tr?: [number, number]}> = ({p, s, c, r, tex, tr}) => (
  <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s} /><primitive object={tex ? texMat(tex, tr?.[0] ?? 2, tr?.[1] ?? 2, c) : mat(c)} attach="material" /></mesh>);
const Cyl: React.FC<{p: V3; r1: number; r2: number; h: number; c: string; rot?: V3; seg?: number; tex?: string; tr?: [number, number]}> = ({p, r1, r2, h, c, rot, seg = 12, tex, tr}) => (
  <mesh position={p} rotation={rot} castShadow receiveShadow><cylinderGeometry args={[r1, r2, h, seg]} /><primitive object={tex ? texMat(tex, tr?.[0] ?? 1, tr?.[1] ?? 1, c) : mat(c)} attach="material" /></mesh>);
const Sph: React.FC<{p: V3; s: V3; c: string; tex?: string}> = ({p, s, c, tex}) => (
  <mesh position={p} scale={s}><sphereGeometry args={[1, 11, 8]} /><primitive object={tex ? texMat(tex, 2, 1, c) : mat(c)} attach="material" /></mesh>);
const Cone: React.FC<{p: V3; r: number; h: number; c: string; rot?: V3}> = ({p, r, h, c, rot}) => (
  <mesh position={p} rotation={rot} castShadow><coneGeometry args={[r, h, 14]} /><primitive object={mat(c)} attach="material" /></mesh>);


// ---- HD procedural textures (canvas, cached) ----
const TEXC = new Map<string, THREE.CanvasTexture>();
function makeTex(key: string, draw: (g: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void, rx = 1, ry = 1) {
  const k = key + rx + 'x' + ry; let t = TEXC.get(k); if (t) return t;
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d')!; let seed = key.length * 7919 + 13;
  const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
  draw(g, 512, 512, rnd);
  t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); TEXC.set(k, t); return t;
}
const speck = (g: CanvasRenderingContext2D, w: number, h: number, n: number, cols: string[], rnd: () => number, r = 3) => {
  for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.globalAlpha = 0.25 + rnd() * 0.55;
    g.beginPath(); g.ellipse(rnd() * w, rnd() * h, r * (0.4 + rnd()), r * (0.3 + rnd() * 0.7), rnd() * 3, 0, 7); g.fill(); } g.globalAlpha = 1; };
const TEXDRAW: Record<string, (g: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void> = {
  dirt: (g, w, h, rnd) => { g.fillStyle = '#bd9a6c'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 70; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(140,100,60,.18)' : 'rgba(235,205,160,.16)';
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 30 + rnd() * 80, 14 + rnd() * 34, rnd() * 3, 0, 7); g.fill(); }
    speck(g, w, h, 2600, ['#8a6238', '#d8b47e', '#6e4c2a', '#e8d0a2'], rnd, 2.6);
    speck(g, w, h, 260, ['#a89a86', '#c4b8a4', '#8a7c68'], rnd, 5);
    g.strokeStyle = 'rgba(90,60,34,.5)'; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 5; j++) { x += (rnd() - 0.5) * 70; y += (rnd() - 0.5) * 46; g.lineTo(x, y); } g.stroke(); } },
  grass: (g, w, h, rnd) => { g.fillStyle = '#66854e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 50; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(60,120,48,.25)' : 'rgba(140,200,100,.2)';
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 40 + rnd() * 80, 20 + rnd() * 40, rnd() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 5200; i++) { const x = rnd() * w, y = rnd() * h;
      g.strokeStyle = ['#3f7c34', '#6cb45a', '#8ac86e', '#4c8c40'][Math.floor(rnd() * 4)]; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 8, y - 7 - rnd() * 13); g.stroke(); } },
  wood: (g, w, h, rnd) => { g.fillStyle = '#9a6c3c'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 86) { g.fillStyle = `rgba(${120 + rnd() * 50},${78 + rnd() * 30},${38 + rnd() * 18},.55)`; g.fillRect(0, y, w, 84);
      g.fillStyle = 'rgba(60,38,20,.8)'; g.fillRect(0, y + 82, w, 4); }
    for (let i = 0; i < 240; i++) { const y = rnd() * h; g.strokeStyle = `rgba(70,44,22,${0.15 + rnd() * 0.3})`; g.lineWidth = 1 + rnd() * 2;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / 70 + i) * 4); g.stroke(); }
    for (let i = 0; i < 14; i++) { const x = rnd() * w, y = rnd() * h;
      g.strokeStyle = 'rgba(60,38,20,.65)'; for (let r = 3; r < 15; r += 4) { g.beginPath(); g.ellipse(x, y, r * 1.6, r, 0, 0, 7); g.stroke(); } } },
  genteng: (g, w, h, rnd) => { g.fillStyle = '#a84a28'; g.fillRect(0, 0, w, h);
    const tw = 64, th = 64;
    for (let row = 0; row < h / th + 1; row++) for (let col = -1; col < w / tw + 1; col++) {
      const x = col * tw + (row % 2) * tw / 2, y = row * th;
      const gr = g.createLinearGradient(x, y, x + tw, y);
      gr.addColorStop(0, '#7e3418'); gr.addColorStop(0.35, '#c25c30'); gr.addColorStop(0.55, '#d87040'); gr.addColorStop(1, '#6e2c14');
      g.fillStyle = gr; g.beginPath(); g.moveTo(x + 3, y); g.lineTo(x + tw - 3, y); g.lineTo(x + tw - 7, y + th); g.quadraticCurveTo(x + tw / 2, y + th + 13, x + 7, y + th); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(50,20,10,.55)'; g.lineWidth = 2.5; g.stroke(); }
    speck(g, w, h, 700, ['#5e2812', '#e89060'], rnd, 2.2); },
  seng: (g, w, h, rnd) => { for (let x = 0; x < w; x += 42) { const gr = g.createLinearGradient(x, 0, x + 42, 0);
      gr.addColorStop(0, '#7e8a92'); gr.addColorStop(0.4, '#c4ccd2'); gr.addColorStop(0.6, '#aeb8be'); gr.addColorStop(1, '#6a767e');
      g.fillStyle = gr; g.fillRect(x, 0, 42, h); }
    speck(g, w, h, 500, ['#8a5a38', '#6e4a2e', '#d8dee2'], rnd, 3);
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(140,84,44,.35)'; g.fillRect(rnd() * w, rnd() * h, 3 + rnd() * 6, 24 + rnd() * 80); } },
  bamboo: (g, w, h, rnd) => { const gr = g.createLinearGradient(0, 0, w, 0);
    gr.addColorStop(0, '#6a9a42'); gr.addColorStop(0.35, '#a8cc72'); gr.addColorStop(0.6, '#8ab85a'); gr.addColorStop(1, '#5a8838');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 130; i++) { const x = rnd() * w; g.strokeStyle = `rgba(70,110,44,${0.12 + rnd() * 0.25})`; g.lineWidth = 1.5;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - 0.5) * 10, h); g.stroke(); }
    for (const y of [42, 170, 298, 426]) { g.fillStyle = '#4c742e'; g.fillRect(0, y, w, 13); g.fillStyle = '#c4e09a'; g.fillRect(0, y + 13, w, 6); } },
  plaster: (g, w, h, rnd) => { g.fillStyle = '#f4ead2'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(180,150,105,.14)' : 'rgba(255,252,240,.2)';
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 26 + rnd() * 70, 16 + rnd() * 44, rnd() * 3, 0, 7); g.fill(); }
    speck(g, w, h, 1500, ['#cbb894', '#e2d2ae', '#b49a72'], rnd, 1.8);
    g.strokeStyle = 'rgba(120,95,65,.35)'; g.lineWidth = 1.4;
    for (let i = 0; i < 16; i++) { let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y);
      for (let j = 0; j < 4; j++) { x += (rnd() - 0.5) * 44; y += rnd() * 30; g.lineTo(x, y); } g.stroke(); }
    const gr = g.createLinearGradient(0, h * 0.82, 0, h); gr.addColorStop(0, 'rgba(110,90,60,0)'); gr.addColorStop(1, 'rgba(110,90,60,.4)');
    g.fillStyle = gr; g.fillRect(0, h * 0.82, w, h * 0.18); },
  leaf: (g, w, h, rnd) => { g.fillStyle = '#557d42'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 46; i++) { const x = rnd() * w, y = rnd() * h, a = rnd() * Math.PI;
      g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = ['#3c7c34', '#5ca84c', '#6cbc5a', '#478c3c'][Math.floor(rnd() * 4)];
      g.beginPath(); g.ellipse(0, 0, 52 + rnd() * 40, 13 + rnd() * 8, 0, 0, 7); g.fill();
      g.strokeStyle = 'rgba(30,70,28,.6)'; g.lineWidth = 2; g.beginPath(); g.moveTo(-70, 0); g.lineTo(70, 0); g.stroke(); g.restore(); }
    speck(g, w, h, 500, ['#2e6428', '#7cc46a'], rnd, 2.4); },
  anyaman: (g, w, h, rnd) => { g.fillStyle = '#b89868'; g.fillRect(0, 0, w, h);
    const cw = 64, ch = 42;
    for (let row = 0; row < h / ch; row++) for (let col = 0; col < w / cw; col++) {
      const x = col * cw, y = row * ch, over = (row + col) % 2 === 0;
      const gr = over ? g.createLinearGradient(x, y, x, y + ch) : g.createLinearGradient(x, y, x + cw, y);
      gr.addColorStop(0, '#8a6c42'); gr.addColorStop(0.45, '#d4b47e'); gr.addColorStop(1, '#7a5c36');
      g.fillStyle = gr; g.fillRect(x + 1.5, y + 1.5, cw - 3, ch - 3);
      g.strokeStyle = 'rgba(80,58,32,.35)'; g.lineWidth = 1.4;
      for (let i = 1; i < 5; i++) { g.beginPath();
        if (over) { g.moveTo(x + 3, y + i * ch / 5); g.lineTo(x + cw - 3, y + i * ch / 5); }
        else { g.moveTo(x + i * cw / 5, y + 3); g.lineTo(x + i * cw / 5, y + ch - 3); } g.stroke(); } }
    speck(g, w, h, 900, ['#6e5230', '#e2c892'], rnd, 1.8); },
  karung: (g, w, h, rnd) => { g.fillStyle = '#bfae8e'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 7) { g.fillStyle = x % 14 ? 'rgba(120,100,70,.4)' : 'rgba(230,218,190,.45)'; g.fillRect(x, 0, 3.5, h); }
    for (let y = 0; y < h; y += 7) { g.fillStyle = y % 14 ? 'rgba(110,92,64,.34)' : 'rgba(235,224,198,.4)'; g.fillRect(0, y, w, 3.5); }
    speck(g, w, h, 1200, ['#8a764f', '#e8dcbc'], rnd, 1.7); },
  bark: (g, w, h, rnd) => { g.fillStyle = '#6e4c2e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) { const x = rnd() * w, wd = 8 + rnd() * 26;
      const gr = g.createLinearGradient(x, 0, x + wd, 0);
      gr.addColorStop(0, 'rgba(40,26,14,.85)'); gr.addColorStop(0.5, 'rgba(150,108,68,.9)'); gr.addColorStop(1, 'rgba(40,26,14,.85)');
      g.fillStyle = gr; g.fillRect(x, 0, wd, h); }
    for (let i = 0; i < 160; i++) { const x = rnd() * w; g.strokeStyle = `rgba(30,20,10,${0.3 + rnd() * 0.4})`; g.lineWidth = 2 + rnd() * 3;
      g.beginPath(); g.moveTo(x, 0); for (let y = 0; y <= h; y += 64) g.lineTo(x + Math.sin(y / 60 + i) * 9, y); g.stroke(); }
    speck(g, w, h, 700, ['#4a6a38', '#8aa86a'], rnd, 3.2); },
  stone: (g, w, h, rnd) => { g.fillStyle = '#a89c8c'; g.fillRect(0, 0, w, h);
    speck(g, w, h, 3200, ['#8a7e6e', '#c0b4a2', '#6e6254', '#d4c8b4'], rnd, 2.6);
    for (let i = 0; i < 40; i++) { g.strokeStyle = 'rgba(80,70,58,.4)'; g.lineWidth = 1.6;
      g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 18 + rnd() * 44, 12 + rnd() * 28, rnd() * 3, 0, 7); g.stroke(); } speck(g, w, h, 900, ['#5a7c42', '#759c52', '#425e30'], rnd, 4.5); },
};
const texMat = (key: string, rx = 1, ry = 1, tint = '#ffffff') => {
  const m = lookToon({color: tint, map: makeTex(key, TEXDRAW[key], rx, ry)}) as THREE.MeshToonMaterial;
  m.bumpMap = makeTex(key, TEXDRAW[key], rx, ry); m.bumpScale = 0.6; return m; };

const signTex = (lines: string[], bg: string, fg: string) => {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 320;
  const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 1024, 320);
  g.lineWidth = 14; g.strokeStyle = fg; g.strokeRect(16, 16, 992, 288);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  lines.forEach((l, i) => { let s = lines.length > 1 ? 118 : 150; g.font = `900 ${s}px "Archivo Black", Impact, sans-serif`;
    while (g.measureText(l).width > 920 && s > 30) { s -= 6; g.font = `900 ${s}px "Archivo Black", Impact, sans-serif`; }
    g.fillText(l, 512, 320 * (i + 0.5) / lines.length + 6); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};
const Sign: React.FC<{p: V3; s: [number, number]; lines: string[]; bg: string; fg: string; ry?: number}> = ({p, s, lines, bg, fg, ry = 0}) => {
  const t = useMemo(() => signTex(lines, bg, fg), []);
  return <mesh position={p} rotation={[0, ry, 0]}><planeGeometry args={s} /><meshBasicMaterial map={t} toneMapped={false} /></mesh>;
};


// alpha-cutout grass tuft (blades) + leafy cluster planes: volume without blobs
const alphaTex = (key: string, draw: (g: CanvasRenderingContext2D, rnd: () => number) => void) => {
  const k = 'a_' + key; let t = TEXC.get(k); if (t) return t;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!;
  let seed = key.length * 104729 + 7; const rnd = () => ((seed = (seed * 16807 + 11) % 2147483647) / 2147483647);
  draw(g, rnd); t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; TEXC.set(k, t); return t; };
const tuftMat = () => new THREE.MeshToonMaterial({map: alphaTex('tuft', (g, rnd) => {
  for (let i = 0; i < 90; i++) { const x = 18 + rnd() * 220, hgt = 90 + rnd() * 150, bend = (rnd() - 0.5) * 70;
    g.strokeStyle = ['#4a7038', '#5d8a44', '#759c52', '#3e6232', '#87aa5e'][Math.floor(rnd() * 5)]; g.lineWidth = 3.5 + rnd() * 3;
    g.beginPath(); g.moveTo(x, 256); g.quadraticCurveTo(x + bend * 0.3, 256 - hgt * 0.6, x + bend, 256 - hgt); g.stroke(); } }),
  transparent: true, alphaTest: 0.35, side: THREE.DoubleSide});
let TUFT: THREE.Material | null = null;
const GrassTuft: React.FC<{p: V3; s: number; ry: number}> = ({p, s, ry}) => {
  TUFT ??= tuftMat();
  return (<group position={p} rotation={[0, ry, 0]}>
    {[0, Math.PI / 3, 2 * Math.PI / 3].map((a, i) => (
      <mesh key={i} position={[0, 0.21 * s, 0]} rotation={[0, a, 0]}><planeGeometry args={[0.55 * s, 0.42 * s]} />
        <primitive object={TUFT} attach="material" /></mesh>))}
  </group>); };
const Canopy: React.FC<{p: V3; s: number; seed: number}> = ({p, s, seed}) => {
  const blobs = useMemo(() => { let sd = seed * 31 + 5; const rnd = () => ((sd = (sd * 16807 + 11) % 2147483647) / 2147483647);
    return Array.from({length: 14}, () => { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 1.15, y = (rnd() - 0.35) * 1.1;
      return {p: [Math.cos(a) * r, y + 0.25 * (1 - r / 1.3), Math.sin(a) * r * 0.8] as V3,
        s: [0.42 + rnd() * 0.4, 0.3 + rnd() * 0.28, 0.42 + rnd() * 0.4] as V3,
        c: ['#c9dcbc', '#b7d2a8', '#d6e6c8', '#a9c69a'][Math.floor(rnd() * 4)]}; }); }, [seed]);
  return (<group position={p} scale={s}>{blobs.map((b, i) => <Sph key={i} p={b.p} s={b.s} c={b.c} tex="leaf" />)}</group>); };
const Frond: React.FC<{p: V3; a: number; len: number; droop: number; c: string}> = ({p, a, len, droop, c}) => (
  <group position={p} rotation={[0, -a, 0]}>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[len * (0.22 + i * 0.26), 0.16 - i * droop, 0]} rotation={[0, 0, -0.18 - i * 0.34]} scale={[len * 0.34, 0.16, 0.34]} castShadow>
        <sphereGeometry args={[1, 12, 7]} /><primitive object={texMat('leaf', 2, 1, c)} attach="material" /></mesh>))}
  </group>);


// ---- 3D sachet packets: puffy body, crimped seals, glossy printed label ----
const SACHETS: [string, string, string][] = [
  ['KOPI', '#7a3a1e', '#f2b234'], ['SAMPO', '#2f6fb5', '#bfe0ea'], ['BUMBU', '#c8432a', '#f7d154'],
  ['SNACK', '#e87a2a', '#fdf3da'], ['TEH', '#2f8a5f', '#f2e3c0'], ['SUSU', '#8a4a7a', '#f4d8ea'],
  ['MIE', '#d0532f', '#f7d154'], ['GULA', '#3f9a8c', '#fdf3da']];
const sachetTex = (i: number) => alphaTex('sachet' + i, (g, rnd) => {
  const [name, bg, fg] = SACHETS[i % SACHETS.length];
  g.fillStyle = bg; g.fillRect(0, 0, 256, 256);
  const gr = g.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, 'rgba(0,0,0,.34)'); gr.addColorStop(0.28, 'rgba(255,255,255,.34)'); gr.addColorStop(0.5, 'rgba(255,255,255,.05)');
  gr.addColorStop(0.78, 'rgba(255,255,255,.26)'); gr.addColorStop(1, 'rgba(0,0,0,.36)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = fg; g.beginPath(); g.ellipse(128, 118, 92, 66, 0, 0, 7); g.fill();
  g.fillStyle = bg; g.font = '900 52px Arial'; g.textAlign = 'center'; g.fillText(name, 128, 136);
  g.fillStyle = 'rgba(255,255,255,.92)'; g.font = '700 25px Arial'; g.fillText('• ENAK •', 128, 208);
  g.fillStyle = fg; g.fillRect(0, 226, 256, 30);
  for (let x = 0; x < 256; x += 10) { g.fillStyle = 'rgba(0,0,0,.22)'; g.fillRect(x, 0, 4, 24); g.fillRect(x, 232, 4, 24); }
  speck(g, 256, 256, 160, ['#ffffff'], rnd, 1.6); });
const Sachet: React.FC<{p: V3; i: number; sway: number}> = ({p, i, sway}) => (
  <group position={p} rotation={[sway * 0.6, sway, sway * 1.4]}>
    <Cyl p={[0, 0.31, 0]} r1={0.006} r2={0.006} h={0.2} c="#4a3a2c" />
    <mesh castShadow><boxGeometry args={[0.31, 0.45, 0.085]} />
      <primitive object={new THREE.MeshStandardMaterial({map: sachetTex(i), roughness: 0.25, metalness: 0.1})} attach="material" /></mesh>
    <mesh position={[0, 0, 0.045]} scale={[0.145, 0.2, 0.035]}><sphereGeometry args={[1, 12, 9]} />
      <primitive object={new THREE.MeshStandardMaterial({map: sachetTex(i), roughness: 0.22, metalness: 0.1, transparent: true, opacity: 0.55})} attach="material" /></mesh>
    <B p={[0, 0.245, 0]} s={[0.3, 0.055, 0.035]} c={SACHETS[i % SACHETS.length][1]} />
    <B p={[0, -0.245, 0]} s={[0.3, 0.055, 0.035]} c={SACHETS[i % SACHETS.length][2]} />
    {[-0.12, -0.06, 0, 0.06, 0.12].map((x, j) => <B key={j} p={[x, 0.245, 0.02]} s={[0.018, 0.055, 0.012]} c="#2a1c12" />)}
  </group>);
// ---- layered flame: alpha teardrop tongues, additive glow ----
const flameTex = (key: string, stops: [number, string][]) => alphaTex(key, (g) => {
  const gr = g.createRadialGradient(128, 205, 8, 128, 150, 150);
  stops.forEach(([o, c]) => gr.addColorStop(o, c));
  g.fillStyle = gr; g.beginPath();
  g.moveTo(128, 4); g.bezierCurveTo(168, 78, 196, 128, 188, 182);
  g.bezierCurveTo(180, 232, 76, 232, 68, 182); g.bezierCurveTo(60, 128, 92, 74, 128, 4); g.fill(); });
let FLAME_MATS: THREE.Material[] | null = null;
const Flame: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  FLAME_MATS ??= [
    new THREE.MeshBasicMaterial({map: flameTex('fl_o', [[0, 'rgba(255,214,120,.95)'], [0.35, 'rgba(249,140,40,.88)'], [0.72, 'rgba(232,84,24,.55)'], [1, 'rgba(200,50,10,0)']]), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending}),
    new THREE.MeshBasicMaterial({map: flameTex('fl_y', [[0, 'rgba(255,252,220,1)'], [0.4, 'rgba(255,214,90,.95)'], [0.78, 'rgba(249,150,40,.45)'], [1, 'rgba(249,120,30,0)']]), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending}),
    new THREE.MeshBasicMaterial({map: flameTex('fl_w', [[0, 'rgba(255,255,255,1)'], [0.55, 'rgba(255,240,190,.9)'], [1, 'rgba(255,210,110,0)']]), transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending})];
  const tongues = [0, 1, 2, 3, 4, 5].map((i) => {
    const a = i / 6 * Math.PI * 2, fl = 0.82 + 0.24 * Math.sin(t * 11 + i * 2.3) + 0.1 * Math.sin(t * 23 + i * 1.7);
    return {a, x: Math.cos(a) * 0.17, z: Math.sin(a) * 0.17, w: 0.66 * (2 - fl) * 0.85, h: 1.3 * fl, lean: 0.14 * Math.sin(t * 7 + i * 2)};
  });
  return (<group>
    {tongues.map((q, i) => (
      <group key={i} position={[q.x, 0.1, q.z]} rotation={[0, -q.a + Math.PI / 2, q.lean]}>
        <mesh position={[0, q.h / 2, 0]}><planeGeometry args={[q.w, q.h]} /><primitive object={FLAME_MATS![0]} attach="material" /></mesh>
        <mesh position={[0, q.h * 0.36, 0.012]}><planeGeometry args={[q.w * 0.62, q.h * 0.72]} /><primitive object={FLAME_MATS![1]} attach="material" /></mesh>
        <mesh position={[0, q.h * 0.2, 0.024]}><planeGeometry args={[q.w * 0.34, q.h * 0.42]} /><primitive object={FLAME_MATS![2]} attach="material" /></mesh>
      </group>))}
    {/* glowing embers + sparks */}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * 2.4, r = 0.14 + (i % 3) * 0.13;
      return <Sph key={'em' + i} p={[Math.cos(a) * r, 0.1, Math.sin(a) * r]} s={[0.075, 0.05, 0.07]} c={i % 2 ? '#f2762a' : '#c8431a'} />; })}
    {[0, 1, 2, 3, 4, 5].map((i) => { const u = (t * 0.55 + i * 0.17) % 1;
      return <Sph key={'sp' + i} p={[Math.sin(i * 7 + t * 3) * 0.22 * u, 0.55 + u * 1.15, Math.cos(i * 5) * 0.16 * u]} s={[0.02, 0.02, 0.02]} c="#f7d154" />; })}
  </group>); };


// ---- real leaves: alpha-cutout individual leaflets with midrib + side veins ----
const drawLeaf = (g: CanvasRenderingContext2D, x: number, y: number, len: number, wid: number, ang: number, col: string) => {
  g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = col;
  g.beginPath(); g.moveTo(0, 0);
  g.bezierCurveTo(len * 0.3, -wid, len * 0.75, -wid * 0.72, len, 0);
  g.bezierCurveTo(len * 0.75, wid * 0.72, len * 0.3, wid, 0, 0); g.fill();
  g.strokeStyle = 'rgba(28,58,24,.75)'; g.lineWidth = Math.max(1.4, wid * 0.09);
  g.beginPath(); g.moveTo(2, 0); g.lineTo(len - 3, 0); g.stroke();
  g.lineWidth = Math.max(0.8, wid * 0.045); g.strokeStyle = 'rgba(28,58,24,.5)';
  for (let i = 1; i < 6; i++) { const u = i / 6, lx = len * u, ly = wid * 0.62 * Math.sin(Math.PI * u);
    g.beginPath(); g.moveTo(lx, 0); g.lineTo(lx + len * 0.1, -ly); g.stroke();
    g.beginPath(); g.moveTo(lx, 0); g.lineTo(lx + len * 0.1, ly); g.stroke(); }
  g.restore(); };
const LEAF_COLS = ['#3e7034', '#4c843e', '#5c9848', '#6ca854', '#477a3a', '#7ab45e', '#598c42'];
const clusterMat = (key: string) => new THREE.MeshToonMaterial({
  map: alphaTex(key, (g, rnd) => {
    for (let i = 0; i < 150; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 104;
      drawLeaf(g, 128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 0.86, 30 + rnd() * 34, 9 + rnd() * 8, rnd() * Math.PI * 2,
        LEAF_COLS[Math.floor(rnd() * LEAF_COLS.length)]); } }),
  transparent: true, alphaTest: 0.32, side: THREE.DoubleSide});
let CLUSTER_MATS: THREE.Material[] | null = null;
const LeafCluster: React.FC<{p: V3; s: number; seed: number}> = ({p, s, seed}) => {
  CLUSTER_MATS ??= [clusterMat('cluster0'), clusterMat('cluster1'), clusterMat('cluster2')];
  return (<group position={p} scale={s}>
    {[0, 1, 2].map((i) => (
      <mesh key={i} rotation={[0.24 * (i - 1), i * Math.PI / 3 + seed, 0.14 * (i - 1)]}>
        <planeGeometry args={[2.5, 2.15]} />
        <primitive object={CLUSTER_MATS![(seed + i) % 3]} attach="material" /></mesh>))}
  </group>); };
const bananaMat = () => new THREE.MeshToonMaterial({
  map: alphaTex('banana', (g, rnd) => {
    g.save(); g.translate(8, 128);
    const gr = g.createLinearGradient(0, -70, 0, 70);
    gr.addColorStop(0, '#4c8c3e'); gr.addColorStop(0.5, '#6cab52'); gr.addColorStop(1, '#3e7a34');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(70, -78, 190, -72, 248, -6); g.bezierCurveTo(190, 62, 70, 74, 0, 0); g.fill();
    g.strokeStyle = 'rgba(30,66,26,.8)'; g.lineWidth = 5;
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(130, -8, 248, -6); g.stroke();
    g.lineWidth = 1.8; g.strokeStyle = 'rgba(30,66,26,.45)';
    for (let x = 16; x < 240; x += 11) { const wdt = 66 * Math.sin(Math.PI * x / 256);
      g.beginPath(); g.moveTo(x, -3); g.lineTo(x + 9, -wdt); g.stroke();
      g.beginPath(); g.moveTo(x, -3); g.lineTo(x + 9, wdt * 0.92); g.stroke(); }
    g.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 7; i++) { const x = 40 + rnd() * 190, side = rnd() < 0.5 ? -1 : 1;
      g.beginPath(); g.moveTo(x, side * 72); g.lineTo(x + 5, side * (8 + rnd() * 22)); g.lineTo(x + 11, side * 72); g.fill(); }
    g.restore(); }),
  transparent: true, alphaTest: 0.3, side: THREE.DoubleSide});
const frondMat = () => new THREE.MeshToonMaterial({
  map: alphaTex('frond', (g, rnd) => {
    g.strokeStyle = '#5a7c38'; g.lineWidth = 6;
    g.beginPath(); g.moveTo(4, 140); g.quadraticCurveTo(130, 108, 252, 138); g.stroke();
    for (let i = 0; i < 26; i++) { const u = i / 25, x = 12 + u * 232, y = 138 - Math.sin(u * Math.PI) * 26;
      const len = 62 * (1 - u * 0.45) * (0.75 + rnd() * 0.4);
      drawLeaf(g, x, y, len, 5.5, -0.95 - u * 0.25, LEAF_COLS[Math.floor(rnd() * LEAF_COLS.length)]);
      drawLeaf(g, x, y, len * 0.94, 5.5, 0.95 + u * 0.25, LEAF_COLS[Math.floor(rnd() * LEAF_COLS.length)]); } }),
  transparent: true, alphaTest: 0.3, side: THREE.DoubleSide});
let BANANA_M: THREE.Material | null = null, FROND_M: THREE.Material | null = null;
const LeafFrond: React.FC<{p: V3; a: number; len: number; droop: number; kind: 'banana' | 'coconut'}> = ({p, a, len, droop, kind}) => {
  BANANA_M ??= bananaMat(); FROND_M ??= frondMat();
  return (<group position={p} rotation={[0, -a, 0]}>
    {[0, 1].map((i) => (
      <mesh key={i} position={[len * (0.28 + i * 0.42), 0.22 - i * droop, 0]} rotation={[-0.1, 0, -0.16 - i * 0.4]}>
        <planeGeometry args={[len * 0.92, len * (kind === 'banana' ? 0.42 : 0.5)]} />
        <primitive object={kind === 'banana' ? BANANA_M : FROND_M} attach="material" /></mesh>))}
  </group>); };
// falling leaves: individual leaflets fluttering down, some resting on ground
const singleLeafMat = (i: number) => new THREE.MeshToonMaterial({
  map: alphaTex('leaf' + i, (g) => drawLeaf(g, 14, 128, 228, 74, 0, ['#5c9848', '#7ab45e', '#a8a84a'][i])),
  transparent: true, alphaTest: 0.3, side: THREE.DoubleSide});
let LEAF_MATS: THREE.Material[] | null = null;
const FallingLeaves: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  LEAF_MATS ??= [singleLeafMat(0), singleLeafMat(1), singleLeafMat(2)];
  const leaves = Array.from({length: 16}, (_, i) => {
    const u = (t * 0.055 + i * 0.173) % 1;
    const x0 = -4.6 + (i * 1.37) % 9.2, z0 = -3.4 + (i * 0.83) % 4.6;
    return {x: x0 + Math.sin(t * 1.4 + i * 2.2) * 0.55 * u + u * 1.1, y: 3.6 - u * 3.38,
      z: z0 + Math.cos(t * 1.1 + i) * 0.3 * u, rx: t * (1.6 + (i % 3) * 0.5) + i, ry: t * 1.2 + i * 2, rz: Math.sin(t * 2 + i) * 0.9, i};
  });
  return (<>
    {leaves.map((q) => (
      <mesh key={q.i} position={[q.x, Math.max(0.22, q.y), q.z]} rotation={[q.rx, q.ry, q.rz]}>
        <planeGeometry args={[0.3, 0.3]} /><primitive object={LEAF_MATS![q.i % 3]} attach="material" /></mesh>))}
    {Array.from({length: 14}, (_, i) => (
      <mesh key={'g' + i} position={[-3.8 + (i * 1.13) % 7.6, 0.03, 0.2 + (i * 0.71) % 3.6]} rotation={[-Math.PI / 2, 0, i * 1.7]}>
        <planeGeometry args={[0.26, 0.26]} /><primitive object={LEAF_MATS![i % 3]} attach="material" /></mesh>))}
  </>); };

const House: React.FC<{x: number; z: number; w: number; wall: string; roof: string; ry?: number}> = ({x, z, w, wall, roof, ry = 0}) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <B p={[0, 1.35, 0]} s={[w, 2.7, 2.6]} c={wall} tex="plaster" tr={[3, 2]} />
    <B p={[0, 0.18, 1.32]} s={[w + 0.15, 0.36, 0.12]} c="#8a6a4a" />
    {/* genteng roof: two slabs + ridge */}
    <B p={[0, 3.25, 0.78]} s={[w + 0.9, 0.14, 2.1]} c="#ffffff" tex="genteng" tr={[6, 3]} r={[0.62, 0, 0]} />
    <B p={[0, 3.25, -0.78]} s={[w + 0.9, 0.14, 2.1]} c="#e8ddd2" tex="genteng" tr={[6, 3]} r={[-0.62, 0, 0]} />
    <Cyl p={[0, 3.78, 0]} r1={0.13} r2={0.13} h={w + 0.9} c="#8a3a22" rot={[0, 0, Math.PI / 2]} />
    {/* door + windows with green frames */}
    <B p={[-w / 4, 1.05, 1.33]} s={[0.92, 2.1, 0.08]} c="#1d6a4a" />
    <B p={[-w / 4, 1.05, 1.38]} s={[0.72, 1.9, 0.04]} c="#2f8a5f" />
    {[w / 4, w / 2 - 0.55].map((wx, i) => (<group key={i}>
      <B p={[wx, 1.65, 1.33]} s={[0.85, 1.05, 0.08]} c="#1d6a4a" />
      <B p={[wx, 1.65, 1.38]} s={[0.65, 0.85, 0.04]} c="#bfe0ea" />
      <B p={[wx, 1.65, 1.41]} s={[0.06, 0.85, 0.03]} c="#1d6a4a" />
    </group>))}
    {/* teras posts + step */}
    {[-w / 2 + 0.3, w / 2 - 0.3].map((px, i) => <Cyl key={i} p={[px, 1.25, 2.05]} r1={0.07} r2={0.09} h={2.5} c="#7a4a2a" />)}
    <B p={[0, 2.62, 1.75]} s={[w + 0.5, 0.1, 1.5]} c="#ffffff" tex="seng" tr={[5, 2]} r={[0.28, 0, 0]} />
    <B p={[-w / 4, 0.09, 1.75]} s={[1.3, 0.18, 0.8]} c="#c8b890" />
  </group>);

const Warung: React.FC<{f: number}> = ({f}) => (
  <group position={[3.4, 0, -3.4]} rotation={[0, -0.32, 0]}>
    <B p={[0, 1.3, 0]} s={[3.6, 2.6, 2.2]} c="#e8dcc2" tex="anyaman" tr={[4, 3]} />
    <B p={[0, 3.05, 0.62]} s={[4.3, 0.13, 1.9]} c="#ffffff" tex="genteng" tr={[6, 3]} r={[0.6, 0, 0]} />
    <B p={[0, 3.05, -0.62]} s={[4.3, 0.13, 1.9]} c="#e8ddd2" tex="genteng" tr={[6, 3]} r={[-0.6, 0, 0]} />
    <Sign p={[0, 2.6, 1.3]} s={[2.7, 0.72]} lines={['WARUNG', 'BU TINI']} bg="#fdf3da" fg="#8e2434" />
    {/* counter, jars, bench */}
    <B p={[0, 0.62, 1.45]} s={[3.2, 1.24, 0.55]} c="#c8a878" tex="wood" tr={[3, 1]} />
    <B p={[0, 1.28, 1.45]} s={[3.35, 0.09, 0.7]} c="#6b4226" />
    {[-1.25, -0.75, -0.25, 0.3, 0.85, 1.3].map((x, i) => (
      <Cyl key={i} p={[x, 1.52, 1.42]} r1={0.13} r2={0.15} h={0.38} c={['#e8a13c', '#c8432a', '#3f9a8c', '#f2b234', '#8a4a7a', '#d0532f'][i]} />))}
    <B p={[0.4, 0.45, 2.25]} s={[2.4, 0.1, 0.42]} c="#7a4a2a" />
    {[-0.6, 1.4].map((x, i) => <B key={i} p={[x, 0.22, 2.25]} s={[0.12, 0.45, 0.36]} c="#5a3a22" />)}
    <Sign p={[-1.95, 1.15, 1.5]} s={[0.95, 0.6]} lines={['KOPI', 'Rp5.000']} bg="#2d4036" fg="#f2e3c0" ry={0.25} />
    {/* rentengan saset bervolume: 2 baris tali, bergoyang */}
    {[2.42, 1.86].map((y, row) => (<group key={row}>
      <Cyl p={[0, y + 0.42, 1.3]} r1={0.012} r2={0.012} h={3.3} c="#4a3a2c" rot={[0, 0, Math.PI / 2]} />
      {[-1.45, -1.05, -0.65, -0.25, 0.15, 0.55, 0.95, 1.35].map((x, i) => (
        <Sachet key={i} p={[x, y, 1.3]} i={i + row * 3} sway={Math.sin(f / 30 * 2.2 + i * 1.3 + row * 2) * 0.07} />))}
    </group>))}
  </group>);

const Banana: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 1.5, 0]} r1={0.13} r2={0.2} h={3} c="#c4dcbc" tex="bamboo" tr={[1, 3]} />
    <Roots r={0.5} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <LeafFrond key={i} p={[0, 3.05 - (i % 2) * 0.18, 0]} a={i / 7 * Math.PI * 2} len={2.15} droop={0.34} kind="banana" />)}
    <Sph p={[0.35, 2.45, 0.2]} s={[0.22, 0.4, 0.22]} c="#e8c83c" />
  </group>);
const Coconut: React.FC<{p: V3; s?: number; lean?: number}> = ({p, s = 1, lean = 0.12}) => (
  <group position={p} scale={s} rotation={[0, 0, lean]}>
    <Cyl p={[0, 2.6, 0]} r1={0.11} r2={0.18} h={5.2} c="#cbb69a" tex="bark" tr={[2, 4]} />
    <Roots r={0.58} />
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <LeafFrond key={i} p={[0, 5.25 - (i % 2) * 0.22, 0]} a={i / 8 * Math.PI * 2} len={2.7} droop={0.46} kind="coconut" />)}
    {[[0.25, 4.95, 0.1], [-0.2, 4.9, 0.25], [0.05, 4.85, -0.25]].map((q, i) => <Sph key={i} p={q as V3} s={[0.19, 0.19, 0.19]} c="#6a8a3a" />)}
  </group>);
const Bamboo: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s}>
    {[-0.5, -0.25, 0, 0.28, 0.55, 0.8].map((x, i) => (
      <group key={i} position={[x, 0, (i % 3 - 1) * 0.3]} rotation={[0, 0, (i - 2.5) * 0.045]}>
        <Cyl p={[0, 2.4, 0]} r1={0.055} r2={0.075} h={4.8} c={i % 2 ? '#6a9a52' : '#8fc25a'} />
        {[1.2, 2.4, 3.6].map((y, j) => <Cyl key={j} p={[0, y, 0]} r1={0.085} r2={0.085} h={0.07} c="#5a8a3a" />)}
        <LeafCluster p={[0.45, 4.35, 0]} s={0.42} seed={i + 2} />
        <LeafCluster p={[-0.4, 3.8, 0.15]} s={0.36} seed={i + 5} />
      </group>))}
  </group>);

const Roots: React.FC<{r?: number}> = ({r = 0.62}) => (<>
  {[0, 1, 2, 3, 4, 5].map((i) => { const a = i / 6 * Math.PI * 2 + 0.4;
    return (<group key={i} position={[Math.cos(a) * r * 0.55, 0.05, Math.sin(a) * r * 0.55]} rotation={[0, -a, 0]}>
      <Cyl p={[r * 0.42, 0.02, 0]} r1={0.028} r2={0.085} h={r * 1.15} c="#c8b096" tex="bark" tr={[1, 1]} rot={[0, 0, Math.PI / 2 - 0.16]} />
      <Cyl p={[r * 0.95, -0.015, 0.09]} r1={0.014} r2={0.04} h={r * 0.7} c="#b89c7e" tex="bark" rot={[0.35, 0, Math.PI / 2 - 0.05]} />
      <Cyl p={[r * 0.95, -0.015, -0.09]} r1={0.014} r2={0.04} h={r * 0.7} c="#b89c7e" tex="bark" rot={[-0.35, 0, Math.PI / 2 - 0.05]} />
    </group>); })}
  <Cyl p={[0, 0.035, 0]} r1={r * 0.62} r2={r * 0.78} h={0.07} c="#a8895e" tex="dirt" tr={[2, 2]} seg={14} />
</>);

const Tree: React.FC<{p: V3; s?: number}> = ({p, s = 1}) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 1.15, 0]} r1={0.15} r2={0.27} h={2.3} c="#d8c2a4" tex="bark" tr={[2, 2]} />
    {[[0.55, 2.35, 0.15, -0.7], [-0.55, 2.45, -0.1, 0.75], [0.1, 2.6, 0.5, -0.25]].map(([x, y, z, rz], i) => (
      <Cyl key={i} p={[x as number, y as number, z as number]} r1={0.05} r2={0.1} h={1.25} c="#b89870" tex="wood" rot={[0.2, 0, rz as number]} />))}
    <Roots r={0.72} />
    <Sph p={[0, 3.3, -0.25]} s={[1.25, 0.95, 1.1]} c="#8fae84" tex="leaf" />
    <LeafCluster p={[0, 3.45, 0.25]} s={1.3} seed={3} />
    <LeafCluster p={[-1.1, 2.85, 0.4]} s={0.92} seed={7} />
    <LeafCluster p={[1.1, 2.95, -0.1]} s={0.98} seed={11} />
    <LeafCluster p={[0.25, 4.15, 0]} s={0.9} seed={5} />
  </group>);

/** fire pit + logs whose ends char; flames flicker from f (deterministic) */
const FireLogs: React.FC<{f: number}> = ({f}) => {
  const t = f / 30;
  const flames = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const a = i / 7 * Math.PI * 2, fl = 0.75 + 0.3 * Math.sin(t * 11 + i * 2.1) + 0.12 * Math.sin(t * 23 + i);
    return {x: Math.cos(a) * 0.22, z: Math.sin(a) * 0.22, h: 0.62 * fl, r: 0.16 * (2 - fl) * 0.8, c: ['#f2762a', '#f2992a', '#f2b234', '#e85a1e'][i % 4], lean: 0.16 * Math.sin(t * 7 + i)};
  });
  return (<group position={[-0.15, 0, 1.55]} scale={t >= 101.5 ? 1.85 : 1}>
    {/* stone ring */}
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i / 8 * Math.PI * 2;
      return <Sph key={i} p={[Math.cos(a) * 0.62, 0.11, Math.sin(a) * 0.62]} s={[0.2, 0.14, 0.17]} c="#d8d2c6" tex="stone" />; })}
    <Cyl p={[0, 0.05, 0]} r1={0.55} r2={0.62} h={0.1} c="#3a2c22" />
    {/* logs leaning in, charred black ends in the fire */}
    {[2.5, 3.5, 4.5, 5.6].map((a, i) => (
      <group key={i} position={[Math.cos(a) * 0.55, 0.32, Math.sin(a) * 0.55]} rotation={[Math.sin(a) * 0.62, 0, -Math.cos(a) * 0.62]}>
        <Cyl p={[0, 0.16, 0]} r1={0.05} r2={0.065} h={0.8} c="#d8b488" tex="wood" tr={[2, 2]} />
        <Cyl p={[0, -0.28, 0]} r1={0.1} r2={0.105} h={0.34} c="#1c1611" />
        <Cyl p={[0, 0.57, 0]} r1={0.05} r2={0.05} h={0.03} c="#e0bc82" />
      </group>))}
    {/* spare log pile */}
    {[0, 1, 2].map((i) => <Cyl key={'s' + i} p={[-1.15, 0.12 + (i === 2 ? 0.2 : 0), 0.55 + (i % 2) * 0.24]} r1={0.11} r2={0.11} h={1.7} c="#9a7448" rot={[Math.PI / 2, 0, 0.12]} />)}
    <Flame f={f} />
    {/* smoke puffs rising */}
    {[0, 1, 2, 3].map((i) => { const u = ((t * 0.35 + i * 0.25) % 1);
      return (<mesh key={'sm' + i} position={[0.3 * u + 0.08 * Math.sin(t * 2 + i), 1.15 + u * 1.9, -0.1 * u]} rotation={[0, i * 1.3, 0]}>
        <planeGeometry args={[0.34 + u * 0.55, 0.3 + u * 0.48]} />
        <primitive object={new THREE.MeshBasicMaterial({map: alphaTex('smoke', (g, rnd) => {
          for (let j = 0; j < 26; j++) { const gr = g.createRadialGradient(70 + rnd() * 116, 70 + rnd() * 116, 2, 128, 128, 60 + rnd() * 55);
            gr.addColorStop(0, 'rgba(225,220,212,.20)'); gr.addColorStop(1, 'rgba(225,220,212,0)');
            g.fillStyle = gr; g.fillRect(0, 0, 256, 256); } }),
          transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.75 * (1 - u * 0.6)})} attach="material" /></mesh>); })}
    <pointLight position={[0, 0.7, 0]} intensity={7 + 2.5 * Math.sin(t * 12)} distance={4.5} decay={1.8} color="#ff9a3c" />
  </group>);
};


const DenseProps: React.FC<{f: number}> = ({f}) => (<>
  {/* extra layered houses + vegetation filling skyline */}
  <House x={-6.4} z={-8.6} w={4.6} wall="#f2e8d2" roof="#a84a28" ry={0.2} />
  <House x={5.8} z={-9.4} w={4.2} wall="#e8dcc4" roof="#b9552f" ry={-0.16} />
  <House x={0.6} z={-11.5} w={5.0} wall="#f6ead2" roof="#a84a28" ry={0.05} />
  <Banana p={[-4.3, 0, -3.6]} s={1.15} /><Banana p={[4.7, 0, -3.9]} s={1.05} /><Banana p={[-7.6, 0, -1.2]} s={0.95} /><Banana p={[7.9, 0, -0.6]} s={0.9} />
  <Coconut p={[-3.4, 0, -6.4]} s={0.95} /><Coconut p={[3.9, 0, -6.9]} s={1.05} lean={-0.08} />
  <Bamboo p={[-6.9, 0, -5.4]} s={1.05} /><Bamboo p={[7.1, 0, -5.9]} />
  <Tree p={[-5.9, 0, -7.8]} s={1.1} /><Tree p={[6.6, 0, -8.2]} s={1.15} /><Tree p={[0.2, 0, -6.2]} s={0.9} />
  {/* warung goods: crates, galon, sacks, hanging bananas */}
  {[[-1.9, 0.28, 2.15], [-1.25, 0.28, 2.2], [-1.6, 0.82, 2.18]].map(([x, y, z], i) => (
    <B key={'cr' + i} p={[3.4 + x * 0.94 - z * 0.31, y, -3.4 + x * 0.31 + z * 0.94]} s={[0.58, 0.5, 0.5]} c="#c8a878" tex="wood" tr={[1, 1]} r={[0, -0.32, 0]} />))}
  {[[5.35, -1.55], [5.75, -1.3]].map(([x, z], i) => <Cyl key={'g' + i} p={[x, 0.42, z]} r1={0.21} r2={0.25} h={0.84} c="#7ab5d6" />)}
  {[[1.75, -1.5], [2.15, -1.25]].map(([x, z], i) => <Sph key={'sk' + i} p={[x, 0.34, z]} s={[0.34, 0.42, 0.3]} c="#e8dcc2" tex="karung" />)}
  {/* bedug + meja kayu side yard */}
  <group position={[-4.55, 0, 1.9]} rotation={[0, 0.5, 0]}>
    <B p={[0, 0.32, 0]} s={[1.15, 0.14, 0.62]} c="#c8a878" tex="wood" tr={[2, 1]} />
    {[-0.48, 0.48].map((x, i) => <B key={i} p={[x, 0.16, 0]} s={[0.12, 0.32, 0.55]} c="#8a5f36" tex="wood" />)}
    <Cyl p={[0, 0.72, 0]} r1={0.34} r2={0.34} h={0.95} c="#a8432a" rot={[0, 0, Math.PI / 2]} />
    {[-0.49, 0.49].map((x, i) => <Cyl key={'d' + i} p={[x, 0.72, 0]} r1={0.3} r2={0.3} h={0.04} c="#f2e3c0" rot={[0, 0, Math.PI / 2]} />)}
  </group>
  {/* foreground props: ember, sandal, kapak, kayu bakar stack, pot bunga, kerikil */}
  <Cyl p={[2.15, 0.26, 3.15]} r1={0.3} r2={0.24} h={0.52} c="#3f7fa0" />
  <Cyl p={[2.15, 0.53, 3.15]} r1={0.28} r2={0.28} h={0.03} c="#bfe0ea" />
  {[[-2.15, 3.5, 0.4], [-1.78, 3.68, -0.3]].map(([x, z, r], i) => (
    <B key={'sd' + i} p={[x, 0.035, z]} s={[0.34, 0.05, 0.15]} c={i ? '#c8432a' : '#2f8a8c'} r={[0, r, 0]} />))}
  <group position={[-2.75, 0, 2.35]} rotation={[0, 0.7, 0]}>
    <Cyl p={[0, 0.3, 0]} r1={0.035} r2={0.045} h={0.85} c="#c8a878" tex="wood" rot={[0, 0, 0.5]} />
    <B p={[0.24, 0.62, 0]} s={[0.34, 0.2, 0.06]} c="#8a8f98" r={[0, 0, 0.5]} />
  </group>
  {[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={'kb' + i} p={[-3.55 + (i % 3) * 0.26, 0.13 + Math.floor(i / 3) * 0.24, 3.25]} r1={0.115} r2={0.115} h={1.35} c="#d8b488" tex="wood" tr={[2, 1]} rot={[Math.PI / 2, 0, 0.06]} />)}
  {[[3.35, 3.6, '#e85a7a'], [-3.9, 3.9, '#f2b234'], [4.15, 2.35, '#c85a9a']].map(([x, z, c], i) => (
    <group key={'pot' + i} position={[x as number, 0, z as number]}>
      <Cyl p={[0, 0.24, 0]} r1={0.3} r2={0.22} h={0.48} c="#b9552f" tex="genteng" tr={[2, 1]} />
      <GrassTuft p={[0, 0.42, 0]} s={0.9} ry={i * 2.1} />
      <Sph p={[0.14, 0.82, 0.05]} s={[0.11, 0.1, 0.11]} c={c as string} />
      <Sph p={[-0.16, 0.76, -0.04]} s={[0.1, 0.09, 0.1]} c="#f2e3c0" />
    </group>))}
  {Array.from({length: 26}, (_, i) => { const a = i * 2.399, r = 1.7 + (i % 7) * 0.55;
    return <Sph key={'rk' + i} p={[Math.cos(a) * r, 0.045, 1.6 + Math.sin(a) * r * 0.62]} s={[0.09 + (i % 3) * 0.035, 0.055, 0.08]} c={i % 2 ? '#a89f92' : '#c0b6a6'} />; })}
  {/* second laundry + bendera */}
  <Cyl p={[4.95, 1.15, 0.55]} r1={0.04} r2={0.05} h={2.3} c="#7a4a2a" tex="wood" />
  <B p={[4.72, 2.02, 0.55]} s={[0.46, 0.3, 0.03]} c="#c8432a" r={[0, 0, Math.sin(f / 30 * 3) * 0.08]} />
  <B p={[4.72, 1.72, 0.55]} s={[0.46, 0.3, 0.03]} c="#fdf3da" r={[0, 0, Math.sin(f / 30 * 3 + 1) * 0.08]} />
</>);


const SceneProps: React.FC<{f: number}> = ({f}) => { const t = f / 30; return (<>
  {t >= 20.57 && t < 101.5 && (<>
    {[-3.3, -2.7, -2.1].map((x, i) => <Cyl key={'pf' + i} p={[x, 0.75, -0.9]} r1={0.09} r2={0.1} h={1.5} c="#3a2c22" />)}
    <Cyl p={[-2.7, 1.05, -0.9]} r1={0.045} r2={0.045} h={1.7} c="#4a3828" rot={[0, 0, Math.PI / 2]} />
    {[2.1, 2.7, 3.3].map((x, i) => <Cyl key={'kf' + i} p={[x, t >= 60 && i === 1 ? 0.42 : 0.75, -0.9]} r1={0.09} r2={0.1} h={1.5} c="#d8b488" tex="wood" tr={[1, 2]} rot={[0, 0, t >= 60 && i === 1 ? 0.85 : 0]} />)}
    <Cyl p={[2.7, t >= 60 ? 0.72 : 1.05, -0.9]} r1={0.045} r2={0.045} h={1.7} c="#c8a878" tex="wood" rot={[0, 0, Math.PI / 2 + (t >= 60 ? 0.5 : 0)]} />
  </>)}
  {t >= 50 && t < 56.02 && Array.from({length: 70}, (_, i) => {
    const x = -6 + (i * 1.73) % 12, y = 4.6 - ((t * 2.6 + i * 0.37) % 4.6), z = -2.5 + (i * 0.61) % 5;
    return <Cyl key={'rn' + i} p={[x, y, z]} r1={0.008} r2={0.008} h={0.42} c="#bfe0ea" rot={[0, 0, 0.18]} />; })}
  {t >= 69.44 && t < 101.5 && (<group position={[0, 0, 2.6]}>
    <B p={[0, 0.55, 0]} s={[3.4, 1.1, 0.18]} c="#8a6238" tex="dirt" tr={[3, 1]} />
    <Cyl p={[-0.85, 0.95, 0.12]} r1={0.16} r2={0.17} h={1.5} c="#d8b488" tex="wood" tr={[1, 2]} />
    <Cyl p={[0.85, 0.95, 0.12]} r1={0.16} r2={0.17} h={1.5} c="#d8b488" tex="wood" tr={[1, 2]} />
    <Cyl p={[0.85, 0.42, 0.13]} r1={0.17} r2={0.17} h={0.62} c="#1c1611" />
    {[0, 1, 2, 3, 4].map((i) => <Sph key={'tm' + i} p={[-1.05 + (i % 3) * 0.22, 0.3 + Math.floor(i / 3) * 0.3, 0.24]} s={[0.09, 0.07, 0.06]} c="#f2e3c0" />)}
    <Sign p={[-0.85, 1.95, 0.15]} s={[1.25, 0.42]} lines={['KAYU MENTAH']} bg="#fdf3da" fg="#8e2434" />
    <Sign p={[0.85, 1.95, 0.15]} s={[1.25, 0.42]} lines={['UJUNG ARANG']} bg="#2d4036" fg="#f2e3c0" />
  </group>)}
</>); };

export const SetBefore: React.FC<P> = ({f}) => {
  const grass = useMemo(() => { const a: [number, number, number][] = []; let s = 7;
    const rnd = () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
    for (let i = 0; i < 72; i++) { const x = (rnd() - 0.5) * 15, z = -1.6 + rnd() * 7.6; if (Math.abs(x) < 2.6 && z > -0.6 && z < 3.4) continue; a.push([x, z, 0.55 + rnd() * 0.75]); } return a; }, []);
  return (<>
    {/* ground: dirt yard + grass + stone path */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -6]} receiveShadow><planeGeometry args={[46, 34]} /><primitive object={texMat('grass', 14, 10)} attach="material" /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, 0.06]} position={[-0.3, 0.0, 1.2]} receiveShadow><planeGeometry args={[11, 7.5]} /><primitive object={texMat('dirt', 4, 3)} attach="material" /></mesh>
    <mesh rotation={[-Math.PI / 2, 0, -0.04]} position={[0.4, 0.012, 3.4]} receiveShadow><planeGeometry args={[3.2, 4.6]} /><primitive object={texMat('dirt', 2, 3, '#e8d8c0')} attach="material" /></mesh>
    {[0, 1, 2, 3, 4, 5].map((i) => <Cyl key={i} p={[0.15 + (i % 2) * 0.55 - 0.25, 0.035, 4.6 - i * 0.72]} r1={0.34} r2={0.38} h={0.07} c="#e0d8ca" tex="stone" seg={9} />)}
    <mesh position={[0, 9, -34]}><planeGeometry args={[90, 26]} />
      <primitive object={new THREE.MeshBasicMaterial({map: alphaTex('skygrad', (g) => {
        const gr = g.createLinearGradient(0, 0, 0, 256);
        gr.addColorStop(0, '#5f9fd8'); gr.addColorStop(0.45, '#93c4e8'); gr.addColorStop(0.78, '#cfe6f2'); gr.addColorStop(1, '#f2e8ce');
        g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
        g.fillStyle = 'rgba(255,255,255,.85)';
        [[40, 52, 34], [86, 44, 26], [170, 66, 40], [216, 56, 28], [120, 92, 30]].forEach(([x, y, r]) => {
          g.beginPath(); g.ellipse(x, y, r, r * 0.42, 0, 0, 7); g.fill();
          g.beginPath(); g.ellipse(x + r * 0.5, y + 5, r * 0.7, r * 0.34, 0, 0, 7); g.fill(); }); })} )} attach="material" /></mesh>
    {/* volcano + tea terraces backdrop */}
    <Cone p={[-7.5, 3.4, -26]} r={11} h={7.2} c="#7d94a0" />
    <Cone p={[-7.5, 6.55, -26]} r={2.6} h={1.15} c="#eef2f2" />
    <Cone p={[10, 2.5, -28]} r={9} h={5.2} c="#6a8a7a" />
    {[0, 1, 2, 3].map((i) => <B key={i} p={[6.5 + i * 0.7, 0.35 + i * 0.62, -11.5 - i * 1.5]} s={[13 - i * 1.6, 0.7, 1.7]} c="#9dbb8e" tex="leaf" tr={[10, 1]} />)}
    {[0, 1, 2].map((i) => <B key={'t' + i} p={[-8.5 - i * 0.5, 0.3 + i * 0.55, -10.5 - i * 1.4]} s={[9 - i * 1.4, 0.6, 1.6]} c="#a9c69a" tex="leaf" tr={[8, 1]} />)}
    {/* houses + warung */}
    <House x={-3.6} z={-4.6} w={4.4} wall="#f6ead2" roof="#b9552f" ry={0.14} />
    <House x={-8.2} z={-6.5} w={3.8} wall="#cfe4d8" roof="#a84a28" ry={0.3} />
    <House x={8.6} z={-7.2} w={4.0} wall="#f2dcc8" roof="#b9552f" ry={-0.28} />
    <Warung f={f} />
    {/* bamboo fence along the yard */}
    {[-4.6, -3.9, -3.2, -2.5, 2.2, 2.9, 3.6, 4.3].map((x, i) => (
      <Cyl key={i} p={[x, 0.55, -1.9]} r1={0.05} r2={0.06} h={1.1} c="#ffffff" tex="bamboo" tr={[1, 1]} />))}
    <Cyl p={[-3.55, 0.82, -1.9]} r1={0.035} r2={0.035} h={2.9} c="#8aa848" rot={[0, 0, Math.PI / 2]} />
    <Cyl p={[3.25, 0.82, -1.9]} r1={0.035} r2={0.035} h={2.9} c="#8aa848" rot={[0, 0, Math.PI / 2]} />
    {/* vegetation layers */}
    <Banana p={[-5.6, 0, -2.2]} s={1.05} /><Banana p={[5.9, 0, -1.4]} s={0.9} /><Banana p={[-2.2, 0, -7.6]} s={1.2} />
    <Coconut p={[-6.8, 0, -4.4]} /><Coconut p={[7.4, 0, -4.9]} s={1.1} lean={-0.1} /><Coconut p={[1.8, 0, -9.2]} s={1.25} lean={0.07} />
    <Bamboo p={[-5.1, 0, -6.2]} /><Bamboo p={[6.3, 0, -6.8]} s={1.1} />
    <Tree p={[-1.6, 0, -8.6]} s={1.25} /><Tree p={[4.9, 0, -8.9]} /><Tree p={[-9.6, 0, -3.4]} s={0.95} />
    {/* foreground grass tufts, stones, flowers */}
    {grass.map(([x, z, s], i) => <GrassTuft key={i} p={[x, 0, z]} s={s * 0.85} ry={i * 1.7} />)}
    {[[-2.6, 3.1], [2.9, 2.6], [-3.4, 1.2], [3.8, 0.6], [1.9, 4.3]].map(([x, z], i) => (
      <Sph key={i} p={[x, 0.1, z]} s={[0.3, 0.17, 0.24]} c={i % 2 ? '#a89f92' : '#bcb4a6'} />))}
    {[[-2.9, 2.2, '#e85a7a'], [3.3, 1.7, '#f2b234'], [-4.1, 0.4, '#e87a2a'], [4.5, 2.9, '#c85a9a']].map(([x, z, c], i) => (
      <group key={i} position={[x as number, 0, z as number]}>
        <Cyl p={[0, 0.22, 0]} r1={0.02} r2={0.025} h={0.44} c="#4a8a3c" />
        <Sph p={[0, 0.5, 0]} s={[0.13, 0.11, 0.13]} c={c as string} />
      </group>))}
    {/* laundry line + parked motorbike + chicken */}
    <Cyl p={[-4.9, 1.05, 0.9]} r1={0.04} r2={0.05} h={2.1} c="#7a4a2a" />
    <Cyl p={[-2.7, 1.05, 0.7]} r1={0.04} r2={0.05} h={2.1} c="#7a4a2a" />
    <Cyl p={[-3.8, 2.02, 0.8]} r1={0.012} r2={0.012} h={2.25} c="#4a3a2c" rot={[0, 0.09, Math.PI / 2]} />
    {[['#e85a7a', -4.45], ['#f2e3c0', -3.95], ['#3f9a8c', -3.45], ['#f2b234', -3.0]].map(([c, x], i) => (
      <B key={i} p={[x as number, 1.62, 0.8]} s={[0.42, 0.72, 0.03]} c={c as string} r={[0, 0, Math.sin(f / 30 * 2 + i) * 0.05]} />))}
    <group position={[4.6, 0, 1.15]} rotation={[0, -0.7, 0]}>
      <Cyl p={[-0.42, 0.3, 0]} r1={0.3} r2={0.3} h={0.09} c="#2a2a30" rot={[Math.PI / 2, 0, 0]} />
      <Cyl p={[0.45, 0.3, 0]} r1={0.3} r2={0.3} h={0.09} c="#2a2a30" rot={[Math.PI / 2, 0, 0]} />
      <B p={[0, 0.62, 0]} s={[0.95, 0.34, 0.3]} c="#c8432a" r={[0, 0, 0.1]} />
      <B p={[-0.18, 0.88, 0]} s={[0.62, 0.12, 0.3]} c="#2a2a30" />
      <Cyl p={[0.55, 0.85, 0]} r1={0.035} r2={0.035} h={0.62} c="#8a8f98" rot={[0, 0, -0.5]} />
      <B p={[0.68, 1.12, 0]} s={[0.1, 0.07, 0.52]} c="#2a2a30" />
    </group>
    <group position={[2.35 + Math.sin(f / 30 * 0.7) * 0.35, 0, 2.5]} rotation={[0, Math.sin(f / 30 * 0.7) > 0 ? 1.2 : -1.9, 0]}>
      <Sph p={[0, 0.3, 0]} s={[0.24, 0.2, 0.18]} c="#e8873a" />
      <Sph p={[0.22, 0.48, 0]} s={[0.12, 0.12, 0.11]} c="#f2992a" />
      <Cone p={[0.36, 0.46, 0]} r={0.05} h={0.14} c="#f2b234" rot={[0, 0, -Math.PI / 2]} />
      <Sph p={[0.2, 0.62, 0]} s={[0.07, 0.09, 0.05]} c="#c8432a" />
      <Cone p={[-0.26, 0.45, 0]} r={0.11} h={0.34} c="#c86a2a" rot={[0, 0, 0.8]} />
    </group>
    <SceneProps f={f} />
    <DenseProps f={f} />
    <FallingLeaves f={f} />
    <FireLogs f={f} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
