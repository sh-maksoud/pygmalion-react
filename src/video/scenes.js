// إعدادات مشهد كل فصل. فقرات المتحدث غير المذكور صراحةً تُحدَّد في speakers (رقم الفقرة يبدأ من 0)
const spk = (map) => Object.entries(map).reduce((out, [id, list]) => {
  list.forEach((i) => { out[i] = id; });
  return out;
}, {});

// حركات تمثّل أحداث القصة: رقم الفصل ← { رقم الفقرة: الحدث }
export const EFFECTS = {
  1: { 4: 'umbrella', 10: 'basket', 11: 'basket', 21: 'coins' },
  2: { 2: 'coins', 4: 'startle', 22: 'coins', 23: 'coins' },
  3: { 1: 'music', 24: 'startle', 26: 'cloth', 28: 'cloth' },
  5: { 24: 'wallet', 25: 'wallet' },
  6: { 0: 'wallet' },
  8: { 15: 'laugh', 16: 'laugh' },
  10: { 0: 'music', 7: 'music' },
  11: { 19: 'ring' },
};

export const SCENES = {
  1: { bg: 'rain', eliza: 'flower', speakers: spk({ clara: [2, 18], mrsEH: [3, 15, 25], freddy: [5], eliza: [22] }) },
  2: { bg: 'rain', eliza: 'flower', speakers: spk({ higgins: [12, 18], pickering: [17], eliza: [22] }) },
  3: { bg: 'study', eliza: 'visit', speakers: spk({ pearce: [3, 5], higgins: [10, 15, 20], eliza: [17, 19, 21, 24] }) },
  4: { bg: 'study', eliza: 'visit', speakers: spk({ pickering: [1], eliza: [3], higgins: [5, 6, 8] }) },
  5: { bg: 'study', eliza: 'visit', speakers: spk({ alfred: [5, 8, 11], higgins: [25] }) },
  6: { bg: 'parlour', eliza: 'kimono', speakers: spk({ all: [7], pearce: [22] }) },
  7: { bg: 'parlour', eliza: 'day', speakers: spk({ higgins: [1, 15], eliza: [2], mrshiggins: [6, 14] }) },
  8: { bg: 'drawing', eliza: 'day', speakers: spk({ higgins: [1], narrator: [4], mrsEH: [5, 24], eliza: [16, 19], clara: [21], freddy: [27] }) },
  9: { bg: 'drawing', eliza: 'day', speakers: spk({ higgins: [1], pickering: [4], mrshiggins: [8, 19] }) },
  10: { bg: 'ball', eliza: 'gown', speakers: spk({ nepommuck: [2, 4, 6, 22], maid: [8], pickering: [10], hostess: [17], eliza: [26] }) },
  11: { bg: 'night', eliza: 'gown', speakers: spk({ higgins: [4, 10], pickering: [7] }) },
  12: { bg: 'drawing', eliza: 'day', speakers: spk({ higgins: [4, 16], maid: [12] }) },
  13: { bg: 'drawing', eliza: 'day', speakers: spk({ pickering: [6], eliza: [10, 12], higgins: [24] }) },
};
