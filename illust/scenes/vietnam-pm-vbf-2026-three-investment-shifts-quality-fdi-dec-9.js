module.exports = (L, a) => {
  const {C, floor, factory, flag, doc, person, skyline} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + factory(80, 540, 1.1, '#BFE3C9') +
      flag('vn', 310, 320, 0.9, (540 - 320) / 0.9) +
      doc(560, 505, 1.0, -3, 6, [1, 4]) +
      person(690, 540, 1, C.navy) + person(745, 540, 1, C.teal) +
      skyline('vn', 1000, 540, 0.85, '#D3DBE5'),
  };
};
