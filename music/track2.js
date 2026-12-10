// ============================================================================
// FRETSTORM HERO · TRACK HEAVY METAL (SKRYPT MUZYCZNY Z GOTOWYM PRESETEM)
// Umieść ten plik w podfolderze ./music/track-metal.js
// Zawiera gotowy preset brzmieniowy (heavyMetalPreset) oraz pełną tablicę
// pre-wygenerowanych nut (prebakedChart) dla łatwego, średniego i trudnego poziomu.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  // Gotowy preset brzmieniowy Heavy Metal (nie wymaga ręcznego strojenia)
  const HEAVY_METAL_PRESET = {
    presetName: 'Heavy Metal Iron Riff v1',
    leadWave: 'sawtooth',
    leadDrive: 195,
    leadCutoff: 3450,
    rhythmDrive: 170,
    rhythmCutoff: 2350,
    bassWave: 'sawtooth',
    padLevel: 0.16
  };

  // Wzorce perkusyjne 4/4 (16 szesnastek na takt)
  const DRUMS_INTRO = {
    kick:  'X...x.x.X...x.x.',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X...............'
  };

  const DRUMS_GALLOP = {
    kick:  'X..xx.xxX..xx.xx',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: '................'
  };

  const DRUMS_CHORUS = {
    kick:  'X.x.x.x.X.x.x.x.',
    snare: '....X.......X..x',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X.......x.......'
  };

  const DRUMS_SOLO = {
    kick:  'X.xxX.xxX.xxX.xx',
    snare: '....X.......X.x.',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: 'X...............'
  };

  const DRUMS_FILL = {
    kick:  'X...x...X..x.x.x',
    snare: '....X...x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // Skala heavy metalowa w E-moll / frygijskim E (MIDI: E2=40, E3=52, G3=55, A3=57, B3=59, D4=62, E4=64, F4=65, G4=67, A4=69, B4=71, D5=74, E5=76)
  const INTRO_BARS = [
    {
      drums: DRUMS_INTRO,
      chords: [[0, 40, 4], [4, 40, 2], [8, 40, 4], [12, 43, 4]],
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,28,2],[10,28,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 64, 3, [0]],
        [4, 64, 2, [0]],
        [6, 67, 2, [1]],
        [8, 71, 4, [3]],
        [12, 69, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 45, 6], [8, 43, 4], [12, 42, 4]],
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,31,2],[10,31,2],[12,30,2],[14,30,2]],
      lead: [
        [0, 69, 2, [2]],
        [2, 71, 2, [3]],
        [4, 74, 2, [4]],
        [6, 71, 2, [3]],
        [8, 67, 4, [1]],
        [12, 65, 4, [0]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 40, 4], [4, 40, 2], [8, 47, 4], [12, 45, 4]],
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,35,2],[10,35,2],[12,33,2],[14,33,2]],
      lead: [
        [0, 64, 2, [0]],
        [2, 67, 2, [1]],
        [4, 69, 2, [2]],
        [6, 71, 2, [3]],
        [8, 74, 4, [4]],
        [12, 71, 4, [3]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 48, 8], [8, 47, 8]],
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,35,4],[12,35,4]],
      lead: [
        [0, 72, 4, [2]],
        [4, 69, 4, [1]],
        [8, 71, 6, [3, 4]]
      ]
    }
  ];

  const VERSE_BARS = [
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 40, 3], [3, 40, 3], [6, 40, 2], [8, 40, 4], [12, 43, 4]],
      bass: [[0,28,2],[3,28,2],[6,28,2],[8,28,2],[10,28,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 64, 2, [0]],
        [3, 64, 2, [0]],
        [6, 67, 2, [1]],
        [8, 69, 2, [2]],
        [12, 67, 3, [1]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 45, 4], [4, 43, 4], [8, 42, 4], [12, 40, 4]],
      bass: [[0,33,2],[2,33,2],[4,31,2],[6,31,2],[8,30,2],[10,30,2],[12,28,2],[14,28,2]],
      lead: [
        [0, 69, 2, [2]],
        [2, 71, 2, [3]],
        [4, 69, 2, [2]],
        [6, 67, 2, [1]],
        [8, 65, 3, [0]],
        [12, 64, 3, [0]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 40, 4], [6, 40, 4], [12, 45, 4]],
      bass: [[0,28,2],[3,28,2],[6,28,2],[8,28,2],[10,31,2],[12,33,2],[14,33,2]],
      lead: [
        [0, 64, 2, [0], true],
        [3, 67, 2, [1], true],
        [6, 69, 2, [2], true],
        [10, 71, 2, [3], true],
        [12, 74, 3, [4], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 48, 8], [8, 50, 8]],
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,38,2],[10,38,2],[12,38,2],[14,38,2]],
      lead: [
        [0, 72, 3, [2], true],
        [4, 71, 3, [1], true],
        [8, 74, 4, [3], true],
        [12, 76, 4, [2, 4], true]
      ]
    }
  ];

  const CHORUS_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 40, 8], [8, 43, 8]],
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 76, 4, [0, 2]],
        [4, 74, 2, [3]],
        [6, 71, 2, [2]],
        [8, 74, 4, [1, 3]],
        [12, 71, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 50, 8], [8, 45, 8]],
      bass: [[0,38,2],[2,38,2],[4,38,2],[6,38,2],[8,33,2],[10,33,2],[12,33,2],[14,33,2]],
      lead: [
        [0, 74, 4, [4]],
        [4, 71, 2, [3]],
        [6, 69, 2, [2]],
        [8, 69, 6, [1, 2]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 48, 8], [8, 43, 8]],
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 72, 3, [2]],
        [4, 74, 3, [3]],
        [8, 76, 4, [4]],
        [12, 74, 2, [3]],
        [14, 71, 2, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 8], [8, 47, 8]],
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,35,2],[10,35,2],[12,35,4]],
      lead: [
        [0, 69, 4, [1]],
        [4, 71, 4, [2]],
        [8, 74, 3, [3]],
        [12, 76, 4, [2, 4]]
      ]
    }
  ];

  const SOLO_BARS = [
    {
      drums: DRUMS_SOLO,
      chords: [[0, 40, 8], [8, 40, 8]],
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,28,2],[10,28,2],[12,28,2],[14,31,2]],
      lead: [
        [0, 64, 2, [0], true],
        [2, 67, 2, [1], true],
        [4, 69, 2, [2], true],
        [6, 71, 2, [3], true],
        [8, 74, 2, [4], true],
        [10, 71, 2, [3], true],
        [12, 69, 2, [2], true],
        [14, 67, 2, [1], true]
      ]
    },
    {
      drums: DRUMS_SOLO,
      chords: [[0, 48, 8], [8, 50, 8]],
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,38,2],[10,38,2],[12,38,2],[14,38,2]],
      lead: [
        [0, 72, 2, [2], true],
        [2, 74, 2, [3], true],
        [4, 76, 2, [4], true],
        [6, 74, 2, [3], true],
        [8, 79, 4, [4], true],
        [12, 76, 2, [3], true],
        [14, 74, 2, [2], true]
      ]
    },
    {
      drums: DRUMS_SOLO,
      chords: [[0, 45, 8], [8, 43, 8]],
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 69, 2, [1]],
        [2, 72, 2, [2]],
        [4, 76, 2, [4]],
        [6, 72, 2, [2]],
        [8, 71, 2, [3]],
        [10, 74, 2, [4]],
        [12, 71, 2, [3]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 47, 8], [8, 40, 8]],
      bass: [[0,35,2],[2,35,2],[4,35,2],[6,35,2],[8,28,8]],
      lead: [
        [0, 71, 2, [2]],
        [2, 74, 2, [3]],
        [4, 76, 2, [4]],
        [6, 79, 2, [4]],
        [8, 76, 8, [0, 4]]
      ]
    }
  ];

  const OUTRO_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 48, 4], [4, 50, 4], [8, 40, 8]],
      bass: [[0,36,4],[4,38,4],[8,28,8]],
      lead: [
        [0, 72, 3, [1, 3]],
        [4, 74, 3, [2, 4]],
        [8, 76, 8, [0, 2]]
      ]
    },
    {
      drums: { kick: 'X.......X.......', snare: '................', hat: '................', crash: 'X.......X.......' },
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
    ...SOLO_BARS,
    ...CHORUS_BARS,
    ...OUTRO_BARS
  ];

  const BPM = 144;
  const LEAD_IN = 2.0;

  // Gotowy pre-wygenerowany chart dla wszystkich poziomów trudności (bez konieczności liczenia w locie)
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
        if (diff === 'easy' || diff === 'medium') {
          lanes = [lanes[0] % maxLane];
        } else {
          lanes = [...new Set(lanes.map(l => Math.max(0, Math.min(4, l))))].sort((a, b) => a - b);
        }

        out.push({
          id: id++,
          t,
          midi,
          lanes,
          dur,
          star: !!isStar,
          hit: false,
          missed: false,
          sustaining: false,
          sustainDone: false
        });
      });
    });

    return out;
  }

  const METAL_TRACK = {
    id: 'iron_gallop_metal',
    title: 'Iron Gallop (Heavy Metal)',
    artist: 'FretStorm Metal Preset',
    genre: 'Heavy Metal',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: HEAVY_METAL_PRESET,
    tone: HEAVY_METAL_PRESET,
    bars: BARS,
    prebakedChart: {
      easy: bakeChart('easy'),
      medium: bakeChart('medium'),
      hard: bakeChart('hard')
    }
  };

  if (typeof window.registerFretstormTrack === 'function') {
    window.registerFretstormTrack(METAL_TRACK);
  } else {
    window.FRETSTORM_TRACK_QUEUE.push(METAL_TRACK);
  }
})();
