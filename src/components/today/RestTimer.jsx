import { X } from 'lucide-react';

export default function RestTimer({ seconds, totalSeconds, isRunning, onStop, prescribedRest }) {
  if (!isRunning && seconds === 0) return null;

  const pct = totalSeconds > 0 ? ((totalSeconds - seconds) / totalSeconds) : 0;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const done = !isRunning && seconds === 0;

  const r = 23;
  const circ = 2 * Math.PI * r;
  const strokeDash = circ * pct;
  const activeColor = done ? '#34C759' : '#E8A838';

  return (
    <div
      className="mt-3 flex items-center gap-4 rounded-lg p-3"
      style={{
        background: done
          ? 'rgba(52, 199, 89, 0.08)'
          : 'rgba(232, 168, 56, 0.06)',
        border: done
          ? '1px solid rgba(52, 199, 89, 0.15)'
          : '1px solid rgba(232, 168, 56, 0.12)',
      }}
    >
      <div className="relative shrink-0">
        <svg width={56} height={56}>
          <circle cx={28} cy={28} r={r} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={3} />
          <circle
            cx={28} cy={28} r={r}
            fill="none"
            stroke={activeColor}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray={`${strokeDash} ${circ}`}
            transform="rotate(-90 28 28)"
            style={{ transition: 'stroke-dasharray 1s linear' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-[13px] font-bold tabular-nums" style={{ color: activeColor }}>
            {mins}:{secs.toString().padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="flex-1">
        <p className="font-display text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: '#8B8FA3' }}>
          {done ? 'REST COMPLETE' : 'REST TIMER'}
        </p>
        {prescribedRest && !done && (
          <p className="font-mono mt-0.5 text-[10px]" style={{ color: '#555568' }}>
            Prescribed: {prescribedRest}s
          </p>
        )}
      </div>

      <button onClick={onStop} className="p-1.5" style={{ color: '#555568' }}>
        <X size={16} />
      </button>
    </div>
  );
}
