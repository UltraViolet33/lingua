const pattern = ['아', '어', '어', '아', '어', '아'];

export const syllables = Array.from({ length: 60 }, (_, index) => {
  const syllable = pattern[index % pattern.length];

  return {
    syllable,
    pronunciation: syllable === '아' ? 'a' : 'eo',
  };
});
