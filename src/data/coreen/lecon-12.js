
const words = [
  // ㅙ
  { syllable: '왜요', pronunciation: 'waeyo' },
  { syllable: '왜가', pronunciation: 'waega' },

  // ㅚ
  { syllable: '외가', pronunciation: 'oega' },
  { syllable: '외교', pronunciation: 'oegyo' },
  { syllable: '외모', pronunciation: 'oemo' },
  { syllable: '외래', pronunciation: 'oerae' },
  { syllable: '외제', pronunciation: 'oeje' },
  { syllable: '외부', pronunciation: 'oebu' },
  { syllable: '외화', pronunciation: 'oehwa' },
  { syllable: '외유', pronunciation: 'oeyu' },
  { syllable: '외과', pronunciation: 'oegwa' },
  { syllable: '외우', pronunciation: 'oeu' },

  // ㅞ
  { syllable: '웨이', pronunciation: 'wei' },
  { syllable: '웨딩', pronunciation: 'weding' },
  { syllable: '웨하', pronunciation: 'weha' },

  // ㅟ
  { syllable: '귀가', pronunciation: 'gwiga' },
  { syllable: '귀리', pronunciation: 'gwiri' },
  { syllable: '귀부', pronunciation: 'gwibu' },
  { syllable: '귀여', pronunciation: 'gwiyeo' },
  { syllable: '위치', pronunciation: 'wichi' },
  { syllable: '위주', pronunciation: 'wiju' },
  { syllable: '위로', pronunciation: 'wiro' },
  { syllable: '위기', pronunciation: 'wigi' },
  { syllable: '위해', pronunciation: 'wihae' },
  { syllable: '위화', pronunciation: 'wihwa' },
  { syllable: '뒤로', pronunciation: 'dwiro' },
  { syllable: '뒤에', pronunciation: 'dwie' },
  { syllable: '쥐가', pronunciation: 'jwi-ga' },
  { syllable: '쉬어', pronunciation: 'swieo' },

  // ㅢ
  { syllable: '의사', pronunciation: 'uisa' },
  { syllable: '의자', pronunciation: 'uija' },
  { syllable: '의의', pronunciation: 'uiui' },
  { syllable: '의외', pronunciation: 'uioe' },
  { syllable: '의미', pronunciation: 'uimi' },
  { syllable: '의무', pronunciation: 'uimu' },
  { syllable: '의논', pronunciation: 'uinon' },
  { syllable: '의례', pronunciation: 'uirye' },
  { syllable: '의리', pronunciation: 'uiri' },
  { syllable: '의아', pronunciation: 'uia' },
];

export const syllables = [...words];

for (let i = syllables.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [syllables[i], syllables[j]] = [syllables[j], syllables[i]];
}
