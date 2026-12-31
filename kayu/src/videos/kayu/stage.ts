// STAGING - Adegan 1: Sugeng membakar ujung kayu; Juragan Karto lewat, berhenti berkacak pinggang, mengejek.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, pathAt} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: never[]; extra: string[]; cars: never[]; meters: never[]; things: Record<string, never>; clock: number; nStoryCars: number};
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export function stage(f: number): Stage {
  const t = f / 30, P: PersonP[] = [];
  // Sugeng beside the fire pit, tending the logs, then answering calmly
  const sugAct = t < 8.59 ? seq(f, [[0, 'talk', 'neutral'], [120, 'point', 'smirk']])
    : t < 13.42 ? seq(f - 258, [[0, 'talk', 'happy'], [70, 'present', 'smirk']])
    : seq(f - 403, [[0, 'idle', 'smirk'], [90, 'cross', 'smug']]);
  P.push({who: 'sugeng', p: [-1.25, 0, 0.55], ...sugAct, talk: (t >= 8.59 && t < 13.07) || (t >= 65.73 && t < 69.09) || (t >= 81.31 && t < 101.15), gaze: t < 8.59 ? [-0.15, 0.4, 1.55] as V3 : [0.85, 1.3, 0.6] as V3, seed: 3});
  // Juragan Karto walks in from the right, stops hands-on-hips (proud), points/laughs, then mocks again
  const [kx, kz] = pathAt([[0, 4.6, 2.2], [55, 2.6, 1.5], [95, 0.85, 0.6], [3716, 0.85, 0.6]], f);
  const karAct = t < 3.2 ? {act: 'walk' as const, expr: 'angry' as const}
    : t < 8.59 ? seq(f - 96, [[0, 'proud', 'angry'], [55, 'point', 'rage'], [110, 'bounce', 'grin']])
    : t < 13.42 ? seq(f - 258, [[0, 'cross', 'smug'], [80, 'idle', 'smirk']])
    : seq(f - 403, [[0, 'bounce', 'grin'], [45, 'talk', 'smug'], [150, 'proud', 'proud']]);
  P.push({who: 'karto', p: [kx, 0, kz], ...karAct, talk: t < 8.24 || (t >= 13.42 && t < 20.22) || (t >= 36.6 && t < 45.64) || (t >= 56.02 && t < 65.38) || (t >= 108.65 && t < 114.49) || t >= 121.27, dir: -1, gaze: [-1.25, 1.25, 0.55] as V3, seed: 7});
  // Bu Tini at her warung counter, warga watching
  P.push({who: 'butini', p: [2.55, 0, -0.75], act: t >= 114.84 && t < 120.92 ? 'point' : t > 13.42 ? 'bounce' : 'idle', expr: t >= 114.84 && t < 120.92 ? 'shock' : t > 13.42 ? 'grin' : 'happy', gaze: [-0.5, 1, 0.8] as V3, seed: 11, bg: true});
  P.push({who: 'kid', p: [-3.1, 0, -0.7], act: t > 5 ? 'bounce' : 'idle', expr: 'grin', gaze: [0, 1, 0.8] as V3, seed: 5, bg: true});
  P.push({who: 'grandma', p: [-3.75, 0, -1.25], act: 'idle', expr: 'smirk', gaze: [0, 1, 0.8] as V3, seed: 9, bg: true});
  P.push({who: 'gramin1', p: [2.55, 0, -2.1], act: 'idle', expr: 'happy', gaze: [-0.5, 1, 0.8] as V3, seed: 13, bg: true});
  // layered warga: sides + depth, varied costumes, some walking through
  const warga: [string, number, number, string, string][] = [
    ['gramin2', -2.45, -1.55, 'idle', 'happy'], ['gramin3', -4.35, -0.35, 'bounce', 'grin'],
    ['gramin4', 4.15, -0.55, 'idle', 'smirk'], ['gramin5', 1.95, -2.65, 'idle', 'happy'],
    ['gramin6', -1.85, -2.75, 'cross', 'smirk'], ['youngwoman', -4.9, -1.9, 'idle', 'happy'],
    ['youngman', 5.0, -2.2, 'idle', 'grin'], ['woman', 3.35, 0.15, 'idle', 'happy']];
  warga.forEach(([who, x, z, act, expr], i) => P.push({who: who as never, p: [x, 0, z], act: (t > 5 && i % 3 === 0 ? 'bounce' : act) as never, expr: expr as never, gaze: [-0.2, 1, 0.8] as V3, seed: 17 + i * 3, bg: true}));
  const [wx, wz] = pathAt([[0, -6.5, -3.1], [3716, 6.5, -3.1]], f);
  P.push({who: 'gramin1', p: [wx, 0, wz], act: 'walk', expr: 'neutral', dir: 1, seed: 29, bg: true});
  autoGaze(P, []);
  return {people: P, carts: [], extra: [], cars: [], meters: [], things: {}, clock: 9.2, nStoryCars: 0};
}
