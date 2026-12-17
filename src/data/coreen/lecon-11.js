
const words = [
  // ㅒ
  { syllable: '얘기', pronunciation: 'yaegi' },

  // ㅖ
  { syllable: '예의', pronunciation: 'yeui' },
  { syllable: '예배', pronunciation: 'yebae' },
  { syllable: '예술', pronunciation: 'yesul' },
  { syllable: '예외', pronunciation: 'yeoe' },
  { syllable: '예고', pronunciation: 'yego' },
  { syllable: '예시', pronunciation: 'yesi' },
  { syllable: '예비', pronunciation: 'yebi' },
  { syllable: '예우', pronunciation: 'yeu' },
  { syllable: '예후', pronunciation: 'yehu' },

  // ㅘ
  { syllable: '과자', pronunciation: 'gwaja' },
  { syllable: '과거', pronunciation: 'gwageo' },
  { syllable: '과외', pronunciation: 'gwaoe' },
  { syllable: '과오', pronunciation: 'gwao' },
  { syllable: '과유', pronunciation: 'gwayu' },
  { syllable: '화가', pronunciation: 'hwaga' },
  { syllable: '화분', pronunciation: 'hwabun' },
  { syllable: '화제', pronunciation: 'hwaje' },
  { syllable: '화해', pronunciation: 'hwahae' },
  { syllable: '화폐', pronunciation: 'hwapye' },
  { syllable: '화요', pronunciation: 'hwayo' },
  { syllable: '화유', pronunciation: 'hwayu' },
  { syllable: '좌우', pronunciation: 'jwau' },
  { syllable: '좌석', pronunciation: 'jwaseok' },

  // ㅝ
  { syllable: '워요', pronunciation: 'woyo' },
  { syllable: '워낙', pronunciation: 'wonak' },
  { syllable: '줘요', pronunciation: 'jwoyo' },
  { syllable: '둬요', pronunciation: 'dwoyo' },
  { syllable: '추워', pronunciation: 'chuweo' },
  { syllable: '더워', pronunciation: 'deowo' },
  { syllable: '누워', pronunciation: 'nuwo' },
  { syllable: '주워', pronunciation: 'juwo' },
  { syllable: '바꿔', pronunciation: 'bakkwo' },
  { syllable: '사워', pronunciation: 'sawo' },
  { syllable: '타워', pronunciation: 'tawo' },
  { syllable: '파워', pronunciation: 'pawo' },

  // Autres combinaisons utiles
  { syllable: '야유', pronunciation: 'yayu' },
  { syllable: '야오', pronunciation: 'yao' },
  { syllable: '여우', pronunciation: 'yeou' },
  { syllable: '여유', pronunciation: 'yeoyu' },
  { syllable: '요요', pronunciation: 'yoyo' },
  { syllable: '유아', pronunciation: 'yua' },
  { syllable: '유우', pronunciation: 'yuu' },
  { syllable: '우유', pronunciation: 'uyu' },
  { syllable: '오이', pronunciation: 'oi' },
  { syllable: '아이', pronunciation: 'ai' },
  { syllable: '아야', pronunciation: 'aya' },
  { syllable: '우아', pronunciation: 'ua' },
  { syllable: '이야', pronunciation: 'iya' },
  { syllable: '오야', pronunciation: 'oya' },
  { syllable: '유예', pronunciation: 'yuye' },
  { syllable: '예예', pronunciation: 'yeye' },
  { syllable: '야예', pronunciation: 'yaye' },
  { syllable: '여야', pronunciation: 'yeoya' },
  { syllable: '요야', pronunciation: 'yoya' },
  { syllable: '유야', pronunciation: 'yuya' },
  { syllable: '와요', pronunciation: 'wayo' },
  { syllable: '와우', pronunciation: 'wau' },
  { syllable: '우와', pronunciation: 'uwa' },
  { syllable: '워요', pronunciation: 'woyo' },
  { syllable: '웨요', pronunciation: 'weyo' },
];

export const syllables = [...words];

for (let i = syllables.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [syllables[i], syllables[j]] = [syllables[j], syllables[i]];
}
