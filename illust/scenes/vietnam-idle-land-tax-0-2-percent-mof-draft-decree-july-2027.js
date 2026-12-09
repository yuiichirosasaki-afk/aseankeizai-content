module.exports = (L, a) => {
  const {C, g, hills, ground, skyline, tag, magnifier, person, doc, stamp, palm} = L;
  const lot = g(90, 590, 1, `<path d="M0 0 L470 0 L520 -80 L50 -80 Z" fill="#D8C9A4" stroke="#8A7A58" stroke-width="4" stroke-dasharray="14 10"/>`);
  return {
    sun: [1090, 130, 44],
    body: hills(470) + ground(470) + skyline('vn', 1000, 470, 1.0, '#CBD5E1') + lot +
      tag(640, 412, 0.8, -6) + doc(850, 520, 0.8, 4, 5, [1]) + stamp(875, 440, 0.8) +
      person(600, 575, 0.9, C.navy) + magnifier(300, 520, 0.9) + palm(60, 520, 0.9),
  };
};
