import { X } from 'lucide-react';

export default function RestTimer({ seconds, totalSeconds, isRunning, onStop }) {
  if (!isRunning && seconds === 0) return null;

  const pct = totalSeconds > 0 ? ((totalSeconds - seconds) / totalSeconds) * 100 : 0;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const done = !isRunning && seconds === 0;

  return (
    <div className={`mt-3 rounded-lg p-3 ${done ? 'bg-success/20' : 'bg-info/20'}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wider text-text-secondary uppercase">
          {done ? 'REST COMPLETE' : 'REST TIMER'}
        </span>
        <button onClick={onStop} className="p-1 text-text-secondary">
          <X size={16} />
        </button>
      </div>
      <div className="mt-1 flex items-center gap-3">
        <span className={`text-2xl font-bold tabular-nums ${done ? 'text-success' : 'text-accent'}`}>
          {mins}:{secs.toString().padStart(2, '0')}
        </span>
        <div className="flex-1">
          <div className="h-2 overflow-hidden rounded-full bg-bg-primary">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${done ? 'bg-success' : 'bg-accent'}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
