module.exports = (L, a) => {
  const {C, ground, skyline, flag, doc, stamp, gavel, bars, sprout, crane, clouds, arrow} = L;
  return {
    sun: [1080, 120, 50],
    top: '#F7F1E6', bot: '#EBDCC2',
    body: clouds([[640, 110, 1.1], [900, 170, 0.8]]) + ground(470, '#C9B68A') +
      skyline('vn', 120, 470, 1.0, '#C5D0DC') + flag('vn', 520, 470, 1.0, 190) +
      doc(760, 560, 1.1, -4, 5, [1, 3]) + stamp(850, 520, 0.9) +
      bars(930, 470, 190, [0.3, 0.45, 0.62, 0.8, 1], [C.blue, C.blue, C.blue, C.teal, C.red], 220) +
      sprout(1130, 470, 1.0) + crane(430, 470, 0.9, C.red),
  };
};
