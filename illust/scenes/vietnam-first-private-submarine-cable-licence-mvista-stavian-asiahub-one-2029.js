module.exports = (L, a) => {
  const {C, hills, ground, sea, cship, rack, tower, route, signal, flag, clouds} = L;
  return {
    sun: [1080, 120, 50],
    body: hills(300) + ground(300, C.green) + sea(380, [[120, 460, 90], [380, 520, 100], [640, 480, 80], [900, 540, 90]]) +
      clouds([[560, 110, 1], [800, 150, 0.8]]) +
      tower(110, 370, 0.8) + rack(250, 340, 0.9) + rack(900, 340, 0.9) + tower(1090, 370, 0.8) +
      route([[250, 410], [575, 600], [900, 410]], C.red, false) + signal(600, 300, 40, C.gold) +
      flag('vn', 520, 150, 0.6, 100) + flag('th', 620, 150, 0.6, 100) + flag('my', 720, 150, 0.6, 100) + flag('sg', 820, 150, 0.6, 100),
  };
};
