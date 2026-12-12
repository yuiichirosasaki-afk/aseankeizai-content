module.exports = (L, a) => {
  const {C, floor, skyline, person, coins, bars, arrow} = L;
  return {
    sun: [1090, 130, 46],
    body: skyline('sg', 960, 530, 0.85, '#CBD5E1') + floor(530) +
      person(120, 530, 1.1, C.navy, '#FFFFFF') + person(200, 530, 1.0, '#5B6B85', '#FFFFFF') + person(280, 530, 1.1, C.red) +
      coins(400, 530, 5, 0.9) + bars(490, 530, 240, [0.4, 0.5, 0.62, 0.8], [C.navy, C.navy, C.navy, C.red], 260) +
      arrow(450, 200, 0.6, 'up', C.red),
  };
};
