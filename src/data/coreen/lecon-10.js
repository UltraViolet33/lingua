
const words = [
  { syllable: '야구', pronunciation: 'yagu' },
  { syllable: '야유', pronunciation: 'yayu' },
  { syllable: '야자', pronunciation: 'yaja' },
  { syllable: '야수', pronunciation: 'yasu' },

  { syllable: '여자', pronunciation: 'yeoja' },
  { syllable: '여우', pronunciation: 'yeou' },
  { syllable: '여유', pronunciation: 'yeoyu' },
  { syllable: '여야', pronunciation: 'yeoya' },
  { syllable: '여로', pronunciation: 'yeoro' },
  { syllable: '여사', pronunciation: 'yeosa' },

  { syllable: '요리', pronunciation: 'yori' },
  { syllable: '요가', pronunciation: 'yoga' },
  { syllable: '요요', pronunciation: 'yoyo' },
  { syllable: '요지', pronunciation: 'yoji' },
  { syllable: '요새', pronunciation: 'yosae' },

  { syllable: '유리', pronunciation: 'yuri' },
  { syllable: '유자', pronunciation: 'yuja' },
  { syllable: '유모', pronunciation: 'yumo' },
  { syllable: '유도', pronunciation: 'yudo' },
  { syllable: '유아', pronunciation: 'yua' },
  { syllable: '유교', pronunciation: 'yugyo' },
  { syllable: '유사', pronunciation: 'yusa' },
  { syllable: '유료', pronunciation: 'yuryo' },
  { syllable: '유효', pronunciation: 'yuhyo' },

  { syllable: '규모', pronunciation: 'gyumo' },
  { syllable: '규제', pronunciation: 'gyuje' },
  { syllable: '규수', pronunciation: 'gyusu' },

  { syllable: '교사', pronunciation: 'gyosa' },
  { syllable: '교류', pronunciation: 'gyoryu' },
  { syllable: '교재', pronunciation: 'gyojae' },
  { syllable: '교제', pronunciation: 'gyoje' },
  { syllable: '교회', pronunciation: 'gyohoe' },
  { syllable: '교우', pronunciation: 'gyou' },

  { syllable: '주요', pronunciation: 'juyo' },
  { syllable: '주유', pronunciation: 'juyu' },

  { syllable: '수요', pronunciation: 'suyo' },
  { syllable: '수유', pronunciation: 'suyu' },
  { syllable: '수리', pronunciation: 'suri' },
  { syllable: '수사', pronunciation: 'susa' },
  { syllable: '수지', pronunciation: 'suji' },

  { syllable: '우주', pronunciation: 'uju' },
  { syllable: '우유', pronunciation: 'uyu' },
  { syllable: '이유', pronunciation: 'iyu' },
  { syllable: '자유', pronunciation: 'jayu' },
  { syllable: '부유', pronunciation: 'buyu' },
];

// Mélange aléatoire des mots
export const syllables = [...words];

for (let i = syllables.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [syllables[i], syllables[j]] = [syllables[j], syllables[i]];
}
