
const pronunciations = {
  '가': 'ga',
  '거': 'geo',
  '고': 'go',
  '구': 'gou',
  '그': 'geu',
  '기': 'gi',

  '나': 'na',
  '너': 'neo',
  '노': 'no',
  '누': 'nou',
  '느': 'neu',
  '니': 'ni',
};

const repetitions = 5;

// Génération automatique des syllabes
const syllables = Object.entries(pronunciations).flatMap(
  ([syllable, pronunciation]) =>
    Array.from({ length: repetitions }, () => ({
      syllable,
      pronunciation,
    }))
);

// Mélange aléatoire
for (let i = syllables.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [syllables[i], syllables[j]] = [syllables[j], syllables[i]];
}

export { syllables };
