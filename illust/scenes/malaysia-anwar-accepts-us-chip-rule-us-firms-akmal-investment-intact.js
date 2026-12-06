module.exports = (L, a) => {
  const {C, skyline, floor, chip, rack, flag, barrier, doc, stamp, coins} = L;
  return {
    body: skyline('my', 200, 530, 0.95, '#CBD5E1') + floor(530) + rack(480, 530, 1.1) + rack(570, 530, 1.1) +
      chip(760, 400, 1.2) + flag('us', 700, 250, 0.7, 70) + flag('my', 830, 250, 0.7, 70) +
      doc(1080, 510, 0.8, -4, 5) + stamp(1090, 450, 0.7) + coins(380, 530, 3, 0.8),
  };
};
