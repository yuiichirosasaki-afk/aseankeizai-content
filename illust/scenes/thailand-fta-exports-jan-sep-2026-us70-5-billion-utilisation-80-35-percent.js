module.exports = (L, a) => {
  const {C, ground, hills, clouds, cship, crane, parcel, doc, stamp, sea, flag, skyline, arrow} = L;
  // 港。地面(岸壁) y=470、海 y=470 から下。クレーン・書類・段ボールは岸壁の上、船は海の上。
  return {
    sun: [1060, 120, 50],
    body: sea(470, [[60, 600, 70], [500, 610, 80], [820, 600, 70]]) + hills(380, '#A8B9C9') + ground(470, '#C2A77E', 500) + clouds([[640, 90, 1]]) +
      skyline('th', 180, 470, 0.8, '#D6C9B0') +
      crane(420, 470, 1.1) + parcel(540, 450, 1) + parcel(610, 458, 0.9, '#B9855A') +
      doc(760, 446, 0.8, -4, 4, [2]) + stamp(830, 400, 0.7) +
      cship(930, 560, 0.5, 1) +
      flag('th', 1100, 250, 0.7, (470 - 250) / 0.7),
  };
};
