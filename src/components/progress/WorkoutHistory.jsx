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
    <div className="bg-bg-card rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-text-primary font-medium text-sm">{formattedDate}</span>
            {log.dayKey && (
              <span className="text-text-secondary text-xs bg-bg-primary px-2 py-0.5 rounded-full">
                {log.dayKey}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-1">
            {(log.cycle || log.week) && (
              <span className="text-accent text-xs font-medium">
                {log.cycle}{log.week ? ` / Wk ${log.week}` : ''}
              </span>
            )}
            <span className="text-text-secondary text-xs">
              {totalVolume.toLocaleString()} lbs volume
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          {expanded ? (
            <ChevronUp size={18} className="text-text-secondary" />
          ) : (
            <ChevronDown size={18} className="text-text-secondary" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          {(log.exercises || []).map((ex, i) => {
            const completedSets = (ex.sets || []).filter((s) => s.completed);
            if (completedSets.length === 0) return null;
            return (
              <div key={i} className="space-y-1">
                <p className="text-text-primary text-sm font-medium">{ex.name}</p>
                <div className="flex flex-wrap gap-2">
                  {completedSets.map((set, j) => (
                    <span
                      key={j}
                      className="text-text-secondary text-xs bg-bg-primary px-2 py-1 rounded-md"
                    >
                      {set.weight || 0} × {set.reps || 0}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}

          {log.completedAt && (
            <p className="text-text-secondary text-[10px] text-right mt-2">
              Completed at {new Date(log.completedAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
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
        <Dumbbell size={40} className="text-text-secondary opacity-40" />
        <p className="text-text-secondary text-sm text-center">
          No completed workouts yet.
        </p>
        <p className="text-text-secondary text-xs text-center">
          Complete a session from the Today tab to see it here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-text-secondary text-xs px-1">
        {sortedSessions.length} completed session{sortedSessions.length !== 1 ? 's' : ''}
      </p>
      {sortedSessions.map(([dateStr, log]) => (
        <SessionEntry key={dateStr} dateStr={dateStr} log={log} />
      ))}
    </div>
  );
}
