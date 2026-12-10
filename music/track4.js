// ============================================================================
// FRETSTORM HERO · TRACK 4: FLOWER IN A HURRICANE (PSYCHEDELIC SYNTH-POP)
// Umieść ten plik w podfolderze ./music/track4.js
// Klimat: Tame Impala (Currents) — bujający bas, ciepłe syntezatory,
// miękki analogowy lead i hipnotyczny groove 118 BPM.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  const PSYCH_POP_PRESET = {
    presetName: 'Psych Synth-Pop Analog 118',
    leadWave: 'triangle',
    leadDrive: 14,
    leadCutoff: 2700,
    rhythmDrive: 6,
    rhythmCutoff: 1450,
    bassWave: 'triangle',
    padLevel: 0.28
  };

  // Klasyczny psych-disco / indie groove (4/4, 118 BPM)
  const DRUMS_INTRO = {
    kick:  'X...X...X...X...',
    snare: '....X.......X...',
    hat:   '..x...x...x...x.',
    crash: 'X...............'
  };

  const DRUMS_GROOVE = {
    kick:  'X.....x.X..x....',
    snare: '....X.......X..x',
    hat:   'x.x.X.x.x.x.X.x.',
    crash: '................'
  };

  const DRUMS_CHORUS = {
    kick:  'X...X..xX...X...',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X.......x.......'
  };

  const DRUMS_DREAM = {
    kick:  'X.......X..x....',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: 'X...............'
  };

  const DRUMS_FILL = {
    kick:  'X...X...X.......',
    snare: '....X...x.x.X.XX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // Tonacja D-moll / F-dur (D4=62, F4=65, G4=67, A4=69, Bb4=70, C5=72, D5=74, E5=76, F5=77)
  // Intro (4 takty) — ciepły bas + pulsujący motyw syntezatora
  const INTRO_BARS = [
    {
      drums: DRUMS_INTRO,
      chords: [[0, 50, 16]], // Dm
      bass: [[0,38,3],[4,38,2],[6,41,2],[8,43,3],[12,45,2],[14,41,2]],
      lead: [
        [0, 69, 4, [2]],
        [4, 72, 4, [3]],
        [8, 74, 4, [4]],
        [12, 72, 4, [3]]
      ]
    },
    {
      drums: DRUMS_GROOVE,
      chords: [[0, 46, 16]], // Bb
      bass: [[0,34,3],[4,34,2],[6,38,2],[8,41,3],[12,38,2],[14,36,2]],
      lead: [
        [0, 70, 4, [2]],
        [4, 69, 4, [1]],
        [8, 65, 6, [0]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_GROOVE,
      chords: [[0, 48, 16]], // C
      bass: [[0,36,3],[4,36,2],[6,40,2],[8,43,3],[12,40,2],[14,38,2]],
      lead: [
        [0, 67, 3, [1]],
        [4, 72, 3, [3]],
        [8, 76, 4, [4]],
        [12, 74, 4, [3]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 16]], // Am
      bass: [[0,33,3],[4,33,2],[6,36,2],[8,40,4],[12,36,4]],
      lead: [
        [0, 72, 4, [3]],
        [4, 69, 4, [2]],
        [8, 67, 4, [1]],
        [12, 69, 4, [1, 2]]
      ]
    }
  ];

  // Zwrotka — słynny bujający, skoczny groove i melodyjny motyw
  const VERSE_BARS = [
    {
      drums: DRUMS_GROOVE,
      chords: [[0, 50, 8], [8, 50, 8]],
      bass: [[0,38,2],[3,41,2],[6,43,2],[8,45,3],[12,43,2],[14,41,2]],
      lead: [
        [0, 62, 2, [0]],
        [2, 65, 2, [1]],
        [4, 69, 2, [2]],
        [6, 72, 2, [3]],
        [8, 74, 4, [4]],
        [12, 72, 2, [3]],
        [14, 69, 2, [2]]
      ]
    },
    {
      drums: DRUMS_GROOVE,
      chords: [[0, 46, 8], [8, 46, 8]],
      bass: [[0,34,2],[3,38,2],[6,41,2],[8,43,3],[12,41,2],[14,38,2]],
      lead: [
        [0, 70, 3, [2]],
        [4, 69, 2, [1]],
        [6, 65, 2, [0]],
        [8, 67, 4, [1]],
        [12, 65, 4, [0]]
      ]
    },
    {
      drums: DRUMS_GROOVE,
      chords: [[0, 48, 8], [8, 48, 8]],
      bass: [[0,36,2],[3,40,2],[6,43,2],[8,45,3],[12,43,2],[14,40,2]],
      lead: [
        [0, 67, 2, [1], true],
        [2, 72, 2, [3], true],
        [4, 74, 2, [4], true],
        [6, 72, 2, [3], true],
        [8, 76, 4, [4], true],
        [12, 74, 4, [3], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 8], [8, 43, 8]],
      bass: [[0,33,2],[3,36,2],[6,40,2],[8,31,4],[12,36,4]],
      lead: [
        [0, 72, 3, [3], true],
        [4, 69, 3, [2], true],
        [8, 67, 4, [1], true],
        [12, 72, 4, [2, 3], true]
      ]
    }
  ];

  // Refren ("Flower in a Hurricane") — rozmarzone, szerokie akordy i płynąca melodia
  const CHORUS_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 46, 8], [8, 48, 8]], // Bb -> C
      bass: [[0,34,3],[4,34,2],[6,38,2],[8,36,3],[12,36,2],[14,40,2]],
      lead: [
        [0, 77, 4, [0, 4]],
        [4, 76, 2, [3]],
        [6, 74, 2, [2]],
        [8, 76, 4, [1, 3]],
        [12, 72, 2, [2]],
        [14, 69, 2, [1]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 50, 8], [8, 45, 8]], // Dm -> Am
      bass: [[0,38,3],[4,38,2],[6,41,2],[8,33,3],[12,33,2],[14,36,2]],
      lead: [
        [0, 74, 4, [4]],
        [4, 72, 2, [3]],
        [6, 69, 2, [2]],
        [8, 69, 6, [1, 2]]
      ]
    },
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 46, 8], [8, 48, 8]], // Bb -> C
      bass: [[0,34,3],[4,34,2],[6,38,2],[8,36,3],[12,36,2],[14,40,2]],
      lead: [
        [0, 74, 3, [2]],
        [4, 76, 3, [3]],
        [8, 77, 4, [4]],
        [12, 76, 2, [3]],
        [14, 74, 2, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 8], [8, 50, 8]], // Am -> Dm
      bass: [[0,33,2],[2,36,2],[4,40,4],[8,38,4],[12,38,4]],
      lead: [
        [0, 72, 4, [2]],
        [4, 74, 4, [3]],
        [8, 76, 3, [4]],
        [12, 74, 4, [1, 4]]
      ]
    }
  ];

  // Psychodeliczny mostek / solówka syntezatorowa (4 takty, Star Power)
  const BRIDGE_BARS = [
    {
      drums: DRUMS_DREAM,
      chords: [[0, 46, 16]],
      bass: [[0,34,4],[4,41,4],[8,34,4],[12,41,4]],
      lead: [
        [0, 70, 2, [1], true],
        [2, 74, 2, [3], true],
        [4, 77, 2, [4], true],
        [6, 74, 2, [3], true],
        [8, 70, 2, [1], true],
        [10, 74, 2, [3], true],
        [12, 77, 4, [4], true]
      ]
    },
    {
      drums: DRUMS_DREAM,
      chords: [[0, 48, 16]],
      bass: [[0,36,4],[4,43,4],[8,36,4],[12,43,4]],
      lead: [
        [0, 72, 2, [2], true],
        [2, 76, 2, [3], true],
        [4, 79, 2, [4], true],
        [6, 76, 2, [3], true],
        [8, 74, 2, [2], true],
        [10, 72, 2, [1], true],
        [12, 76, 4, [3], true]
      ]
    },
    {
      drums: DRUMS_GROOVE,
      chords: [[0, 50, 16]],
      bass: [[0,38,2],[2,38,2],[4,41,2],[6,43,2],[8,45,2],[10,43,2],[12,41,2],[14,38,2]],
      lead: [
        [0, 74, 2, [2]],
        [2, 77, 2, [4]],
        [4, 76, 2, [3]],
        [6, 74, 2, [2]],
        [8, 72, 2, [1]],
        [10, 74, 2, [2]],
        [12, 77, 4, [4]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 8], [8, 48, 8]],
      bass: [[0,33,4],[4,36,4],[8,36,4],[12,40,4]],
      lead: [
        [0, 69, 2, [0]],
        [2, 72, 2, [1]],
        [4, 74, 2, [2]],
        [6, 76, 2, [3]],
        [8, 77, 8, [2, 4]]
      ]
    }
  ];

  const OUTRO_BARS = [
    {
      drums: DRUMS_DREAM,
      chords: [[0, 46, 8], [8, 48, 8]],
      bass: [[0,34,8],[8,36,8]],
      lead: [
        [0, 74, 4, [3]],
        [4, 72, 4, [2]],
        [8, 69, 8, [1]]
      ]
    },
    {
      drums: { kick: 'X...............', snare: '................', hat: '................', crash: 'X...............' },
      chords: [[0, 50, 14]],
      bass: [[0, 38, 14]],
      lead: [
        [0, 74, 12, [0, 4]]
      ]
    }
  ];

  const BARS = [
    ...INTRO_BARS,
    ...VERSE_BARS,
    ...CHORUS_BARS,
    ...BRIDGE_BARS,
    ...CHORUS_BARS,
    ...OUTRO_BARS
  ];

  const BPM = 118;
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
    id: 'flower_in_a_hurricane',
    title: 'Flower in a Hurricane (Psych Pop)',
    artist: 'Tame Synth Collective',
    genre: 'Psychedelic Synth-Pop',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: PSYCH_POP_PRESET,
    tone: PSYCH_POP_PRESET,
    bars: BARS,
    prebakedChart: { easy: bakeChart('easy'), medium: bakeChart('medium'), hard: bakeChart('hard') }
  };

  if (typeof window.registerFretstormTrack === 'function') window.registerFretstormTrack(TRACK);
  else window.FRETSTORM_TRACK_QUEUE.push(TRACK);
})();
