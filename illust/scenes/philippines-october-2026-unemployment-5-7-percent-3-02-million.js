module.exports = (L, a) => {
  const {C, hills, ground, skyline, flag, person, bars, clouds, shop} = L;
  return {
    sun: [1090, 130, 44],
    body: hills(450, '#B8C6D3') + ground(450, C.green) + clouds([[640, 160, 1]]) +
      skyline('ph', 900, 450, 1.0) +
      flag('ph', 470, 250, 1, 200) +
      person(110, 560, 1.1, C.navy) + person(190, 560, 1.1, C.teal) + person(270, 560, 1.1, C.gold) +
      person(350, 560, 1.1, C.blue) +
      bars(520, 570, 140, [0.45, 0.5, 0.58], [C.gray, C.gray, C.red], 200) +
      person(820, 595, 1.1, C.red) + person(900, 595, 1.1, C.navy) + person(980, 595, 1.1, C.teal),
  };
};
