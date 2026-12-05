module.exports = (L, a) => {
  const {C, ground, skyline, pylon, wire, bulb, coins, tag, flag, solar} = L;
  return {
    sun: [1090, 130, 44],
    body: ground(530) + skyline('sg', 880, 530, 1.0, '#CBD5E1') + solar(120, 540, 140) + pylon(400, 540, 1.3) +
      pylon(620, 540, 1.3) + wire([400, 300], [620, 300], 18) + bulb(520, 480, 1) + coins(740, 540, 4, 1) +
      tag(300, 450, 1, -8) + flag('id', 40, 380, 0.8, 160) + flag('sg', 1100, 380, 0.8, 160),
  };
};
