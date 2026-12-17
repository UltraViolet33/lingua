
const pronunciations = {
  // ㄱ
  '가': 'ga',
  '거': 'geo',
  '고': 'go',
  '구': 'gu',
  '그': 'geu',
  '기': 'gi',

  // ㄴ
  '나': 'na',
  '너': 'neo',
  '노': 'no',
  '누': 'nu',
  '느': 'neu',
  '니': 'ni',

  // ㄷ
  '다': 'da',
  '더': 'deo',
  '도': 'do',
  '두': 'du',
  '드': 'deu',
  '디': 'di',

  // ㄹ
  '라': 'ra',
  '러': 'reo',
  '로': 'ro',
  '루': 'ru',
  '르': 'reu',
  '리': 'ri',

  // ㅁ
  '마': 'ma',
  '머': 'meo',
  '모': 'mo',
  '무': 'mu',
  '므': 'meu',
  '미': 'mi',

  // ㅂ
  '바': 'ba',
  '버': 'beo',
  '보': 'bo',
  '부': 'bu',
  '브': 'beu',
  '비': 'bi',

  // ㅅ
  '사': 'sa',
  '서': 'seo',
  '소': 'so',
  '수': 'su',
  '스': 'seu',
  '시': 'shi',

  // ㅇ
  '아': 'a',
  '어': 'eo',
  '오': 'o',
  '우': 'u',
  '으': 'eu',
  '이': 'i',
};

const repetitions = 1;
const extraRepetitions = 12;

const entries = Object.entries(pronunciations);

const syllables = entries.flatMap(
  ([syllable, pronunciation], index) =>
    Array.from(
      {
        length:
          repetitions +
          (index >= entries.length - extraRepetitions ? 1 : 0),
      },
      () => ({ syllable, pronunciation })
    )
);

// Mélange aléatoire (Fisher-Yates)
for (let i = syllables.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [syllables[i], syllables[j]] = [syllables[j], syllables[i]];
}

export { syllables };
