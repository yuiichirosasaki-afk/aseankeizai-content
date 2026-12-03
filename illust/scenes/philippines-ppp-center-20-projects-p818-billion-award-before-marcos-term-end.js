module.exports = (L, a) => {
  const {C, ground, hills, track, train, crane, blocks, flag, doc} = L;
  return {
    sun: [1090, 120, 44],
    body: hills(450) + ground(500) + track(500) + train(420, 495, 1.3, 3) +
      crane(760, 495, 1.2, C.gold) + blocks(900, 500, [[0, 60, 150], [70, 60, 200], [140, 60, 120]], '#CBD5E1') +
      doc(160, 520, 1.0, -5, 5, [0]) + flag('ph', 1110, 330, 0.9, 170),
  };
};
