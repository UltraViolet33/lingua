
const pronunciations = {
  '아': 'a',
  '어': 'eo',
  '오': 'o',
  '우': 'u',
  '으': 'eu',
  '이': 'i',
};

const repetitions = 10;

// Génération automatique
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
