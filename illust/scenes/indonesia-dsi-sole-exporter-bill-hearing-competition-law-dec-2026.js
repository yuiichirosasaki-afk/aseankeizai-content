module.exports = (L, a) => {
  const {C, ground, sea, cship, crane, doc, gavel, flag, parcel} = L;
  return {
    sun: [1090, 120, 44],
    body: sea(430, [[120, 470, 90], [520, 500, 110]]) + cship(300, 440, 1.3, 1) + crane(640, 440, 1.2, C.gold) +
      ground(520) + parcel(760, 520, 0.9, C.red) + doc(900, 520, 1.0, -6, 5, [1]) + gavel(1030, 520, 1.0) + flag('id', 130, 330, 0.9, 170),
  };
};
