module.exports = (L, a) => {
  const {C, sea, crane, parcel, cship, safe, coins} = L;
  return {
    sun: [620, 120, 46],
    body: sea(430, [[560, 520, 60], [700, 590, 70], [840, 540, 60], [560, 610, 50]]) +
      `<rect x="0" y="400" width="480" height="62" fill="#C2A77E"/><rect x="900" y="400" width="300" height="62" fill="#B5BDCB"/>` +
      crane(330, 400, 0.85) + parcel(110, 400, 1.1) + parcel(190, 400, 0.85) + coins(420, 400, 4, 0.7) +
      safe(1000, 400, 0.9) + coins(1120, 400, 3, 0.8) + cship(700, 510, 0.7, -1),
  };
};
