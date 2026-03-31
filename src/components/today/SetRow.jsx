import { Check } from 'lucide-react';

export default function SetRow({ index, set, previousSet, onUpdate, onComplete, restSeconds }) {
  return (
    <div className={`flex items-center gap-2 py-2 ${set.completed ? 'opacity-60' : ''}`}>
      <span className="w-8 text-center text-xs font-bold text-text-secondary">{index + 1}</span>

      <div className="flex-1">
        <input
          type="number"
          inputMode="decimal"
          placeholder={previousSet?.weight ? `${previousSet.weight}` : 'lbs'}
          value={set.weight ?? ''}
          onChange={(e) => onUpdate({ weight: e.target.value ? Number(e.target.value) : null })}
          className="h-11 w-full rounded-lg border border-border bg-bg-input px-3 text-center text-sm font-semibold text-text-primary placeholder:text-text-ghost focus:border-accent focus:outline-none"
          disabled={set.completed}
        />
      </div>

      <span className="text-xs text-text-ghost">×</span>

      <div className="flex-1">
        <input
          type="number"
          inputMode="decimal"
          placeholder={previousSet?.reps ? `${previousSet.reps}` : 'reps'}
          value={set.reps ?? ''}
          onChange={(e) => onUpdate({ reps: e.target.value ? Number(e.target.value) : null })}
          className="h-11 w-full rounded-lg border border-border bg-bg-input px-3 text-center text-sm font-semibold text-text-primary placeholder:text-text-ghost focus:border-accent focus:outline-none"
          disabled={set.completed}
        />
      </div>

      <button
        onClick={() => onComplete()}
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border transition-colors duration-150 ${
          set.completed
            ? 'border-success bg-success/20 text-success'
            : 'border-border bg-bg-input text-text-ghost'
        }`}
      >
        <Check size={20} strokeWidth={3} />
      </button>
    </div>
  );
}
