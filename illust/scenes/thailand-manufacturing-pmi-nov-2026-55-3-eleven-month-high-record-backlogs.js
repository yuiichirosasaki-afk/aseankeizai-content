module.exports = (L, a) => {
  const {C, ground, skyline, factory, parcel, bars, arrow, flag, clouds} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[650, 150, 1]]) + ground(530) + skyline('th', 920, 530, 1.0, '#CBD5E1') + factory(120, 540, 1.3, C.gold) +
      parcel(360, 540, 1, C.gold) + parcel(430, 540, 0.9, C.red) + parcel(500, 540, 1, C.gold) +
      bars(620, 530, 150, [0.6, 0.75, 0.9], [C.gray, C.gray, C.red], 200) + arrow(880, 330, 0.8, 'up', C.red) + flag('th', 1090, 360, 0.9, 170),
  };
};
