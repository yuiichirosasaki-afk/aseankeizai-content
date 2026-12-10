module.exports = (L, a) => {
  const {C, floor, skyline, factory, chip, person} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + skyline('sg', 940, 540, 0.9, '#CBD5E1') +
      factory(100, 540, 1.3, '#E9B44C') +
      person(375, 540, 1, C.navy, C.gold) +
      chip(510, 454, 1.0) + chip(672, 488, 0.6, C.blue),
  };
};
