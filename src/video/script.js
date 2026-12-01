// تقسيم الفقرة إلى جمل قصيرة، مع تمييز كلام الشخصية عن كلام الراوي
export function splitParts(text, role) {
  const parts = [];
  let quoted = false;
  text.split(/(["“”])/).forEach((chunk) => {
    if (/^["“”]$/.test(chunk)) {
      quoted = !quoted;
      return;
    }
    (chunk.match(/[^.!?…]+[.!?…]*/g) || []).forEach((s) => {
      const clean = s.trim();
      if (/[A-Za-z]/.test(clean)) parts.push({ text: clean, role: quoted ? role : undefined });
    });
  });
  return parts.length ? parts : [{ text }];
}

const NAMES = [
  ['mrshiggins', "Mrs Higgins|his mother|Higgins['’]s? mother"],
  ['mrsEH', 'Mrs Eynsford[- ]Hill'],
  ['clara', 'Clara(?: Eynsford[- ]Hill)?'],
  ['freddy', 'Freddy'],
  ['pearce', 'Mrs Pearce|the housekeeper'],
  ['alfred', "Alfred(?: Doolittle)?|Mr Doolittle|Doolittle(?=[.,])|(?:Eliza['’]s |her )father"],
  ['nepommuck', 'Nepommuck'],
  ['hostess', "the hostess|the ambassador['’]s wife"],
  ['ambassador', 'the Ambassador(?![\'’])'],
  ['maid', 'the maid|the parlour ?maid'],
  ['bystander', 'a bystander|the bystander'],
  ['pickering', 'Colonel Pickering|Pickering|the Colonel|the gentleman|the elderly gentleman'],
  ['higgins', 'Professor Higgins|Professor Henry Higgins|Henry Higgins|Higgins|Henry|the Professor|the man with the notebook|the man|the note[- ]taker'],
  ['eliza', 'Eliza(?: Doolittle)?|the flower girl|a young girl|the girl|Liza|the lady'],
];

const VERBS = 'said|says|asked|replied|cried|sighed|exclaimed|interrupted|laughed|continued|announced|murmured|called|shouted|screamed|yelled|answered|agreed|explained|insisted|urged|admitted|snapped|gasped|whispered|began|added|told';
const NAME_ALT = NAMES.map(([, n]) => n).join('|');
const idOf = (name) => NAMES.find(([, n]) => new RegExp(`^(?:${n})$`, 'i').test(name))?.[0];

export function mentioned(text) {
  const found = [];
  let rest = text;
  NAMES.forEach(([id, n]) => {
    const re = new RegExp(`\\b(?:${n})(?![A-Za-z])`, 'gi');
    if (re.test(rest)) {
      found.push(id);
      rest = rest.replace(re, ' ');
    }
  });
  return found;
}

// المتحدث يُستنتج من صيغ مثل: said Clara / Clara said
export function taggedSpeaker(text) {
  const narration = text.replace(/["“][^"”]*["”]/g, ' | ');
  const after = narration.match(new RegExp(`\\b(?:${VERBS})\\s+(${NAME_ALT})(?![A-Za-z])`, 'i'));
  if (after) return idOf(after[1]);
  const before = narration.match(new RegExp(`\\b(${NAME_ALT})(?:\\s+\\w+ly)?\\s+(?:${VERBS})\\b`, 'i'));
  if (before) return idOf(before[1]);
  const pronoun = narration.match(new RegExp(`\\b(?:(he|she)\\s+(?:${VERBS})|(?:${VERBS})\\s+(he|she))\\b`, 'i'));
  if (!pronoun) return null;
  return (pronoun[1] || pronoun[2]).toLowerCase(); // he / she
}

const FEMALES = ['eliza', 'clara', 'mrsEH', 'pearce', 'mrshiggins', 'hostess', 'maid'];

// يحدد المتحدث ومَن يظهر في المشهد لكل فقرة
export function buildTimeline(episode, scene) {
  const onStage = [];
  const recent = [];
  return episode.paragraphs.map((p, i) => {
    const hasQuote = /["“]/.test(p.en);
    let speaker = hasQuote ? scene.speakers[i] || taggedSpeaker(p.en) : null;
    if (speaker === 'he' || speaker === 'she') {
      speaker = recent.find((id) => FEMALES.includes(id) === (speaker === 'she')) || null;
    }
    if (speaker === 'narrator') speaker = null;
    const narration = p.en.replace(/["“][^"”]*["”]/g, ' ');
    // والدة هيغينز لا تظهر قبل الفصل السابع
    const present = mentioned(narration).filter((id) => id !== 'mrshiggins' || episode.num >= 7);
    if (speaker && speaker !== 'all') present.unshift(speaker);
    [...present].reverse().forEach((id) => {
      const at = recent.indexOf(id);
      if (at !== -1) recent.splice(at, 1);
      recent.unshift(id);
    });
    present.forEach((id) => { if (!onStage.includes(id)) onStage.push(id); });
    // لا يظهر على المسرح أكثر من خمس شخصيات
    while (onStage.length > 5) {
      const oldest = [...onStage].sort((a, b) => recent.indexOf(b) - recent.indexOf(a))[0];
      onStage.splice(onStage.indexOf(oldest), 1);
    }
    return { speaker, cast: [...onStage] };
  });
}
