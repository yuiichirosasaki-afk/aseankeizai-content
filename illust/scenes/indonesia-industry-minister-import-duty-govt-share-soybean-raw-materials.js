module.exports = (L, a) => {
  const {C, ground, hills, clouds, factory, parcel, doc, stamp, cship, sea, tag, arrow, flag, stall, person} = L;
  // 地面 y=520。工場、段ボール(輸入原料)、書類と承認印、屋台(豆腐・テンペ)、人物。
  return {
    sun: [1060, 120, 50],
    body: hills(470, '#A8B9C9') + ground(520, C.green) + clouds([[640, 100, 1], [860, 170, 0.8]]) +
      factory(90, 520, 1.2, '#E9B44C') +
      parcel(380, 520, 1) + parcel(460, 522, 1.1, '#B9855A') + parcel(425, 470, 0.9) +
      doc(640, 493, 0.9, -5, 5, [1]) + stamp(720, 420, 0.8) +
      stall(900, 520, 1, C.red) + person(1040, 520, 0.9, C.navy) +
      flag('id', 800, 220, 0.9, (520 - 220) / 0.9),
  };
};
