module.exports = (L, a) => {
  const {C, hills, ground, factory, blocks, crane, bars, skyline, parcel, flag, cship, sea} = L;
  return {
    sun: [1060, 140, 56],
    body: hills(440) + ground(440) +
      factory(110, 520, 1.3, C.gold) + factory(330, 520, 1.1, '#F2C86B') + blocks(520, 520, [[0, 60, 120], [70, 60, 150], [140, 60, 100]], '#B8C4D6') +
      skyline('vn', 900, 520, 0.9, '#CBD5E1') +
      crane(760, 520, 0.9, C.red) + parcel(660, 520, 0.9, C.gold) + parcel(720, 520, 0.8, C.red) +
      bars(900, 600, 220, [0.5, 0.65, 0.8, 0.9], [C.gray, C.gray, C.teal, C.teal], 220) +
      flag('vn', 1100, 320, 0.8, 160),
  };
};
