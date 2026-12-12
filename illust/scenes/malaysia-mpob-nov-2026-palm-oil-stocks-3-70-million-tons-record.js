module.exports = (L, a) => {
  const {C, sea, floor, palm, parcel, cship, arrow} = L;
  return {
    sun: [1080, 110, 46],
    body: sea(430, [[120, 470, 90], [700, 495, 100], [980, 480, 80]]) +
      floor(540) +
      palm(120, 540, 1.3) + palm(240, 540, 1.0) +
      parcel(400, 540, 0.9, C.gold) + parcel(480, 540, 0.9, C.gold) + parcel(560, 540, 0.9, C.gold) + parcel(640, 540, 0.9, C.gold) +
      parcel(440, 476, 0.9, C.gold) + parcel(520, 476, 0.9, C.gold) + parcel(600, 476, 0.9, C.gold) +
      parcel(480, 412, 0.9, C.gold) + parcel(560, 412, 0.9, C.gold) +
      cship(930, 440, 0.9, 1) +
      arrow(1110, 250, 0.7, 'down', C.red),
  };
};
