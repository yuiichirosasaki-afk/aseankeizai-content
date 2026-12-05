module.exports = (L, a) => ({
  sun: [1060, 140, 60],
  top: '#F7F1E6', bot: '#EBDCC2',
  body: L.clouds([[700, 130, 1], [300, 200, 0.8]]) + L.ground(470) + L.skyline('sg', 120, 470, 1.1) +
        L.plane(880, 200, 1.2) + L.track(540) + L.train(380, 540, 1.1, 3),
});
