// ============================================================================
// FRETSTORM HERO · TRACK 8: ACES OF THE IRON SKY (FAST TWIN-LEAD METAL)
// Umieść ten plik w podfolderze ./music/track8.js
// Klimat: Aces High / Run to the Hills — szybkie 168 BPM w A-moll,
// wznoszące harmonie gitarowe i pędzący finał.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  const ACES_METAL_PRESET = {
    presetName: 'Aces High Twin-Lead 168',
    leadWave: 'sawtooth',
    leadDrive: 180,
    leadCutoff: 3800,
    rhythmDrive: 155,
    rhythmCutoff: 2550,
    bassWave: 'sawtooth',
    padLevel: 0.12
  };

  const DRUMS_FAST = {
    kick:  'X.xxX.xxX.xxX.xx',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X...............'
  };

  const DRUMS_DRIVE = {
    kick:  'X.x.X.x.X.x.X.x.',
    snare: '....X.......X..x',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: '................'
  };

  const DRUMS_CHORUS = {
    kick:  'X..xX..xX..xX..x',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X.......x.......'
  };

  const DRUMS_FILL = {
    kick:  'X...X...X.x.x.x.',
    snare: '....X...x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // A-moll (A4=69, B4=71, C5=72, D5=74, E5=76, F5=77, G5=79, A5=81)
  const INTRO_BARS = [
    {
      drums: DRUMS_FAST,
      chords: [[0, 45, 8], [8, 43, 8]], // A5 -> G5
      bass: [[0,33,2],[2,33,1],[3,33,1],[4,33,2],[6,33,1],[7,33,1],[8,31,2],[10,31,1],[11,31,1],[12,31,4]],
      lead: [
        [0, 69, 2, [0]],
        [2, 72, 2, [1]],
        [4, 76, 2, [3]],
        [6, 74, 2, [2]],
        [8, 79, 4, [4]],
        [12, 76, 4, [3]]
      ]
    },
    {
      drums: DRUMS_DRIVE,
      chords: [[0, 41, 8], [8, 43, 8]], // F5 -> G5
      bass: [[0,29,2],[2,29,1],[3,29,1],[4,29,2],[6,29,1],[7,29,1],[8,31,2],[10,31,1],[11,31,1],[12,31,4]],
      lead: [
        [0, 77, 2, [3]],
        [2, 76, 2, [2]],
        [4, 72, 2, [1]],
        [6, 74, 2, [2]],
        [8, 79, 4, [4]],
        [12, 76, 4, [3]]
      ]
    },
    {
      drums: DRUMS_DRIVE,
      chords: [[0, 45, 8], [8, 48, 8]], // A5 -> C5
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,36,2],[10,36,2],[12,36,2],[14,36,2]],
      lead: [
        [0, 69, 2, [0]],
        [2, 71, 2, [1]],
        [4, 72, 2, [2]],
        [6, 74, 2, [3]],
        [8, 76, 4, [4]],
        [12, 79, 4, [4]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 50, 8], [8, 40, 8]], // D5 -> E5
      bass: [[0,38,4],[4,38,4],[8,28,4],[12,28,4]],
      lead: [
        [0, 74, 4, [2]],
        [4, 76, 4, [3]],
        [8, 76, 6, [1, 4]]
      ]
    }
  ];

  const VERSE_BARS = [
    {
      drums: DRUMS_FAST,
      chords: [[0, 45, 4], [8, 45, 4], [12, 43, 4]],
      bass: [[0,33,2],[2,33,1],[3,33,1],[4,33,2],[6,33,1],[7,33,1],[8,33,2],[10,33,1],[11,33,1],[12,31,4]],
      lead: [
        [0, 69, 2, [0]],
        [2, 69, 2, [0]],
        [4, 72, 2, [1]],
        [8, 74, 2, [2]],
        [12, 71, 4, [1]]
      ]
    },
    {
      drums: DRUMS_FAST,
      chords: [[0, 41, 8], [8, 43, 8]],
      bass: [[0,29,2],[2,29,1],[3,29,1],[4,29,2],[6,29,1],[7,29,1],[8,31,2],[10,31,1],[11,31,1],[12,31,4]],
      lead: [
        [0, 72, 2, [1]],
        [2, 74, 2, [2]],
        [4, 76, 2, [3]],
        [6, 74, 2, [2]],
        [8, 79, 4, [4]],
        [12, 76, 4, [3]]
      ]
    },
    {
      drums: DRUMS_DRIVE,
      chords: [[0, 45, 8], [8, 41, 8]],
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,29,2],[10,29,2],[12,29,2],[14,29,2]],
      lead: [
        [0, 69, 2, [0], true],
        [4, 72, 2, [1], true],
        [6, 74, 2, [2], true],
        [8, 77, 4, [3], true],
        [12, 76, 4, [2], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 43, 8], [8, 40, 8]],
      bass: [[0,31,4],[4,31,4],[8,28,4],[12,28,4]],
      lead: [
        [0, 74, 3, [2], true],
        [4, 76, 3, [3], true],
        [8, 79, 4, [4], true],
        [12, 81, 4, [2, 4], true]
      ]
    }
  ];

  const CHORUS_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 45, 8], [8, 41, 8]], // A5 -> F5
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,29,2],[10,29,2],[12,29,2],[14,29,2]],
      lead: [
        [0, 81, 4, [0, 4]],
        [4, 79, 2, [3]],
        [6, 76, 2, [2]],
        [8, 77, 4, [1, 3]],
        [12, 76, 2, [2]],
        [14, 72, 2, [1]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 48, 8], [8, 43, 8]], // C5 -> G5
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 79, 4, [4]],
        [4, 76, 2, [3]],
        [6, 72, 2, [1]],
        [8, 79, 6, [2, 4]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 41, 8], [8, 43, 8]], // F5 -> G5
      bass: [[0,29,2],[2,29,2],[4,29,2],[6,29,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 77, 3, [2]],
        [4, 79, 3, [3]],
        [8, 81, 4, [4]],
        [12, 79, 2, [3]],
        [14, 76, 2, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 40, 8], [8, 45, 8]], // E5 -> A5
      bass: [[0,28,4],[4,28,4],[8,33,8]],
      lead: [
        [0, 76, 2, [1]],
        [2, 77, 2, [2]],
        [4, 79, 2, [3]],
        [6, 81, 2, [4]],
        [8, 81, 8, [0, 4]]
      ]
    }
  ];

  const OUTRO_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 41, 4], [4, 43, 4], [8, 45, 8]],
      bass: [[0,29,4],[4,31,4],[8,33,8]],
      lead: [
        [0, 77, 3, [1, 3]],
        [4, 79, 3, [2, 4]],
        [8, 81, 8, [0, 4]]
      ]
    },
    {
      drums: { kick: 'X.......X.......', snare: '................', hat: '................', crash: 'X.......X.......' },
      chords: [[0, 45, 14]],
      bass: [[0, 33, 14]],
      lead: [
        [0, 69, 12, [0, 4]]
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

  const BPM = 168;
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
    id: 'aces_iron_sky_maiden',
    title: 'Aces of the Iron Sky (Twin-Lead)',
    artist: 'Iron Fret Tribute',
    genre: 'Speed / Heavy Metal',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: ACES_METAL_PRESET,
    tone: ACES_METAL_PRESET,
    bars: BARS,
    prebakedChart: { easy: bakeChart('easy'), medium: bakeChart('medium'), hard: bakeChart('hard') }
  };

  if (typeof window.registerFretstormTrack === 'function') window.registerFretstormTrack(TRACK);
  else window.FRETSTORM_TRACK_QUEUE.push(TRACK);
})();
