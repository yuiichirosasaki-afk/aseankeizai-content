module.exports = (L, a) => {
  const {C, g, hills, ground, bars, doc, skyline, clouds} = L;
  const pile = g(200, 500, 1.0, `<path d="M-150 0 L-112 -58 L-64 -104 L-14 -150 L32 -122 L74 -88 L122 -40 L160 0 Z" fill="#3B4350"/><path d="M-64 -104 L-14 -150 L32 -122 L-4 -70 Z" fill="#4D5666"/><path d="M-112 -58 L-64 -104 L-40 -40 Z" fill="#2E3541"/><g fill="#5B6678"><circle cx="-90" cy="-18" r="9"/><circle cx="-40" cy="-24" r="11"/><circle cx="30" cy="-30" r="10"/><circle cx="92" cy="-14" r="9"/><circle cx="-8" cy="-84" r="8"/></g>`);
  return {
    sun: [1090, 130, 44],
    body: hills(450) + ground(500, '#B8A98A') + clouds([[640, 150, 1.1], [860, 110, 0.9]]) + pile +
      bars(430, 500, 200, [1, 0.5], [C.gray, C.navy], 230) +
      doc(735, 476, 0.8, 0, 5) + skyline("id", 1000, 500, 0.9, '#CBD5E1'),
  };
};
