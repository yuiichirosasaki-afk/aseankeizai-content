module.exports = (L, a) => {
  const {C, clouds, ground, skyline, blocks, crane, train, track, doc, stamp, coins, flag, bars} = L;
  return {
    sun: [1060, 130, 50],
    body: clouds([[600, 110, 1.0], [880, 170, 0.8]]) + ground(470, '#C9B68A') +
      skyline('sg', 120, 470, 0.9, '#C5D0DC') +
      blocks(430, 470, [[0, 70, 190, '#D7DEE7'], [90, 90, 260, '#C5D0DC'], [200, 70, 150, '#D7DEE7'], [290, 80, 220, '#C5D0DC']], '#C5D0DC') +
      crane(760, 470, 1.0, C.red) + crane(900, 470, 0.8, C.gold) +
      track(560) + train(720, 560, 0.8, 2) +
      doc(160, 590, 0.9, -5, 4) + stamp(235, 540, 0.8) + coins(620, 470, 6, 1.0) +
      flag("sg", 1060, 330, 0.8, 140),
  };
};
