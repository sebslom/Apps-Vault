// ============================================================================
// FRETSTORM HERO · TRACK 6: PRISM HORIZON (FUZZ PSYCH-ROCK)
// Umieść ten plik w podfolderze ./music/track6.js
// Klimat: Tame Impala (Lonerism / Elephant) — tłusty vintage fuzz,
// sprężysty bas, mocny rockowy beat 124 BPM i wirująca psychodeliczna solówka.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  const FUZZ_PSYCH_PRESET = {
    presetName: 'Lonerism Vintage Fuzz 124',
    leadWave: 'sawtooth',
    leadDrive: 52,
    leadCutoff: 2350,
    rhythmDrive: 38,
    rhythmCutoff: 1750,
    bassWave: 'triangle',
    padLevel: 0.22
  };

  const DRUMS_STOMP = {
    kick:  'X..x....X..x....',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X...............'
  };

  const DRUMS_BOUNCE = {
    kick:  'X.....x.X..x..x.',
    snare: '....X.......X..x',
    hat:   'x.x.X.x.x.x.X.x.',
    crash: '................'
  };

  const DRUMS_SWIRL = {
    kick:  'X.x...x.X.x...x.',
    snare: '....X.......X...',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: 'X.......x.......'
  };

  const DRUMS_FILL = {
    kick:  'X...X...X...x.x.',
    snare: '....X...x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // Tonacja E-dorycka / G-dur (E4=64, F#4=66, G4=67, A4=69, B4=71, C#5=73, D5=74, E5=76)
  const INTRO_BARS = [
    {
      drums: DRUMS_STOMP,
      chords: [[0, 40, 8], [8, 43, 8]], // E5 -> G5
      bass: [[0,28,3],[3,28,1],[4,31,3],[8,31,3],[11,31,1],[12,33,4]],
      lead: [
        [0, 64, 3, [0]],
        [4, 67, 2, [1]],
        [6, 69, 2, [2]],
        [8, 71, 4, [3]],
        [12, 69, 4, [2]]
      ]
    },
    {
      drums: DRUMS_BOUNCE,
      chords: [[0, 45, 8], [8, 38, 8]], // A5 -> D5
      bass: [[0,33,3],[3,33,1],[4,36,4],[8,26,3],[11,26,1],[12,31,4]],
      lead: [
        [0, 69, 3, [2]],
        [4, 73, 3, [3]],
        [8, 74, 4, [4]],
        [12, 71, 4, [3]]
      ]
    },
    {
      drums: DRUMS_BOUNCE,
      chords: [[0, 40, 8], [8, 43, 8]],
      bass: [[0,28,3],[3,28,1],[4,31,3],[8,31,3],[11,31,1],[12,33,4]],
      lead: [
        [0, 64, 2, [0]],
        [2, 67, 2, [1]],
        [4, 71, 2, [3]],
        [6, 74, 2, [4]],
        [8, 76, 4, [4]],
        [12, 74, 4, [3]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 8], [8, 47, 8]], // A5 -> B5
      bass: [[0,33,4],[4,36,4],[8,35,4],[12,35,4]],
      lead: [
        [0, 73, 4, [3]],
        [4, 71, 4, [2]],
        [8, 74, 4, [4]],
        [12, 76, 4, [2, 4]]
      ]
    }
  ];

  const VERSE_BARS = [
    {
      drums: DRUMS_BOUNCE,
      chords: [[0, 40, 6], [8, 40, 6]],
      bass: [[0,28,2],[3,31,2],[6,33,2],[8,35,3],[12,33,2],[14,31,2]],
      lead: [
        [0, 64, 2, [0]],
        [3, 67, 2, [1]],
        [6, 69, 2, [2]],
        [8, 71, 4, [3]],
        [12, 69, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_BOUNCE,
      chords: [[0, 45, 6], [8, 43, 6]],
      bass: [[0,33,2],[3,36,2],[6,38,2],[8,31,3],[12,33,2],[14,31,2]],
      lead: [
        [0, 69, 2, [2]],
        [2, 71, 2, [3]],
        [4, 73, 2, [4]],
        [6, 71, 2, [3]],
        [8, 67, 4, [1]],
        [12, 66, 4, [0]]
      ]
    },
    {
      drums: DRUMS_BOUNCE,
      chords: [[0, 40, 6], [8, 45, 6]],
      bass: [[0,28,2],[3,31,2],[6,33,2],[8,33,3],[12,35,2],[14,38,2]],
      lead: [
        [0, 64, 2, [0], true],
        [3, 69, 2, [2], true],
        [6, 71, 2, [3], true],
        [8, 74, 4, [4], true],
        [12, 73, 4, [3], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 38, 8], [8, 47, 8]],
      bass: [[0,26,4],[4,31,4],[8,35,4],[12,35,4]],
      lead: [
        [0, 74, 3, [4], true],
        [4, 71, 3, [2], true],
        [8, 73, 4, [3], true],
        [12, 76, 4, [3, 4], true]
      ]
    }
  ];

  const CHORUS_BARS = [
    {
      drums: DRUMS_SWIRL,
      chords: [[0, 43, 8], [8, 38, 8]], // G -> D
      bass: [[0,31,2],[2,31,2],[4,35,2],[6,38,2],[8,26,2],[10,26,2],[12,31,2],[14,33,2]],
      lead: [
        [0, 76, 4, [0, 4]],
        [4, 74, 2, [3]],
        [6, 71, 2, [2]],
        [8, 74, 4, [1, 3]],
        [12, 71, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_SWIRL,
      chords: [[0, 45, 8], [8, 40, 8]], // A -> Em
      bass: [[0,33,2],[2,33,2],[4,37,2],[6,40,2],[8,28,2],[10,28,2],[12,31,2],[14,35,2]],
      lead: [
        [0, 73, 4, [3]],
        [4, 71, 2, [2]],
        [6, 69, 2, [1]],
        [8, 71, 6, [0, 2]]
      ]
    },
    {
      drums: DRUMS_SWIRL,
      chords: [[0, 43, 8], [8, 45, 8]], // G -> A
      bass: [[0,31,2],[2,31,2],[4,35,2],[6,38,2],[8,33,2],[10,33,2],[12,37,2],[14,40,2]],
      lead: [
        [0, 71, 2, [2]],
        [2, 74, 2, [3]],
        [4, 76, 2, [4]],
        [6, 74, 2, [3]],
        [8, 73, 4, [2]],
        [12, 76, 4, [4]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 47, 8], [8, 40, 8]], // B -> Em
      bass: [[0,35,2],[2,35,2],[4,38,4],[8,28,8]],
      lead: [
        [0, 71, 2, [1]],
        [2, 74, 2, [2]],
        [4, 76, 2, [3]],
        [6, 79, 2, [4]],
        [8, 76, 8, [0, 4]]
      ]
    }
  ];

  const OUTRO_BARS = [
    {
      drums: DRUMS_STOMP,
      chords: [[0, 43, 8], [8, 45, 8]],
      bass: [[0,31,8],[8,33,8]],
      lead: [
        [0, 74, 4, [3]],
        [4, 73, 4, [2]],
        [8, 71, 8, [1]]
      ]
    },
    {
      drums: { kick: 'X...............', snare: '................', hat: '................', crash: 'X...............' },
      chords: [[0, 40, 14]],
      bass: [[0, 28, 14]],
      lead: [
        [0, 64, 12, [0, 4]]
      ]
    }
  ];

  const BARS = [
    ...INTRO_BARS,
    ...VERSE_BARS,
    ...CHORUS_BARS,
    ...VERSE_BARS,
    ...CHORUS_BARS,
    ...OUTRO_BARS
  ];

  const BPM = 124;
  const LEAD_IN = 2.0;

  function bakeChart(diff) {
    const stepSec = (60 / BPM) / 4;
    const maxLane = diff === 'easy' ? 3 : diff === 'medium' ? 4 : 5;
    const out = [];
    let id = 1;
    BARS.forEach((bar, barIdx) => {
      const barStart = LEAD_IN + barIdx * 16 * stepSec;
      (bar.lead || []).forEach(ev => {
        const [step16, midi, durSteps, rawLanes, isStar] = ev;
        if (diff === 'easy' && (step16 % 4 !== 0)) return;
        if (diff === 'medium' && (step16 % 2 !== 0)) return;
        const t = Number((barStart + step16 * stepSec).toFixed(3));
        const dur = durSteps >= 5 ? Number(((durSteps - 1) * stepSec).toFixed(3)) : 0;
        let lanes = Array.isArray(rawLanes) ? [...rawLanes] : [Number(rawLanes) || 0];
        if (diff === 'easy' || diff === 'medium') lanes = [lanes[0] % maxLane];
        else lanes = [...new Set(lanes.map(l => Math.max(0, Math.min(4, l))))].sort((a, b) => a - b);
        out.push({ id: id++, t, midi, lanes, dur, star: !!isStar, hit: false, missed: false, sustaining: false, sustainDone: false });
      });
    });
    return out;
  }

  const TRACK = {
    id: 'prism_horizon_fuzz',
    title: 'Prism Horizon (Fuzz Psych-Rock)',
    artist: 'Tame Synth Collective',
    genre: 'Psychedelic Rock',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: FUZZ_PSYCH_PRESET,
    tone: FUZZ_PSYCH_PRESET,
    bars: BARS,
    prebakedChart: { easy: bakeChart('easy'), medium: bakeChart('medium'), hard: bakeChart('hard') }
  };

  if (typeof window.registerFretstormTrack === 'function') window.registerFretstormTrack(TRACK);
  else window.FRETSTORM_TRACK_QUEUE.push(TRACK);
})();
