import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Dumbbell } from 'lucide-react';

function SessionEntry({ dateStr, log }) {
  const [expanded, setExpanded] = useState(false);

  const totalVolume = useMemo(() => {
    let vol = 0;
    (log.exercises || []).forEach((ex) => {
      (ex.sets || []).forEach((set) => {
        if (set.completed) {
          vol += (Number(set.weight) || 0) * (Number(set.reps) || 0);
        }
      });
    });
    return vol;
  }, [log]);

  const formattedDate = useMemo(() => {
    try {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    } catch {
      return dateStr;
    }
  }, [dateStr]);

  return (
    <div
      className="overflow-hidden rounded-lg card-shadow"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-body text-sm font-semibold" style={{ color: '#F0F0F5' }}>{formattedDate}</span>
            {log.dayKey && (
              <span
                className="font-display rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                style={{ color: '#8B8FA3', background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
              >
                {log.dayKey}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            {(log.cycle || log.week) && (
              <span className="font-mono text-xs font-medium" style={{ color: '#E8A838' }}>
                {log.cycle}{log.week ? ` / Wk ${log.week}` : ''}
              </span>
            )}
            <span className="font-mono text-xs" style={{ color: '#555568' }}>
              {totalVolume.toLocaleString()} lbs
            </span>
          </div>
        </div>
        {expanded
          ? <ChevronUp size={18} style={{ color: '#555568' }} />
          : <ChevronDown size={18} style={{ color: '#555568' }} />
        }
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
          {(log.exercises || []).map((ex, i) => {
            const completedSets = (ex.sets || []).filter((s) => s.completed);
            if (completedSets.length === 0) return null;
            return (
              <div key={i} className="space-y-1 pt-2">
                <p className="text-sm font-semibold" style={{ color: '#F0F0F5' }}>{ex.name}</p>
                <div className="flex flex-wrap gap-1.5">
                  {completedSets.map((set, j) => (
                    <span
                      key={j}
                      className="font-mono rounded px-2 py-1 text-[10px] font-bold tabular-nums"
                      style={{ color: '#8B8FA3', background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
                    >
                      {set.weight || 0} x {set.reps || 0}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
          {log.completedAt && (
            <p className="font-mono text-[10px] text-right pt-2" style={{ color: '#555568' }}>
              {new Date(log.completedAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default function WorkoutHistory({ appData }) {
  const workoutLogs = appData.workoutLogs || {};

  const sortedSessions = useMemo(() => {
    return Object.entries(workoutLogs)
      .filter(([, log]) => log.completedAt)
      .sort(([a], [b]) => b.localeCompare(a));
  }, [workoutLogs]);

  if (sortedSessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 space-y-3">
        <Dumbbell size={40} style={{ color: '#252D3B' }} />
        <p className="text-sm" style={{ color: '#555568' }}>No completed workouts yet.</p>
        <p className="text-xs" style={{ color: '#555568' }}>Complete a session from the Today tab.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="font-mono text-xs px-1" style={{ color: '#555568' }}>
        {sortedSessions.length} session{sortedSessions.length !== 1 ? 's' : ''}
      </p>
      {sortedSessions.map(([dateStr, log]) => (
        <SessionEntry key={dateStr} dateStr={dateStr} log={log} />
      ))}
    </div>
  );
}
