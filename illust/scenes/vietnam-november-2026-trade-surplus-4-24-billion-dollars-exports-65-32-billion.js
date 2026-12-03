module.exports = (L, a) => {
  const {C, ground, sea, cship, crane, parcel, bars, flag} = L;
  return {
    sun: [1090, 120, 44],
    body: sea(430, [[100, 470, 90], [480, 500, 110]]) + cship(280, 440, 1.4, 1) + crane(620, 440, 1.2, C.gold) +
      ground(520) + parcel(740, 520, 0.9, C.red) + parcel(800, 520, 0.9, C.navy) +
      bars(900, 520, 160, [0.9, 0.78, 0.2], [C.navy, C.blue, C.gold], 200) + flag('vn', 130, 330, 0.9, 170),
  };
};
