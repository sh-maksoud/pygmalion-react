import { useState } from 'react';
import { useApp } from '../context.js';
import Words from '../components/Words.jsx';

const SECTIONS = [
  { id: 'mcq', ar: 'اختر الإجابة الصحيحة', en: 'Read and choose the correct answer' },
  { id: 'complete', ar: 'أكمل (النقط)', en: 'Complete the sentences with the correct word' },
  { id: 'qa', ar: 'أجب عن الأسئلة', en: 'Read and answer the following questions' },
  { id: 'tf', ar: 'صح أم خطأ', en: 'Read and write true or false' },
];

const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const answerOf = (item) => item.en.match(/\[(.+?)\]/)[1];

function Item({ type, item, number, chapter, record, onChange }) {
  const { speech } = useApp();
  const [typed, setTyped] = useState(record?.value ?? '');
  const open = !!record;
  const display = type === 'complete' ? item.en.replace(/\[(.+?)\]/, '……') : item.en;
  const [before, after] = display.split('……');
  const sourceKey = `sheet-${chapter}-${type}-${number}`;
  const talking = speech.isPlaying && speech.source === sourceKey;
  const spoken = (type === 'complete' && !open ? display : item.en.replace(/[[\]]/g, '')).replace(/……/g, ', blank, ');

  let verdict = null;
  if (open && record.value !== undefined && record.value !== '') {
    let right;
    if (type === 'mcq') right = record.value === item.ans;
    if (type === 'tf') right = record.value === item.ans;
    if (type === 'complete') right = clean(record.value) === clean(answerOf(item));
    verdict = right;
  }
  const optionClass = (value) => {
    if (!open) return 'soft-box hover:border-royalGold';
    if (value === item.ans) return 'bg-emerald-600 text-white border-emerald-600';
    return record.value === value ? 'bg-rose-600 text-white border-rose-600' : 'soft-box';
  };

  const words = (text) => <Words text={text} ep={chapter} contextAr={item.ar} />;

  return (
    <div className="card-box p-4 space-y-3">
      <div className="flex items-start gap-2">
        <span className="w-7 h-7 shrink-0 rounded-lg bg-burgundy text-white text-xs font-extrabold flex items-center justify-center">{number}</span>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="font-en font-bold text-sm md:text-base text-left leading-relaxed" dir="ltr">
            {type === 'complete' ? (
              <>
                {words(before)}
                <input
                  className={`blank-input ${verdict === null ? '' : verdict ? 'ok' : 'no'}`}
                  value={typed}
                  onChange={(e) => { setTyped(e.target.value); if (open) onChange(undefined); }}
                  onKeyDown={(e) => e.key === 'Enter' && typed.trim() && onChange({ value: typed.trim() })}
                  placeholder="......"
                  size={Math.max(8, answerOf(item).length + 2)}
                  autoCapitalize="off"
                  autoComplete="off"
                  spellCheck="false"
                  aria-label="اكتب الكلمة الناقصة"
                />
                {words(after)}
              </>
            ) : words(item.en)}
          </p>
          <p className="text-xs md:text-sm opacity-80">{item.ar}</p>
        </div>
        <button className="shrink-0 px-2.5 py-1.5 rounded-lg soft-box text-xs" onClick={() => speech.speak(spoken, 'سؤال الشيت', -1, { source: sourceKey })} title="استمع للسؤال">
          {talking ? '⏹️' : '🔊'}
        </button>
        {talking && <button className="shrink-0 px-2.5 py-1.5 rounded-lg soft-box text-xs" onClick={speech.togglePause}>{speech.isPaused ? '▶️' : '⏸️'}</button>}
      </div>

      {type === 'mcq' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2" dir="ltr">
          {item.opts.map((text, i) => (
            <button key={text} className={`p-3 rounded-xl font-en text-sm font-medium border text-left ${optionClass(i)}`} onClick={() => onChange({ value: i })}>
              {String.fromCharCode(97 + i)}) {text}
            </button>
          ))}
        </div>
      )}
      {type === 'tf' && (
        <div className="grid grid-cols-2 gap-3" dir="ltr">
          {[true, false].map((value) => (
            <button key={String(value)} className={`p-3 rounded-xl font-bold text-sm border ${optionClass(value)}`} onClick={() => onChange({ value })}>
              {value ? 'True — صح' : 'False — خطأ'}
            </button>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {type === 'complete' && (
          <button className="px-3.5 py-2 rounded-xl bg-burgundy text-white text-xs font-bold" disabled={!typed.trim()} onClick={() => onChange({ value: typed.trim() })}>
            تحقق من إجابتي
          </button>
        )}
        <button className="px-3.5 py-2 rounded-xl bg-royalGold text-ink text-xs font-bold" onClick={() => onChange(open ? undefined : {})}>
          {open ? 'إخفاء الإجابة' : 'عرض الإجابة النموذجية'}
        </button>
      </div>

      {open && (
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-600/30 space-y-1 fade-in text-sm">
          {verdict !== null && <div className="font-extrabold">{verdict ? '✅ إجابة صحيحة' : '❌ إجابة غير صحيحة'}</div>}
          <div className="font-en font-bold text-left" dir="ltr">
            ✅ {type === 'mcq' ? item.opts[item.ans] : type === 'tf' ? (item.ans ? 'True' : 'False') : type === 'qa' ? item.aEn : answerOf(item)}
          </div>
          {item.aAr && <div>📝 {item.aAr}</div>}
          {item.note && <div className="font-bold">💡 {item.note}</div>}
        </div>
      )}
    </div>
  );
}

export default function SheetTab({ data }) {
  const { speech } = useApp();
  const chapter = data.num;
  const [section, setSection] = useState('mcq');
  const [records, setRecords] = useState({});
  const info = SECTIONS.find((s) => s.id === section);
  const keys = data[section].map((_, i) => `${chapter}-${section}-${i}`);
  const setRecord = (key, value) => setRecords((r) => ({ ...r, [key]: value }));
  const setAll = (value) => setRecords((r) => ({ ...r, ...Object.fromEntries(keys.map((k) => [k, value])) }));
  const go = (fn) => { speech.stop(); fn(); };

  return (
    <div className="space-y-4 fade-in">
      <div className="card-box p-5 space-y-3">
        <h3 className="text-lg font-extrabold text-burgundy dark:text-amber-300">📝 أسئلة الشيت — الفصل {chapter}</h3>
        <div className="sub-tabs gap-2">
          {SECTIONS.map((s) => (
            <button key={s.id} className={`p-2.5 rounded-xl text-xs font-extrabold border ${section === s.id ? 'bg-royalGold text-ink border-royalGold' : 'soft-box'}`} onClick={() => go(() => setSection(s.id))}>
              {s.ar} ({data[s.id].length})
            </button>
          ))}
        </div>
      </div>

      <div className="card-box p-3.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-en text-sm font-bold" dir="ltr">{info.en}</span>
        <div className="flex gap-2">
          <button className="px-3.5 py-2 rounded-xl bg-burgundy text-white text-xs font-bold" onClick={() => setAll({})}>👁️ إظهار كل الإجابات</button>
          <button className="px-3.5 py-2 rounded-xl soft-box text-xs font-bold" onClick={() => setAll(undefined)}>🙈 إخفاء / إعادة</button>
        </div>
      </div>

      {data[section].map((item, i) => (
        <Item
          // يعاد إنشاء حقل الكتابة عند «إعادة»
          key={keys[i]}
          type={section}
          item={item}
          number={i + 1}
          chapter={chapter}
          record={records[keys[i]]}
          onChange={(value) => setRecord(keys[i], value)}
        />
      ))}
    </div>
  );
}
