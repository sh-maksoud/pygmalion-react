import { useApp } from '../context.js';

const RATES = [
  { r: 0.65, label: '🐢 بطيء' },
  { r: 0.8, label: 'مناسب' },
  { r: 1, label: 'عادي' },
];

export default function VoiceControls() {
  const { speech } = useApp();
  return (
    <div className="flex flex-wrap items-center gap-2">
      {RATES.map(({ r, label }) => (
        <button
          key={r}
          onClick={() => speech.setSpeechRate(r)}
          className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
            speech.speechRate === r ? 'bg-royalGold text-ink border-royalGold shadow-sm' : 'border-stone-300 dark:border-stone-700 hover:border-royalGold'
          }`}
        >
          {label}
        </button>
      ))}
      {speech.voices.length > 1 && (
        <select
          className="voice-select soft-box"
          value={speech.voiceName || speech.voices[0].name}
          onChange={(e) => speech.setVoiceName(e.target.value)}
          aria-label="اختيار صوت الراوي"
          dir="ltr"
        >
          {speech.voices.map((v) => (
            <option key={v.name} value={v.name}>🎙️ {v.name.replace(/^Microsoft |\s*-\s*English.*$/g, '')}</option>
          ))}
        </select>
      )}
    </div>
  );
}
