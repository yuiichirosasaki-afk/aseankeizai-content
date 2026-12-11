module.exports = (L, a) => {
  const {C, floor, skyline, doc, stamp, crane, parcel, plane, clouds} = L;
  return {
    sun: [1090, 130, 44],
    body: clouds([[700, 150, 1], [330, 190, 0.8]]) + plane(900, 250, 1) + skyline('sg', 190, 540, 1.0, '#CBD5E1') + floor(540) +
      doc(560, 510, 1.1, -5, 6, [1]) + stamp(740, 506, 1.0) + crane(900, 540, 1.3) + parcel(1030, 520, 1.0) + parcel(1110, 520, 1.0),
  };
};
