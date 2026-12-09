module.exports = (L, a) => {
  const {C, floor, skyline, bulb, person, merge, bank} = L;
  return {
    sun: [1100, 120, 44],
    body: skyline('sg', 980, 540, 0.8, '#CBD5E1') + floor(540) +
      person(120, 540, 1, C.navy) + person(190, 540, 0.95, C.gold) + bulb(300, 525, 1.1) +
      merge([360, 400], [360, 500], [540, 450], C.navy) +
      bank(670, 540, 0.75),
  };
};
