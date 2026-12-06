module.exports = (L, a) => {
  const {C, sea, floor, blocks, palm, person, bars, arrow, tag, plane, clouds, ground} = L;
  return {
    sun: [1060, 130, 50],
    top: '#F7F1E6', bot: '#EBDCC2',
    body: sea(470, [[100, 480, 120], [900, 500, 140]]) + ground(520) +
      blocks(300, 520, [[0, 110, 260], [130, 90, 200], [240, 120, 300], [380, 100, 230]], '#CBD5E1') +
      palm(210, 520, 1.1) + palm(900, 520, 1) + person(780, 520, 1, C.navy) + person(830, 520, 0.9, C.red) +
      bars(980, 520, 160, [0.4, 0.6, 0.9], [C.navy, C.navy, C.gold], 240) + arrow(1140, 260, 0.6, 'up', '#3E9C6A') + plane(640, 190, 0.9),
  };
};
