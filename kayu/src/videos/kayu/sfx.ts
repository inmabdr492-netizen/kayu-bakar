// SFX sparse, visible events only, 0.20-0.30 (09_VOICEOVER_CAPTIONS_SFX).
import {type Sfx, cue, cameraSfx, WHOOSH_LEAD} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  ...cameraSfx(),
  cue(0.15, 'pop_soft', 'api kecil menyala di depan Sugeng', 0.2),
  cue(3.2, 'thud', 'Juragan Karto berhenti berkacak pinggang', 0.22),
  cue(5.0 - WHOOSH_LEAD, 'swish', 'kamera pull-back ke dua tokoh saat ejekan sate kambing', 0.22),
  cue(8.59 - WHOOSH_LEAD, 'swish', 'kamera arc ke Sugeng yang menjawab', 0.22),
  cue(13.42 - WHOOSH_LEAD, 'whoosh_soft', 'whip ke Juragan Karto: Halah!', 0.25),
  cue(19.9, 'boing', 'punchline: makin cepat hancur lah', 0.25),
];
