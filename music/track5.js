// ============================================================================
// FRETSTORM HERO · TRACK 5: VELVET MIRAGE (DREAM DISCO / PSYCH SYNTH)
// Umieść ten plik w podfolderze ./music/track5.js
// Klimat: Tame Impala (Let It Happen / Borderline) — pulsujący rytm 112 BPM,
// ciepłe akordy Juno, wciągający bas oktawowy i hipnotyczne arpeggia.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  const VELVET_SYNTH_PRESET = {
    presetName: 'Velvet Juno Dream 112',
    leadWave: 'sawtooth',
    leadDrive: 8,
    leadCutoff: 2100,
    rhythmDrive: 4,
    rhythmCutoff: 1250,
    bassWave: 'sine',
    padLevel: 0.30
  };

  const DRUMS_PULSE = {
    kick:  'X...X...X...X...',
    snare: '....X.......X...',
    hat:   '..x...x...x...x.',
    crash: 'X...............'
  };

  const DRUMS_DISCO = {
    kick:  'X...X...X...X.x.',
    snare: '....X.......X...',
    hat:   'x.X.x.X.x.X.x.X.',
    crash: '................'
  };

  const DRUMS_HYPNO = {
    kick:  'X...X..xX...X...',
    snare: '....X..x....X..x',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: 'X.......x.......'
  };

  const DRUMS_FILL = {
    kick:  'X...X...X...x...',
    snare: '....X...x.x.XXXX',
    hat:   'x.X.x.X.........',
    crash: '................'
  };

  // Tonacja A-moll / C-dur (A4=69, B4=71, C5=72, D5=74, E5=76, G5=79)
  const INTRO_BARS = [
    {
      drums: DRUMS_PULSE,
      chords: [[0, 45, 16]], // Am
      bass: [[0,33,2],[2,45,2],[4,33,2],[6,45,2],[8,33,2],[10,45,2],[12,33,2],[14,43,2]],
      lead: [
        [0, 69, 4, [0]],
        [4, 72, 4, [2]],
        [8, 76, 4, [4]],
        [12, 74, 4, [3]]
      ]
    },
    {
      drums: DRUMS_DISCO,
      chords: [[0, 41, 16]], // F
      bass: [[0,29,2],[2,41,2],[4,29,2],[6,41,2],[8,29,2],[10,41,2],[12,29,2],[14,40,2]],
      lead: [
        [0, 72, 4, [2]],
        [4, 69, 4, [1]],
        [8, 65, 6, [0]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_DISCO,
      chords: [[0, 48, 16]], // C
      bass: [[0,36,2],[2,48,2],[4,36,2],[6,48,2],[8,36,2],[10,48,2],[12,36,2],[14,47,2]],
      lead: [
        [0, 72, 3, [2]],
        [4, 74, 3, [3]],
        [8, 76, 4, [4]],
        [12, 72, 4, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 43, 16]], // G
      bass: [[0,31,2],[2,43,2],[4,31,2],[6,43,2],[8,31,4],[12,35,4]],
      lead: [
        [0, 71, 4, [1]],
        [4, 74, 4, [3]],
        [8, 79, 4, [4]],
        [12, 76, 4, [2, 4]]
      ]
    }
  ];

  const VERSE_BARS = [
    {
      drums: DRUMS_DISCO,
      chords: [[0, 45, 8], [8, 45, 8]],
      bass: [[0,33,2],[2,45,2],[4,33,2],[6,45,2],[8,33,2],[10,45,2],[12,36,2],[14,40,2]],
      lead: [
        [0, 69, 2, [0]],
        [2, 72, 2, [2]],
        [4, 76, 2, [4]],
        [6, 72, 2, [2]],
        [8, 74, 4, [3]],
        [12, 72, 4, [2]]
      ]
    },
    {
      drums: DRUMS_DISCO,
      chords: [[0, 41, 8], [8, 41, 8]],
      bass: [[0,29,2],[2,41,2],[4,29,2],[6,41,2],[8,29,2],[10,41,2],[12,33,2],[14,36,2]],
      lead: [
        [0, 69, 2, [1]],
        [2, 72, 2, [2]],
        [4, 74, 2, [3]],
        [6, 72, 2, [2]],
        [8, 69, 4, [1]],
        [12, 65, 4, [0]]
      ]
    },
    {
      drums: DRUMS_DISCO,
      chords: [[0, 48, 8], [8, 48, 8]],
      bass: [[0,36,2],[2,48,2],[4,36,2],[6,48,2],[8,36,2],[10,48,2],[12,40,2],[14,43,2]],
      lead: [
        [0, 72, 2, [2], true],
        [2, 74, 2, [3], true],
        [4, 76, 2, [4], true],
        [6, 79, 2, [4], true],
        [8, 76, 4, [3], true],
        [12, 74, 4, [2], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 43, 8], [8, 40, 8]],
      bass: [[0,31,2],[2,43,2],[4,31,2],[6,43,2],[8,28,4],[12,31,4]],
      lead: [
        [0, 71, 3, [1], true],
        [4, 74, 3, [3], true],
        [8, 76, 4, [4], true],
        [12, 74, 4, [1, 3], true]
      ]
    }
  ];

  const CHORUS_BARS = [
    {
      drums: DRUMS_HYPNO,
      chords: [[0, 41, 8], [8, 43, 8]], // F -> G
      bass: [[0,29,2],[2,41,2],[4,29,2],[6,41,2],[8,31,2],[10,43,2],[12,31,2],[14,43,2]],
      lead: [
        [0, 76, 4, [0, 3]],
        [4, 74, 2, [2]],
        [6, 72, 2, [1]],
        [8, 79, 4, [2, 4]],
        [12, 76, 2, [3]],
        [14, 74, 2, [2]]
      ]
    },
    {
      drums: DRUMS_HYPNO,
      chords: [[0, 45, 8], [8, 48, 8]], // Am -> C
      bass: [[0,33,2],[2,45,2],[4,33,2],[6,45,2],[8,36,2],[10,48,2],[12,36,2],[14,48,2]],
      lead: [
        [0, 76, 4, [4]],
        [4, 72, 2, [2]],
        [6, 69, 2, [1]],
        [8, 72, 6, [0, 2]]
      ]
    },
    {
      drums: DRUMS_HYPNO,
      chords: [[0, 41, 8], [8, 43, 8]],
      bass: [[0,29,2],[2,41,2],[4,29,2],[6,41,2],[8,31,2],[10,43,2],[12,31,2],[14,43,2]],
      lead: [
        [0, 74, 3, [2]],
        [4, 76, 3, [3]],
        [8, 79, 4, [4]],
        [12, 76, 2, [3]],
        [14, 74, 2, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 16]],
      bass: [[0,33,2],[2,36,2],[4,40,2],[6,43,2],[8,45,8]],
      lead: [
        [0, 72, 2, [1]],
        [2, 74, 2, [2]],
        [4, 76, 2, [3]],
        [6, 79, 2, [4]],
        [8, 81, 8, [2, 4]]
      ]
    }
  ];

  const OUTRO_BARS = [
    {
      drums: DRUMS_PULSE,
      chords: [[0, 41, 8], [8, 43, 8]],
      bass: [[0,29,8],[8,31,8]],
      lead: [
        [0, 76, 4, [3]],
        [4, 74, 4, [2]],
        [8, 72, 8, [1]]
      ]
    },
    {
      drums: { kick: 'X...............', snare: '................', hat: '................', crash: 'X...............' },
      chords: [[0, 45, 14]],
      bass: [[0, 33, 14]],
      lead: [
        [0, 69, 12, [0, 2]]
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

  const BPM = 112;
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
    id: 'velvet_mirage_psych',
    title: 'Velvet Mirage (Dream Synth)',
    artist: 'Tame Synth Collective',
    genre: 'Psychedelic Disco-Pop',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: VELVET_SYNTH_PRESET,
    tone: VELVET_SYNTH_PRESET,
    bars: BARS,
    prebakedChart: { easy: bakeChart('easy'), medium: bakeChart('medium'), hard: bakeChart('hard') }
  };

  if (typeof window.registerFretstormTrack === 'function') window.registerFretstormTrack(TRACK);
  else window.FRETSTORM_TRACK_QUEUE.push(TRACK);
})();
