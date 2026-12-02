module.exports = (L, a) => ({
  sun: [1090, 130, 48],
  body: L.skyline('ph', 1000, 540, 1, '#CBD5E1') + L.floor(540) +
    L.board(110, 130, 560, 300, [0.78, 0.6, 0.3, 0.46, 0.58], L.C.navy) +
    L.arrow(730, 250, 0.6, 'down', L.C.red) +
    L.thermo(840, 520, 1, 0.88) +
    L.flag('ph', 940, 280, 0.9, false),
});
