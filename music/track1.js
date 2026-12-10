// ============================================================================
// FRETSTORM HERO · TRACK TESTOWY (SKRYPT MUZYCZNY)
// Umieść ten plik w podfolderze ./music/track-test.js (lub obok guitar-hero.html)
// Gra wczyta go automatycznie, wyrenderuje dźwięk i pozwoli wyeksportować do WAV/OGG/MP3.
// ============================================================================
(function () {
  window.FRETSTORM_TRACK_QUEUE = window.FRETSTORM_TRACK_QUEUE || [];

  // Format kroków w takcie (16 kroków = szesnastki w takcie 4/4):
  // lead:  [krok_0_15, midi, dlugosc_w_szesnastkach, pas_0_4, czy_star_power(opcjonalnie)]
  // bass:  [krok_0_15, midi, dlugosc_w_szesnastkach]
  // chord: [krok_0_15, rootMidi, dlugosc_w_szesnastkach] (power-chord: pryma + kwinta + oktawa)
  // drums: łańcuchy 16-znakowe ('x' = normalne uderzenie, 'X' = akcent, '.' = cisza)

  const DRUMS_INTRO = {
    kick:  'X...x...X...x...',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: 'X...............'
  };

  const DRUMS_VERSE = {
    kick:  'X..x..x.X..x....',
    snare: '....X.......X...',
    hat:   'x.x.x.x.x.x.x.x.',
    crash: '................'
  };

  const DRUMS_CHORUS = {
    kick:  'X.x...X.X.x...x.',
    snare: '....X.......X..x',
    hat:   'X.x.X.x.X.x.X.x.',
    crash: 'X.......x.......'
  };

  const DRUMS_SOLO = {
    kick:  'X.x.x.X.X.x.x.X.',
    snare: '....X.......X...',
    hat:   'xxxxxxxxxxxxxxxx',
    crash: 'X...............'
  };

  const DRUMS_FILL = {
    kick:  'X.......X...x.x.',
    snare: '....X...x.x.XXXX',
    hat:   'x.x.x.x.........',
    crash: '................'
  };

  // E-moll (E4=64, G4=67, A4=69, B4=71, D5=74, E5=76)
  // Podstawowy riff otwierający (4 takty)
  const INTRO_BARS = [
    {
      drums: DRUMS_INTRO,
      chords: [[0, 40, 8], [8, 40, 8]], // E5
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,28,2],[10,28,2],[12,28,2],[14,31,2]],
      lead: [
        [0, 64, 3, [0]],
        [4, 67, 2, [1]],
        [6, 69, 2, [2]],
        [8, 71, 4, [3]],
        [12, 69, 2, [2]],
        [14, 67, 2, [1]]
      ]
    },
    {
      drums: DRUMS_VERSE,
      chords: [[0, 43, 8], [8, 45, 8]], // G5 -> A5
      bass: [[0,31,2],[2,31,2],[4,31,2],[6,31,2],[8,33,2],[10,33,2],[12,33,2],[14,33,2]],
      lead: [
        [0, 67, 3, [1]],
        [4, 71, 2, [3]],
        [6, 74, 2, [4]],
        [8, 69, 6, [2]]
      ]
    },
    {
      drums: DRUMS_VERSE,
      chords: [[0, 40, 8], [8, 38, 8]], // E5 -> D5
      bass: [[0,28,2],[2,28,2],[4,28,2],[6,28,2],[8,26,2],[10,26,2],[12,26,2],[14,26,2]],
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
      chords: [[0, 48, 8], [8, 47, 8]], // C5 -> B5
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,35,4],[12,35,4]],
      lead: [
        [0, 72, 4, [3]],
        [4, 69, 4, [2]],
        [8, 71, 6, [3, 4]] // power chord na wejście!
      ]
    }
  ];

  // Zwrotka — rytmiczne staccato + przeskok po progach
  const VERSE_BARS = [
    {
      drums: DRUMS_VERSE,
      chords: [[0, 40, 4], [6, 40, 4], [12, 43, 4]],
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
      drums: DRUMS_VERSE,
      chords: [[0, 45, 6], [8, 43, 4], [12, 42, 4]],
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,31,2],[10,31,2],[12,30,2],[14,30,2]],
      lead: [
        [0, 69, 2, [2]],
        [2, 71, 2, [3]],
        [4, 69, 2, [2]],
        [6, 67, 2, [1]],
        [8, 67, 3, [1]],
        [12, 66, 3, [0]]
      ]
    },
    {
      drums: DRUMS_VERSE,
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
      chords: [[0, 48, 8], [8, 50, 8]], // C5 -> D5
      bass: [[0,36,2],[2,36,2],[4,36,2],[6,36,2],[8,38,2],[10,38,2],[12,38,2],[14,38,2]],
      lead: [
        [0, 72, 3, [3], true],
        [4, 71, 3, [2], true],
        [8, 74, 4, [4], true],
        [12, 76, 4, [3, 4], true]
      ]
    }
  ];

  // Refren — mocne akordy, długie nuty i chwytliwa melodia
  const CHORUS_BARS = [
    {
      drums: DRUMS_CHORUS,
      chords: [[0, 40, 8], [8, 43, 8]], // E5 -> G5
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
      chords: [[0, 50, 8], [8, 45, 8]], // D5 -> A5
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
      chords: [[0, 48, 8], [8, 43, 8]], // C5 -> G5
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
      chords: [[0, 45, 8], [8, 47, 8]], // A5 -> B5
      bass: [[0,33,2],[2,33,2],[4,33,2],[6,33,2],[8,35,2],[10,35,2],[12,35,4]],
      lead: [
        [0, 69, 4, [1]],
        [4, 71, 4, [2]],
        [8, 74, 3, [3]],
        [12, 76, 4, [2, 4]]
      ]
    }
  ];

  // Solówka gitarowa — szybkie biegi po wszystkich 5 progach (ze Star Power!)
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
        [8, 76, 8, [0, 4]] // Finałowy długi power-chord!
      ]
    }
  ];

  // Zakończenie (Outro — 2 takty)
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
      drums: { kick: 'X...............', snare: '................', hat: '................', crash: 'X...............' },
      chords: [[0, 40, 14]],
      bass: [[0, 28, 14]],
      lead: [
        [0, 64, 12, [0, 4]]
      ]
    }
  ];

  const TEST_TRACK = {
    id: 'voltage_breaker_test',
    title: 'Voltage Breaker (Track Testowy)',
    artist: 'FretStorm Script Synth',
    genre: 'Cyber Rock / Synth Metal',
    bpm: 136,
    leadIn: 2.0,
    tone: {
      leadWave: 'sawtooth',
      leadDrive: 135,
      leadCutoff: 3100,
      rhythmDrive: 110,
      rhythmCutoff: 2100,
      bassWave: 'triangle',
      padLevel: 0.14
    },
    // Pełna struktura utworu: Intro (4) + Zwrotka (4) + Refren (4) + Solówka (4) + Refren (4) + Outro (2) = 22 takty (~41 s)
    bars: [
      ...INTRO_BARS,
      ...VERSE_BARS,
      ...CHORUS_BARS,
      ...SOLO_BARS,
      ...CHORUS_BARS,
      ...OUTRO_BARS
    ]
  };

  if (typeof window.registerFretstormTrack === 'function') {
    window.registerFretstormTrack(TEST_TRACK);
  } else {
    window.FRETSTORM_TRACK_QUEUE.push(TEST_TRACK);
  }
})();
