module.exports = (L, a) => {
  const {C, sea, clouds, crane, parcel, flag, cship, arrow} = L;
  return {
    sun: [1070, 130, 50],
    body: clouds([[620, 150, 1], [900, 260, 0.8]]) + sea(440, [[560, 520, 70], [700, 600, 80], [1000, 600, 90], [1120, 520, 60]]) +
      `<rect x="0" y="440" width="500" height="190" fill="#C2A77E"/><rect x="0" y="440" width="500" height="12" fill="#9E8562"/>` +
      crane(140, 440, 1.1) + parcel(250, 418, 0.8) + parcel(330, 418, 0.8) +
      flag('ph', 410, 290, 0.9, (440 - 290) / 0.9) +
      cship(860, 505, 0.8, -1) + arrow(820, 250, 0.7, 'up', C.red),
  };
};
