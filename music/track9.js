// ============================================================================
// FRETSTORM HERO · TRACK 9: SHADOWS OF THE PHANTOM (EPIC HEAVY METAL)
// Umieść ten plik w podfolderze ./music/track9.js
// Klimat: Fear of the Dark / Hallowed Be Thy Name — mroczne, melodyjne 140 BPM
// w D-moll, budujące napięcie intro, epicki refren i dramatyczna solówka.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  const EPIC_MAIDEN_PRESET = {
    presetName: 'Fear of the Dark Epic 140',
    leadWave: 'sawtooth',
    leadDrive: 145,
    leadCutoff: 3200,
    rhythmDrive: 135,
    rhythmCutoff: 2250,
    bassWave: 'triangle',
    padLevel: 0.18
  };

  const DRUMS_EPIC_INTRO = {
    kick:  'X.......X.......',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: 'X...............'
  };

  const DRUMS_MARCH = {
    kick:  'X.xxX...X.xxX...',
    snare: '....X.......X...',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: '................'
  };

  const DRUMS_ANTHEM = {
    kick:  'X..xX.x.X..xX.x.',
    snare: '....X.......X..x',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X.......x.......'
  };

  const DRUMS_FILL = {
    kick:  'X...X...X..x.x.x',
    snare: '....X...x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // D-moll (D4=62, E4=64, F4=65, G4=67, A4=69, Bb4=70, C5=72, D5=74, E5=76, F5=77)
  // Mroczne, rozpoznawalne intro w stylu Fear of the Dark
  const INTRO_BARS = [
    {
      drums: DRUMS_EPIC_INTRO,
      chords: [[0, 38, 16]], // D5
      bass: [[0,26,4],[4,26,4],[8,26,4],[12,26,4]],
      lead: [
        [0, 62, 2, [0]],
        [2, 62, 2, [0]],
        [4, 65, 2, [1]],
        [6, 69, 2, [2]],
        [8, 67, 2, [1]],
        [10, 65, 2, [1]],
        [12, 64, 4, [0]]
      ]
    },
    {
      drums: DRUMS_EPIC_INTRO,
      chords: [[0, 46, 8], [8, 48, 8]], // Bb5 -> C5
      bass: [[0,34,4],[4,34,4],[8,36,4],[12,36,4]],
      lead: [
        [0, 70, 2, [2]],
        [2, 70, 2, [2]],
        [4, 69, 2, [1]],
        [6, 67, 2, [1]],
        [8, 72, 4, [3]],
        [12, 69, 4, [2]]
      ]
    },
    {
      drums: DRUMS_MARCH,
      chords: [[0, 38, 8], [8, 41, 8]], // D5 -> F5
      bass: [[0,26,2],[2,26,1],[3,26,1],[4,26,4],[8,29,2],[10,29,1],[11,29,1],[12,29,4]],
      lead: [
        [0, 62, 2, [0]],
        [2, 65, 2, [1]],
        [4, 69, 2, [2]],
        [6, 72, 2, [3]],
        [8, 74, 4, [4]],
        [12, 72, 4, [3]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 46, 8], [8, 45, 8]], // Bb5 -> A5
      bass: [[0,34,4],[4,34,4],[8,33,4],[12,33,4]],
      lead: [
        [0, 70, 4, [2]],
        [4, 69, 4, [1]],
        [8, 69, 6, [1, 3]]
      ]
    }
  ];

  const VERSE_BARS = [
    {
      drums: DRUMS_MARCH,
      chords: [[0, 38, 4], [8, 38, 4], [12, 41, 4]],
      bass: [[0,26,2],[2,26,1],[3,26,1],[4,26,2],[6,26,2],[8,26,2],[10,26,1],[11,26,1],[12,29,4]],
      lead: [
        [0, 62, 2, [0]],
        [2, 62, 2, [0]],
        [4, 65, 2, [1]],
        [8, 69, 2, [2]],
        [12, 67, 4, [1]]
      ]
    },
    {
      drums: DRUMS_MARCH,
      chords: [[0, 46, 8], [8, 48, 8]],
      bass: [[0,34,2],[2,34,1],[3,34,1],[4,34,4],[8,36,2],[10,36,1],[11,36,1],[12,36,4]],
      lead: [
        [0, 70, 2, [2]],
        [2, 69, 2, [1]],
        [4, 67, 2, [1]],
        [6, 65, 2, [0]],
        [8, 72, 4, [3]],
        [12, 70, 4, [2]]
      ]
    },
    {
      drums: DRUMS_MARCH,
      chords: [[0, 38, 8], [8, 43, 8]], // D5 -> G5
      bass: [[0,26,2],[2,26,2],[4,26,2],[6,26,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 62, 2, [0], true],
        [4, 65, 2, [1], true],
        [6, 69, 2, [2], true],
        [8, 74, 4, [4], true],
        [12, 72, 4, [3], true]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 46, 8], [8, 45, 8]],
      bass: [[0,34,4],[4,34,4],[8,33,4],[12,33,4]],
      lead: [
        [0, 70, 3, [2], true],
        [4, 72, 3, [3], true],
        [8, 74, 4, [4], true],
        [12, 73, 4, [2, 4], true]
      ]
    }
  ];

  const CHORUS_BARS = [
    {
      drums: DRUMS_ANTHEM,
      chords: [[0, 38, 8], [8, 46, 8]], // D5 -> Bb5
      bass: [[0,26,2],[2,26,2],[4,26,2],[6,26,2],[8,34,2],[10,34,2],[12,34,2],[14,34,2]],
      lead: [
        [0, 74, 4, [0, 4]],
        [4, 72, 2, [3]],
        [6, 69, 2, [2]],
        [8, 70, 4, [1, 3]],
        [12, 69, 2, [2]],
        [14, 65, 2, [1]]
      ]
    },
    {
      drums: DRUMS_ANTHEM,
      chords: [[0, 41, 8], [8, 48, 8]], // F5 -> C5
      bass: [[0,29,2],[2,29,2],[4,29,2],[6,29,2],[8,36,2],[10,36,2],[12,36,2],[14,36,2]],
      lead: [
        [0, 77, 4, [4]],
        [4, 74, 2, [3]],
        [6, 72, 2, [2]],
        [8, 72, 6, [1, 3]]
      ]
    },
    {
      drums: DRUMS_ANTHEM,
      chords: [[0, 46, 8], [8, 43, 8]], // Bb5 -> G5
      bass: [[0,34,2],[2,34,2],[4,34,2],[6,34,2],[8,31,2],[10,31,2],[12,31,2],[14,31,2]],
      lead: [
        [0, 70, 3, [2]],
        [4, 72, 3, [3]],
        [8, 74, 4, [4]],
        [12, 72, 2, [3]],
        [14, 70, 2, [2]]
      ]
    },
    {
      drums: DRUMS_FILL,
      chords: [[0, 45, 8], [8, 38, 8]], // A5 -> D5
      bass: [[0,33,4],[4,33,4],[8,26,8]],
      lead: [
        [0, 69, 2, [1]],
        [2, 72, 2, [2]],
        [4, 74, 2, [3]],
        [6, 77, 2, [4]],
        [8, 74, 8, [0, 4]]
      ]
    }
  ];

  const OUTRO_BARS = [
    {
      drums: DRUMS_ANTHEM,
      chords: [[0, 46, 4], [4, 48, 4], [8, 38, 8]],
      bass: [[0,34,4],[4,36,4],[8,26,8]],
      lead: [
        [0, 70, 3, [1, 3]],
        [4, 72, 3, [2, 4]],
        [8, 74, 8, [0, 4]]
      ]
    },
    {
      drums: { kick: 'X.......X.......', snare: '................', hat: '................', crash: 'X.......X.......' },
      chords: [[0, 38, 14]],
      bass: [[0, 26, 14]],
      lead: [
        [0, 62, 12, [0, 4]]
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

  const BPM = 140;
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
    id: 'shadows_phantom_maiden',
    title: 'Shadows of the Phantom (Epic Metal)',
    artist: 'Iron Fret Tribute',
    genre: 'Epic Heavy Metal',
    bpm: BPM,
    leadIn: LEAD_IN,
    preset: EPIC_MAIDEN_PRESET,
    tone: EPIC_MAIDEN_PRESET,
    bars: BARS,
    prebakedChart: { easy: bakeChart('easy'), medium: bakeChart('medium'), hard: bakeChart('hard') }
  };

  if (typeof window.registerFretstormTrack === 'function') window.registerFretstormTrack(TRACK);
  else window.FRETSTORM_TRACK_QUEUE.push(TRACK);
})();
