module.exports = (L, a) => {
  const {C, skyline, floor, bank, factory, shop, stamp, flag, barrier, merge, route, coins} = L;
  return {
    sun: [1090, 120, 48],
    body: skyline('id', 1040, 540, 1.0, '#CBD5E1') + floor(540) +
      bank(210, 540, 1.3) +
      factory(430, 540, 0.55, '#9CA3AF') + factory(540, 540, 0.55, '#9CA3AF') + factory(650, 540, 0.55, '#9CA3AF') +
      shop(780, 540, 0.8, C.navy) + shop(880, 540, 0.8, C.navy) +
      stamp(560, 300, 1.0) + barrier(400, 560, 300),
  };
};
