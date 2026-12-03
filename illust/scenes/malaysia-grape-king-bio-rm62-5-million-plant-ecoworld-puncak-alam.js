module.exports = (L, a) => {
  const {C, hills, ground, factory, parcel, sprout, flag, blocks, clouds} = L;
  return {
    sun: [1060, 140, 56],
    top: '#F7F1E6', bot: '#EBDCC2',
    body: hills(470) + ground(470) + clouds([[640, 150, 1], [860, 210, 0.8]]) +
      blocks(820, 470, [[0, 70, 150], [90, 80, 200], [190, 70, 120]], '#CBD5E1') +
      factory(120, 520, 1.5) + factory(430, 520, 1.1) +
      parcel(640, 530, 1.0, C.gold) + parcel(700, 530, 0.8, C.gold) + parcel(670, 495, 0.8, C.gold) +
      sprout(960, 530, 1.3) + flag('my', 1090, 330, 0.9, 190),
  };
};
