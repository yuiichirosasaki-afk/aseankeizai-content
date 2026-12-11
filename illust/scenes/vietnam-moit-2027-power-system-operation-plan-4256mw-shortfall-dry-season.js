module.exports = (L, a) => {
  const {C, hills, ground, pylon, wire, bess, skyline, bolt} = L;
  return {
    sun: [1080, 120, 70], top: '#FBEBD0', bot: '#F2D6A8',
    body: hills(460) + ground(510) + pylon(150, 510, 1.3) + pylon(430, 510, 1.3) + wire([150, 300], [430, 300], 24) +
      bess(620, 510, 1.2) + skyline('vn', 1000, 510, 0.8, '#B4C0D4'),
  };
};
