// مظهر كل شخصية + نبرة صوتها
export const CAST = {
  eliza: { ar: 'إليزا', en: 'Eliza', male: false, pitch: 1.25, skin: '#f1c7a5', hair: '#5a3420', style: 'bun', top: '#2f6f8f', bottom: '#7a6a35' },
  higgins: { ar: 'البروفيسور هيغينز', en: 'Higgins', male: true, pitch: 0.95, skin: '#edbf9c', hair: '#8a5a2b', style: 'short', top: '#55643a', bottom: '#3c4529' },
  pickering: { ar: 'العقيد بيكرينغ', en: 'Pickering', male: true, pitch: 0.78, skin: '#e8b996', hair: '#cfcfcf', style: 'short', top: '#2b2b38', bottom: '#20202a', moustache: true },
  freddy: { ar: 'فريدي', en: 'Freddy', male: true, pitch: 1.12, skin: '#f0c4a2', hair: '#2a1d16', style: 'short', top: '#27364f', bottom: '#1c2638', hat: 'top' },
  clara: { ar: 'كلارا', en: 'Clara', male: false, pitch: 1.18, skin: '#f4cdb0', hair: '#9c4f22', style: 'high', top: '#3b2a33', bottom: '#2c1f27', hat: 'wide' },
  mrsEH: { ar: 'السيدة إينسفورد-هيل', en: 'Mrs Eynsford-Hill', male: false, pitch: 0.98, skin: '#ecc0a2', hair: '#8f8a86', style: 'high', top: '#6b2f7a', bottom: '#522360', hat: 'feather' },
  pearce: { ar: 'السيدة بيرس', en: 'Mrs Pearce', male: false, pitch: 0.9, skin: '#e9bda0', hair: '#a9a19a', style: 'bun', top: '#5f6270', bottom: '#4a4d59' },
  mrshiggins: { ar: 'السيدة هيغينز', en: 'Mrs Higgins', male: false, pitch: 0.92, skin: '#edc3a6', hair: '#b8b2ad', style: 'high', top: '#7a2f3d', bottom: '#5c222d' },
  alfred: { ar: 'ألفريد دوليتل', en: 'Alfred Doolittle', male: true, pitch: 0.68, skin: '#d9a47f', hair: '#8d8d8d', style: 'messy', top: '#8a7350', bottom: '#5b4126', stubble: true },
  nepommuck: { ar: 'نيبوماك', en: 'Nepommuck', male: true, pitch: 0.85, skin: '#e3b08c', hair: '#3b2414', style: 'messy', top: '#1f1f24', bottom: '#151519', moustache: 'big' },
  hostess: { ar: 'المضيفة', en: 'The hostess', male: false, pitch: 1.05, skin: '#f0c8ab', hair: '#4a2c1c', style: 'high', top: '#1f6b55', bottom: '#175141' },
  ambassador: { ar: 'السفير', en: 'The Ambassador', male: true, pitch: 0.75, skin: '#e6b693', hair: '#d9d9d9', style: 'short', top: '#16213a', bottom: '#101828', moustache: true },
  maid: { ar: 'الخادمة', en: 'The maid', male: false, pitch: 1.15, skin: '#f2caad', hair: '#6a4326', style: 'bun', top: '#23232b', bottom: '#19191f' },
  bystander: { ar: 'أحد المارة', en: 'A bystander', male: true, pitch: 1.0, skin: '#dca985', hair: '#4b3a2a', style: 'short', top: '#6a5f3a', bottom: '#4a4228', hat: 'cap' },
};

// ملابس إليزا تتغير مع أحداث القصة
export const ELIZA_LOOKS = {
  flower: { hat: 'straw', basket: true },
  visit: { hat: 'plume', top: '#3b3aa0' },
  kimono: { top: '#2147b8', bottom: '#2147b8', blossoms: true },
  day: { top: '#c9648a', bottom: '#a94d71', hat: 'wide' },
  gown: { top: '#e8e4f4', bottom: '#d6d0ea', jewels: true },
};
