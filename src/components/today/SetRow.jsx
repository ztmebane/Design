import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

export default function SetRow({ index, set, previousSet, onUpdate, onComplete }) {
  const [popAnim, setPopAnim] = useState(false);

  useEffect(() => {
    if (set.completed) {
      setPopAnim(true);
      const t = setTimeout(() => setPopAnim(false), 300);
      return () => clearTimeout(t);
    }
  }, [set.completed]);

  const suggestedWeight = previousSet?.weight;
  const suggestedReps = previousSet?.reps;

  return (
    <div
      className="flex items-center gap-2 py-1.5"
      style={{ opacity: set.completed ? 0.5 : 1, transition: 'opacity 0.2s ease' }}
    >
      <span className="font-mono w-8 text-center text-[11px] font-bold" style={{ color: '#555568' }}>
        {index + 1}
      </span>

      <div className="flex-1">
        <input
          type="text"
          inputMode="decimal"
          placeholder={suggestedWeight ? `${suggestedWeight}` : 'lbs'}
          value={set.weight ?? ''}
          onChange={(e) => {
            const v = e.target.value;
            onUpdate({ weight: v === '' ? null : Number(v) });
          }}
          className="font-mono h-11 w-full rounded-lg px-3 text-center text-[16px] font-semibold input-focus-glow"
          style={{
            background: 'var(--color-raised)',
            border: '1px solid var(--color-border-subtle)',
            color: set.weight != null ? '#F0F0F5' : '#555568',
            fontSize: 16,
            outline: 'none',
          }}
          disabled={set.completed}
        />
      </div>

      <span className="font-mono text-[10px]" style={{ color: '#555568' }}>x</span>

      <div className="flex-1">
        <input
          type="text"
          inputMode="decimal"
          placeholder={suggestedReps ? `${suggestedReps}` : 'reps'}
          value={set.reps ?? ''}
          onChange={(e) => {
            const v = e.target.value;
            onUpdate({ reps: v === '' ? null : Number(v) });
          }}
          className="font-mono h-11 w-full rounded-lg px-3 text-center text-[16px] font-semibold input-focus-glow"
          style={{
            background: 'var(--color-raised)',
            border: '1px solid var(--color-border-subtle)',
            color: set.reps != null ? '#F0F0F5' : '#555568',
            fontSize: 16,
            outline: 'none',
          }}
          disabled={set.completed}
        />
      </div>

      <button
        onClick={() => onComplete()}
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg transition-all duration-150 ${popAnim ? 'animate-check-pop' : ''}`}
        style={{
          background: set.completed ? 'rgba(52, 199, 89, 0.15)' : 'var(--color-raised)',
          border: set.completed ? '1px solid rgba(52, 199, 89, 0.4)' : '1px solid var(--color-border-subtle)',
          color: set.completed ? '#34C759' : '#555568',
        }}
      >
        <Check size={20} strokeWidth={3} />
      </button>
    </div>
  );
}
