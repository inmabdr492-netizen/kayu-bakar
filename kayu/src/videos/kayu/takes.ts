// CAMERA - one continuous take (03_CAMERA_GRAMMAR): travel subject to subject on the word, push-in default,
// pull-back reveal, never still. No hard cuts inside the scene.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
export const PROPS: Props = {
  fire: [[-0.15, 0.45, 1.55], [0.85, 0.75, 0.85]],
  warung: [[3.4, 1.7, -3.4], [2.0, 1.9, 1.4]],
};
export const TAKES: Take[] = [
  {name: 'adegan1', why: 'hook MS Sugeng+api, arc ke Juragan yang datang, push-in ejekan, travel ke jawaban Sugeng, pull-back+push punchline Juragan', keys: [
    K(0, ['sugeng', 'prop:fire'], 'MS', -14, 7, 38, {push: 1.07}),
    K(2.0, 'karto', 'MS', 16, 5, 38, {move: 'arc', lead: 0.35, dur: 0.95, push: 1.05}),
    K(4.1, 'karto', 'MCU', 10, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.06}),
    K(5.0, ['karto', 'sugeng'], 'MS', 4, 6, 38, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.85, push: 1.04}),
    K(8.59, 'sugeng', 'MCU', -12, 4, 36, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    K(10.9, ['sugeng', 'prop:fire'], 'MS', -18, 9, 38, {move: 'pullpush', bump: 0.14, lead: 0.15, dur: 0.8, push: 1.04}),
    K(13.42, 'karto', 'MCU', 12, 4, 36, {move: 'whip', lead: 0.12, dur: 0.38, push: 1.05}),
    K(17.0, ['karto', 'sugeng'], 'MS', 2, 6, 38, {move: 'pullpush', bump: 0.18, lead: 0.15, dur: 0.9, push: 1.05}),
    K(20.57, ['sugeng', 'karto'], 'MS', -6, 7, 38, {move: 'arc', lead: 0.3, dur: 0.95, push: 1.04}),
    K(28.0, 'sugeng', 'MCU', -12, 5, 36, {move: 'dolly', lead: 0.25, dur: 0.85, push: 1.05}),
    K(36.6, 'karto', 'MCU', 12, 4, 36, {move: 'whip', lead: 0.12, dur: 0.38, push: 1.06}),
    K(45.99, 'sugeng', 'MS', -10, 6, 38, {move: 'arc', lead: 0.3, dur: 0.95, push: 1.04}),
    K(56.02, 'karto', 'MCU', 10, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.07}),
    K(60.0, ['karto', 'sugeng'], 'MS', 2, 7, 38, {move: 'pullpush', bump: 0.2, lead: 0.15, dur: 0.9, push: 1.04}),
    K(65.73, 'sugeng', 'MCU', -12, 4, 36, {move: 'arc', lead: 0.25, dur: 0.85, push: 1.06}),
    K(69.44, ['sugeng', 'karto'], 'MS', -4, 8, 38, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.9, push: 1.04}),
    K(81.31, 'sugeng', 'MCU', -10, 4, 36, {move: 'dolly', lead: 0.25, dur: 0.85, push: 1.06}),
    K(92.0, ['sugeng', 'prop:fire'], 'MS', -16, 8, 38, {move: 'arc', lead: 0.3, dur: 0.95, push: 1.04}),
    K(101.5, ['karto', 'prop:fire'], 'MS', 10, 7, 38, {move: 'whip', lead: 0.12, dur: 0.38, push: 1.05}),
    K(108.65, 'karto', 'MCU', 12, 4, 36, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.07}),
    K(114.84, 'butini', 'MCU', -8, 4, 36, {move: 'whip', lead: 0.12, dur: 0.38, push: 1.06}),
    K(121.27, 'karto', 'MCU', 8, 3, 35, {move: 'whip', lead: 0.1, dur: 0.35, push: 1.09}),
  ]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [{t: 13.42, s: 1}, {t: 36.6, s: 1}, {t: 101.5, s: 1}, {t: 114.84, s: -1}, {t: 121.27, s: 1}];
export const FLASHES: Flash[] = [];
