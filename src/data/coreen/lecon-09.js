const pronunciations = {
  // ㅇ
  '애': 'ae',
  '에': 'e',

  // ㄱ
  '개': 'gae',
  '게': 'ge',

  // ㄴ
  '내': 'nae',
  '네': 'ne',

  // ㄷ
  '대': 'dae',
  '데': 'de',

  // ㄹ
  '래': 'rae',
  '레': 're',

  // ㅁ
  '매': 'mae',
  '메': 'me',

  // ㅂ
  '배': 'bae',
  '베': 'be',

  // ㅅ
  '새': 'sae',
  '세': 'se',

  // ㅈ
  '재': 'jae',
  '제': 'je',

  // ㅎ
  '해': 'hae',
  '헤': 'he',
};

const repetitions = 3;

const syllables = Object.entries(pronunciations).flatMap(
  ([syllable, pronunciation]) =>
    Array.from({ length: repetitions }, () => ({
      syllable,
      pronunciation,
    }))
);

// Mélange aléatoire (Fisher-Yates)
for (let i = syllables.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [syllables[i], syllables[j]] = [syllables[j], syllables[i]];
}

export { syllables };