module.exports = (L, a) => {
  const {C, hills, ground, sprout, stall, factory, parcel, person} = L;
  return {
    sun: [1060, 130, 50],
    body: hills(480, '#A8B9C9') + ground(480, C.green) +
      sprout(120, 520, 1.4) + stall(330, 560, 0.9, C.red) + factory(520, 540, 1.4, '#E9B44C') +
      parcel(840, 545, 1.1) + parcel(930, 548, 0.9, '#D8B27C') + person(1070, 555, 1, C.navy),
  };
};
