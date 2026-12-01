// 東ジャワ沖の洋上プラットフォームと貯蔵船、権益40%を示す円グラフ
module.exports = (L, a) => {
  const {C, sea, flag, pie, clouds, g} = L;
  const platform = g(0, 0, 1,
    `<g fill="${C.navy}"><rect x="360" y="330" width="180" height="22"/><rect x="380" y="290" width="60" height="40"/><rect x="460" y="304" width="50" height="26" fill="#5B6B85"/>` +
    `<rect x="392" y="352" width="10" height="150"/><rect x="498" y="352" width="10" height="150"/><path d="M402 380 L498 440 M498 380 L402 440" stroke="${C.navy}" stroke-width="5" fill="none"/>` +
    `<rect x="420" y="240" width="8" height="50"/><path d="M424 240 C440 220 440 200 424 186" stroke="${C.red}" stroke-width="5" fill="none"/></g>`);
  const fso = g(0, 0, 1,
    `<path d="M600 500 L860 500 L836 540 L624 540 Z" fill="${C.navy}"/><rect x="640" y="468" width="140" height="32" fill="#8A97B3"/><rect x="800" y="456" width="34" height="44" fill="#F7F4EE"/><rect x="808" y="444" width="8" height="12" fill="${C.red}"/>` +
    `<path d="M520 470 Q560 500 610 500" stroke="${C.gold}" stroke-width="4" fill="none" stroke-dasharray="6 6"/>`);
  return {
    sun: [1060, 130, 56],
    top: '#F7F1E6', bot: '#EBDCC2',
    body: clouds([[220, 150, 1], [780, 190, 0.8]]) + sea(470, [[120, 560, 80], [300, 600, 70], [920, 580, 90], [1080, 610, 70]]) + platform + fso +
      pie(1020, 330, 100, 0.4, C.red) + flag('id', 960, 480, 0.9, 130)
  };
};
