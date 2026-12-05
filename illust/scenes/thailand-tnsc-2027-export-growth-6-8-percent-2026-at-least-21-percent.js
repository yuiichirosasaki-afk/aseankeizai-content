module.exports = (L, a) => {
  const {C, clouds, sea, ground, cship, crane, parcel, board, flag, arrow} = L;
  return {
    sun: [1060, 130, 56],
    body: clouds([[700, 130, 1], [900, 200, 0.7]]) + sea(400, [[120, 450, 120], [520, 470, 140], [900, 440, 120]]) + ground(500, '#D9CBB0') +
      cship(300, 420, 0.9, 1) + crane(600, 500, 1.5, C.red) + crane(710, 500, 1.5, C.navy) +
      parcel(520, 560, 0.9, C.gold) + parcel(580, 560, 0.9, C.red) +
      board(840, 230, 260, 170, [0.15, 0.3, 0.7, 0.95, 0.6, 0.55], C.navy, {dash: [0.5, 0.45], dcol: C.red}) + flag('th', 1130, 330, 0.7, 150),
  };
};
