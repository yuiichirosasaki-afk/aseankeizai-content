module.exports = (L, a) => {
  const {C, floor, factory, parcel, crane, flag} = L;
  return {
    sun: [1090, 130, 44],
    body: floor(540) + factory(110, 540, 1.2, '#E9B44C') + parcel(450, 512, 1.2) + parcel(540, 512, 1.2) + parcel(495, 452, 1.2) +
      crane(800, 540, 1.3) + flag('th', 1000, 350, 1, 190),
  };
};
