module.exports = (L, a) => {
  const {C, ground, hills, clouds, factory, bars, flag, doc, stamp, coins, crane, skyline} = L;
  // 地面 y=520。工場2棟(幅約160)、棒グラフ(増加)、書類。
  return {
    sun: [1060, 130, 50],
    body: hills(480, '#A8B9C9') + ground(520, C.green) + clouds([[600, 100, 1], [880, 170, 0.8]]) +
      factory(70, 520, 1.2, '#E9B44C') + factory(300, 520, 1, '#E9B44C') +
      factory(520, 520, 0.8, '#E9B44C') +
      bars(700, 520, 260, [0.25, 0.4, 0.62, 0.95], [C.navy, C.navy, C.blue, C.red], 240) +
      coins(1080, 520, 5, 0.9) + flag('id', 1000, 260, 0.9, (520 - 260) / 0.9),
  };
};
