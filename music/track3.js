// ============================================================================
// FRETSTORM HERO · TRACK 3: DRUM & BASS (174 BPM · LIQUID / NEURO SYNTH)
// Umieść ten plik w podfolderze ./music/track3.js
// Używa czystego presetu syntezatorowego (niski drive = brak gitarowego przesteru,
// głęboki bas, szybki breakbeat 174 BPM i syntezatorowy lead).
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  // Preset brzmieniowy Drum & Bass (czysty syntezator + głęboki bas, bez przesteru gitarowego)
  const DNB_SYNTH_PRESET = {
    presetName: 'Drum & Bass Liquid Synth 174',
    leadWave: 'triangle',
    leadDrive: 2,
    leadCutoff: 4800,
    rhythmDrive: 1,
    rhythmCutoff: 1350,
    bassWave: 'sine',
    padLevel: 0.24
  };

  // Klasyczne breakbeaty Drum & Bass (16 szesnastek w takcie 4/4 przy 174 BPM)
  // Two-step: stopa na 0 i 10, werbel na 4 i 12!
  const DRUMS_INTRO = {
    kick:  'X.........x.....',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: 'X...............'
  };

  const DRUMS_TWOSTEP = {
    kick:  'X.........x.....',
    snare: '....X..x....X..x',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: '................'
  };

  const DRUMS_AMEN = {
    kick:  'X.x.......x.x...',
    snare: '....X..x.x..X..x',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X...............'
  };

  const DRUMS_DROP = {
    kick:  'X.........x..x..',
    snare: '....X..x....X...',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: 'X.......x.......'
  };

  const DRUMS_BREAK = {
    kick:  'X...............',
    snare: '........x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // Tonacja F-moll (F2=41, Ab2=44, Bb2=46, C3=48, Eb3=51, F4=65, G4=67, Ab4=68, Bb4=70, C5=72, Eb5=75, F5=77)
  // Intro (4 takty) — atmosferyczne akordy + lekki lead
  const INTRO_BARS = [
    {
      drums: DRUMS_INTRO,
      chords: [[0, 41, 16]], // Fm
      bass: [[0, 29, 10], [10, 29, 6]],
      lead: [
        [0, 65, 4, [0]],
        [4, 68, 4, [1]],
        [8, 72, 4, [3]],
        [12, 70, 4, [2]]
      ]
    },
    {
      drums: DRUMS_TWOSTEP,
      chords: [[0, 44, 16]], // Ab
      bass: [[0, 32, 10], [10, 32, 6]],
      lead: [
        [0, 68, 4, [1]],
        [4, 72, 4, [3]],
        [8, 75, 4, [4]],
        [12, 72, 4, [3]]
      ]
    },
    {
      drums: DRUMS_TWOSTEP,
      chords: [[0, 46, 16]], // Bbm
      bass: [[0, 34, 10], [10, 34, 6]],
      lead: [
        [0, 70, 2, [2]],
        [4, 72, 2, [3]],
        [8, 75, 4, [4]],
        [12, 72, 4, [3]]
      ]
    },
    {
      drums: DRUMS_BREAK,
      chords: [[0, 48, 16]], // Cm
      bass: [[0, 36, 8], [8, 39, 8]],
      lead: [
        [0, 72, 4, [3]],
        [4, 70, 4, [2]],
        [8, 68, 4, [1]],
        [12, 72, 4, [2, 4]]
      ]
    }
  ];

  // Build-up / Zwrotka (4 takty) — szybkie arpeggia syntezatora
  const VERSE_BARS = [
    {
      drums: DRUMS_TWOSTEP,
      chords: [[0, 41, 16]],
      bass: [[0, 29, 6], [6, 29, 4], [10, 32, 6]],
      lead: [
        [0, 65, 2, [0]],
        [2, 68, 2, [1]],
        [4, 72, 2, [3]],
        [6, 70, 2, [2]],
        [8, 68, 2, [1]],
        [10, 65, 2, [0]],
        [12, 72, 4, [3]]
      ]
    },
    {
      drums: DRUMS_AMEN,
      chords: [[0, 39, 16]], // Eb
      bass: [[0, 27, 6], [6, 27, 4], [10, 31, 6]],
      lead: [
        [0, 67, 2, [1]],
        [2, 70, 2, [2]],
        [4, 75, 2, [4]],
        [6, 72, 2, [3]],
        [8, 70, 2, [2]],
        [10, 67, 2, [1]],
        [12, 75, 4, [4]]
      ]
    },
    {
      drums: DRUMS_TWOSTEP,
      chords: [[0, 37, 16]], // Db
      bass: [[0, 25, 6], [6, 25, 4], [10, 29, 6]],
      lead: [
        [0, 65, 2, [0], true],
        [2, 68, 2, [1], true],
        [4, 73, 2, [3], true],
        [6, 72, 2, [2], true],
        [8, 70, 2, [2], true],
        [10, 68, 2, [1], true],
        [12, 77, 4, [4], true]
      ]
    },
    {
      drums: DRUMS_BREAK,
      chords: [[0, 48, 8], [8, 46, 8]],
      bass: [[0, 36, 8], [8, 34, 8]],
      lead: [
        [0, 72, 3, [2], true],
        [4, 75, 3, [3], true],
        [8, 77, 4, [4], true],
        [12, 75, 4, [3, 4], true]
      ]
    }
  ];

  // Drop / Refren (4 takty) — pełny breakbeat, mocny sub-bas i energetyczny synth
  const DROP_BARS = [
    {
      drums: DRUMS_DROP,
      chords: [[0, 41, 8], [8, 44, 8]],
      bass: [[0, 29, 6], [6, 29, 4], [10, 32, 6]],
      lead: [
        [0, 77, 4, [0, 4]],
        [4, 75, 2, [3]],
        [6, 72, 2, [2]],
        [8, 75, 4, [1, 3]],
        [12, 72, 2, [2]],
        [14, 68, 2, [1]]
      ]
    },
    {
      drums: DRUMS_AMEN,
      chords: [[0, 46, 8], [8, 39, 8]],
      bass: [[0, 34, 6], [6, 34, 4], [10, 27, 6]],
      lead: [
        [0, 70, 2, [2]],
        [2, 72, 2, [3]],
        [4, 75, 2, [4]],
        [6, 72, 2, [3]],
        [8, 70, 4, [1, 2]],
        [12, 67, 4, [0]]
      ]
    },
    {
      drums: DRUMS_DROP,
      chords: [[0, 37, 8], [8, 44, 8]],
      bass: [[0, 25, 6], [6, 25, 4], [10, 32, 6]],
      lead: [
        [0, 73, 3, [2]],
        [4, 75, 3, [3]],
        [8, 77, 4, [4]],
        [12, 75, 2, [3]],
        [14, 72, 2, [2]]
      ]
    },
    {
      drums: DRUMS_BREAK,
      chords: [[0, 48, 8], [8, 41, 8]],
      bass: [[0, 36, 4], [4, 34, 4], [8, 29, 8]],
      lead: [
        [0, 72, 2, [1]],
        [2, 75, 2, [2]],
        [4, 77, 2, [3]],
        [6, 80, 2, [4]],
        [8, 77, 8, [0, 4]]
      ]
    }
  ];

  // Outro (2 takty)
  const OUTRO_BARS = [
    {
      drums: DRUMS_TWOSTEP,
      chords: [[0, 44, 8], [8, 41, 8]],
      bass: [[0, 32, 8], [8, 29, 8]],
      lead: [
        [0, 75, 4, [3]],
        [4, 72, 4, [2]],
        [8, 68, 8, [1]]
      ]
    },
    {
      drums: { kick: 'X...............', snare: '................', hat: '................', crash: 'X...............' },
      chords: [[0, 41, 14]],
      bass: [[0, 29, 14]],
      lead: [
        [0, 65, 12, [0, 2]]
      ]
    }
  ];

  const BARS = [
    ...INTRO_BARS,
    ...VERSE_BARS,
    ...DROP_BARS,
    ...VERSE_BARS,
    ...DROP_BARS,
    ...OUTRO_BARS
  ];

  const BPM = 174;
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

  const DNB_TRACK = {
    id: 'neon_amen_dnb_174',
    title: 'Neon Amen 174 (Drum & Bass)',
    artist: 'FretStorm Liquid Synth',
    genre: 'Drum & Bass',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: DNB_SYNTH_PRESET,
    tone: DNB_SYNTH_PRESET,
    bars: BARS,
    prebakedChart: {
      easy: bakeChart('easy'),
      medium: bakeChart('medium'),
      hard: bakeChart('hard')
    }
  };

  if (typeof window.registerFretstormTrack === 'function') {
    window.registerFretstormTrack(DNB_TRACK);
  } else {
    window.FRETSTORM_TRACK_QUEUE.push(DNB_TRACK);
  }
})();
