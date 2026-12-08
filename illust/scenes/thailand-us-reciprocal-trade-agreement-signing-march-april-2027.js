module.exports = (L, a) => {
  const {C, floor, doc, stamp, parcel, flag} = L;
  return {
    sun: [1090, 120, 42],
    body: floor(530) +
      flag('th', 130, 300, 1, 230) + flag('us', 250, 300, 1, 230) +
      doc(560, 484, 1.4, -3, 7, [2, 5]) + stamp(745, 492, 1.0) +
      parcel(850, 500, 0.9) + parcel(940, 500, 0.9) + parcel(1030, 500, 0.9),
  };
};
