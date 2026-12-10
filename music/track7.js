// ============================================================================
// FRETSTORM HERO · TRACK 7: WICKER FLAME (NWOBHM GALLOP · IRON MAIDEN STYLE)
// Umieść ten plik w podfolderze ./music/track7.js
// Klimat: The Wicker Man / The Trooper — galopujący bas i perkusja (156 BPM),
// nośny riff otwierający w E-moll, hymnoidalny refren i podwójna solówka.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  const MAIDEN_WICKER_PRESET = {
    presetName: 'NWOBHM Wicker Marshall 156',
    leadWave: 'sawtooth',
    leadDrive: 165,
    leadCutoff: 3600,
    rhythmDrive: 145,
    rhythmCutoff: 2450,
    bassWave: 'sawtooth',
    padLevel: 0.14
  };

  // Klasyczny galop perkusyjny (ósemka + dwie szesnastki)
  const DRUMS_INTRO = {
    kick:  'X..xX..xX..xX..x',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X...............'
  };

  const DRUMS_GALLOP = {
    kick:  'X.xxX.xxX.xxX.xx',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: '................'
  };

  const DRUMS_CHORUS = {
    kick:  'X..xX...X..xX.x.',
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
    kick:  'X...X...X..x.x.x',
    snare: '....X...x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // E-moll (E4=64, F#4=66, G4=67, A4=69, B4=71, C5=72, D5=74, E5=76, G5=79)
  // Intro — kultowy, skoczny riff w stylu The Wicker Man (E5 -> C5 -> D5 -> E5)
  const INTRO_BARS = [
    {
      drums: DRUMS_INTRO,
      chords: [[0, 40, 6], [6, 40, 2], [8, 40, 4], [12, 43, 4]],
      bass: [[0,28,2],[2,28,1],[3,28,1],[4,28,2],[6,28,1],[7,28,1],[8,28,2],[10,28,1],[11,28,1],[12,31,4]],
      lead: [
        [0, 64, 2, [0]],
        [2, 64, 2, [0]],
        [4, 67, 2, [1]],
        [6, 69, 2, [2]],
        [8, 71, 4, [3]],
        [12, 69, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 48, 8], [8, 50, 8]], // C5 -> D5
      bass: [[0,36,2],[2,36,1],[3,36,1],[4,36,2],[6,36,1],[7,36,1],[8,38,2],[10,38,1],[11,38,1],[12,38,4]],
      lead: [
        [0, 72, 2, [2]],
        [2, 71, 2, [1]],
        [4, 69, 2, [1]],
        [6, 71, 2, [2]],
        [8, 74, 4, [4]],
        [12, 71, 4, [3]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 40, 8], [8, 43, 8]], // E5 -> G5
      bass: [[0,28,2],[2,28,1],[3,28,1],[4,28,2],[6,28,1],[7,28,1],[8,31,2],[10,31,1],[11,31,1],[12,31,4]],
      lead: [
        [0, 64, 2, [0]],
        [2, 67, 2, [1]],
        [4, 69, 2, [2]],
        [6, 71, 2, [3]],
        [8, 74, 2, [4]],
        [10, 71, 2, [3]],
        [12, 69, 4, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 48, 4], [4, 50, 4], [8, 47, 8]], // C5 -> D5 -> B5
      bass: [[0,36,4],[4,38,4],[8,35,4],[12,35,4]],
      lead: [
        [0, 72, 3, [2]],
        [4, 74, 3, [3]],
        [8, 71, 6, [1, 3]]
      ]
    }
  ];

  // Zwrotka — galopujący bas Steve'a Harrisa i cięte akordy
  const VERSE_BARS = [
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 40, 4], [8, 40, 4], [12, 43, 4]],
      bass: [[0,28,2],[2,28,1],[3,28,1],[4,28,2],[6,28,1],[7,28,1],[8,28,2],[10,28,1],[11,28,1],[12,31,2],[14,33,2]],
      lead: [
        [0, 64, 2, [0]],
        [2, 64, 2, [0]],
        [4, 67, 2, [1]],
        [8, 69, 2, [2]],
        [12, 67, 3, [1]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 48, 8], [8, 50, 8]],
      bass: [[0,36,2],[2,36,1],[3,36,1],[4,36,2],[6,36,1],[7,36,1],[8,38,2],[10,38,1],[11,38,1],[12,38,2],[14,35,2]],
      lead: [
        [0, 72, 2, [2]],
        [2, 72, 2, [2]],
        [4, 71, 2, [1]],
        [6, 69, 2, [0]],
        [8, 74, 4, [4]],
        [12, 71, 4, [3]]
      ]
    },
    {
      drums: DRUMS_GALLOP,
      chords: [[0, 40, 4], [8, 43, 4], [12, 45, 4]],
      bass: [[0,28,2],[2,28,1],[3,28,1],[4,28,2],[6,28,1],[7,28,1],[8,31,2],[10,31,2],[12,33,2],[14,33,2]],
      lead: [
        [0, 64, 2, [0], true],
        [4, 67, 2, [1], true],
        [6, 69, 2, [2], true],
        [8, 71, 2, [3], true],
        [12, 74, 4, [4], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 48, 8], [8, 50, 8]],
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,38,2],[10,38,2],[12,38,4]],
      lead: [
        [0, 72, 3, [2], true],
        [4, 74, 3, [3], true],
        [8, 76, 4, [4], true],
        [12, 74, 4, [2, 4], true]
      ]
    }
  ];

  // Refren — stadionowy, podniosły ("Your time will come!")
  const CHORUS_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 40, 8], [8, 48, 8]], // E5 -> C5
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,36,2],[10,36,2],[12,36,2],[14,36,2]],
      lead: [
        [0, 76, 4, [0, 4]],
        [4, 74, 2, [3]],
        [6, 71, 2, [2]],
        [8, 72, 4, [1, 3]],
        [12, 71, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 43, 8], [8, 50, 8]], // G5 -> D5
      bass: [[0,31,2],[2,31,2],[4,31,2],[6,31,2],[8,38,2],[10,38,2],[12,38,2],[14,38,2]],
      lead: [
        [0, 74, 4, [4]],
        [4, 71, 2, [3]],
        [6, 67, 2, [1]],
        [8, 74, 6, [2, 4]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 48, 8], [8, 45, 8]], // C5 -> A5
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,33,2],[10,33,2],[12,33,2],[14,33,2]],
      lead: [
        [0, 72, 3, [2]],
        [4, 74, 3, [3]],
        [8, 76, 4, [4]],
        [12, 74, 2, [3]],
        [14, 72, 2, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 47, 8], [8, 40, 8]], // B5 -> E5
      bass: [[0,35,2],[2,35,2],[4,35,4],[8,28,8]],
      lead: [
        [0, 71, 3, [1]],
        [4, 74, 3, [3]],
        [8, 76, 8, [0, 4]]
      ]
    }
  ];

  // Podwójna solówka gitarowa (Twin-Guitar Harmony Solo)
  const SOLO_BARS = [
    {
      drums: DRUMS_SOLO,
      chords: [[0, 40, 8], [8, 43, 8]],
      bass: [[0,28,2],[2,28,1],[3,28,1],[4,28,2],[6,28,1],[7,28,1],[8,31,2],[10,31,1],[11,31,1],[12,31,4]],
      lead: [
        [0, 64, 2, [0], true],
        [2, 67, 2, [1], true],
        [4, 71, 2, [2], true],
        [6, 74, 2, [3], true],
        [8, 76, 2, [4], true],
        [10, 74, 2, [3], true],
        [12, 71, 2, [2], true],
        [14, 67, 2, [1], true]
      ]
    },
    {
      drums: DRUMS_SOLO,
      chords: [[0, 48, 8], [8, 50, 8]],
      bass: [[0,36,2],[2,36,1],[3,36,1],[4,36,2],[6,36,1],[7,36,1],[8,38,2],[10,38,1],[11,38,1],[12,38,4]],
      lead: [
        [0, 72, 2, [1], true],
        [2, 74, 2, [2], true],
        [4, 76, 2, [3], true],
        [6, 79, 2, [4], true],
        [8, 76, 2, [3], true],
        [10, 74, 2, [2], true],
        [12, 72, 2, [1], true],
        [14, 74, 2, [2], true]
      ]
    },
    {
      drums: DRUMS_SOLO,
      chords: [[0, 45, 8], [8, 43, 8]],
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 69, 2, [0]],
        [2, 72, 2, [2]],
        [4, 76, 2, [4]],
        [6, 72, 2, [2]],
        [8, 71, 2, [1]],
        [10, 74, 2, [3]],
        [12, 79, 2, [4]],
        [14, 74, 2, [3]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 47, 8], [8, 40, 8]],
      bass: [[0,35,2],[2,35,2],[4,35,4],[8,28,8]],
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
      drums: DRUMS_CHORUS,
      chords: [[0, 48, 4], [4, 50, 4], [8, 40, 8]],
      bass: [[0,36,4],[4,38,4],[8,28,8]],
      lead: [
        [0, 72, 3, [1, 3]],
        [4, 74, 3, [2, 4]],
        [8, 76, 8, [0, 4]]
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

  const BPM = 156;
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
    id: 'wicker_flame_maiden',
    title: 'Wicker Flame (NWOBHM Gallop)',
    artist: 'Iron Fret Tribute',
    genre: 'Heavy Metal / NWOBHM',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: MAIDEN_WICKER_PRESET,
    tone: MAIDEN_WICKER_PRESET,
    bars: BARS,
    prebakedChart: { easy: bakeChart('easy'), medium: bakeChart('medium'), hard: bakeChart('hard') }
  };

  if (typeof window.registerFretstormTrack === 'function') window.registerFretstormTrack(TRACK);
  else window.FRETSTORM_TRACK_QUEUE.push(TRACK);
})();
