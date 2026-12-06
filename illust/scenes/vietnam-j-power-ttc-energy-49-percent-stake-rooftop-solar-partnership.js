module.exports = (L, a) => {
  const {C, hills, ground, factory, solar, bess, flag, pylon, wire, blocks} = L;
  return {
    sun: [1070, 130, 50],
    body: hills(470, '#A8B9C9') + ground(470, C.green) +
      factory(90, 540, 1.3, '#BFE3C9') + factory(340, 545, 1.1, '#BFE3C9') +
      solar(560, 520, 170) + solar(760, 526, 150) + solar(540, 570, 190) + solar(760, 574, 170) +
      bess(960, 552, 0.9) + pylon(1110, 560, 0.8) + flag('vn', 980, 300, 1, 180),
  };
};
