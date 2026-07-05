import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Clock, Info, TrendingUp } from 'lucide-react';
import SetRow from './SetRow';
import RestTimer from './RestTimer';

export default function ExerciseCard({
  exercise,
  loggedSets,
  previousSets,
  onUpdateSet,
  onCompleteSet,
  restTimer,
  activeTimerExercise,
}) {
  const [expanded, setExpanded] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  const completedSets = loggedSets.filter((s) => s.completed).length;
  const totalSets = loggedSets.length;
  const allDone = completedSets === totalSets;

  const lastSessionSummary = useMemo(() => {
    if (!previousSets) return null;
    const completed = previousSets.filter((s) => s.completed && s.weight && s.reps);
    if (completed.length === 0) return null;
    const maxWeight = Math.max(...completed.map((s) => s.weight));
    const repRange = completed.map((s) => s.reps);
    const minReps = Math.min(...repRange);
    const maxReps = Math.max(...repRange);
    const repStr = minReps === maxReps ? `${minReps}` : `${minReps}-${maxReps}`;
    return `Last: ${maxWeight} x ${repStr}`;
  }, [previousSets]);

  const overloadHint = useMemo(() => {
    if (!previousSets) return null;
    const completed = previousSets.filter((s) => s.completed && s.weight && s.reps);
    if (completed.length === 0) return null;
    const maxWeight = Math.max(...completed.map((s) => s.weight));
    return `+5 Try ${maxWeight + 5}`;
  }, [previousSets]);

  return (
    <div
      className="mx-4 mb-3 overflow-hidden rounded-lg card-shadow transition-all duration-200"
      style={{
        background: allDone
          ? 'linear-gradient(180deg, rgba(52, 199, 89, 0.06), rgba(52, 199, 89, 0.02))'
          : 'var(--color-surface)',
        border: allDone
          ? '1px solid rgba(52, 199, 89, 0.2)'
          : '1px solid var(--color-border-subtle)',
        borderLeft: expanded
          ? '2px solid #E8A838'
          : allDone
            ? '1px solid rgba(52, 199, 89, 0.2)'
            : '1px solid var(--color-border-subtle)',
      }}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 p-4"
      >
        <div
          className="font-mono flex h-8 w-8 shrink-0 items-center justify-center rounded text-[11px] font-bold"
          style={{
            background: 'var(--color-raised)',
            color: allDone ? '#34C759' : '#E8A838',
            border: '1px solid var(--color-border-subtle)',
          }}
        >
          {completedSets}/{totalSets}
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold leading-tight" style={{ color: '#F0F0F5' }}>
            {exercise.name}
          </p>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-mono text-[10px]" style={{ color: '#8B8FA3' }}>
              {exercise.sets} x {exercise.reps}
            </span>
            <span className="inline-flex items-center gap-0.5" style={{ color: '#555568' }}>
              <Clock size={9} />
              <span className="font-mono text-[10px]">{exercise.rest}s</span>
            </span>
            {lastSessionSummary && (
              <span className="font-mono text-[10px]" style={{ color: '#555568' }}>
                {lastSessionSummary}
              </span>
            )}
          </div>
        </div>
        {expanded ? (
          <ChevronUp size={18} style={{ color: '#555568' }} />
        ) : (
          <ChevronDown size={18} style={{ color: '#555568' }} />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-1" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
          <div className="mb-3 flex items-center gap-2">
            {exercise.notes && (
              <button
                onClick={() => setShowNotes(!showNotes)}
                className="flex items-center gap-1 rounded px-2 py-1 text-[10px] font-semibold uppercase tracking-wider"
                style={{
                  color: '#4A70B0',
                  background: 'rgba(46, 80, 144, 0.1)',
                  border: '1px solid rgba(46, 80, 144, 0.2)',
                }}
              >
                <Info size={10} /> Cues
              </button>
            )}
            {overloadHint && (
              <span
                className="font-mono flex items-center gap-1 rounded px-2 py-1 text-[10px] font-bold"
                style={{
                  color: '#34C759',
                  background: 'rgba(52, 199, 89, 0.08)',
                  border: '1px solid rgba(52, 199, 89, 0.15)',
                }}
              >
                <TrendingUp size={10} /> {overloadHint}
              </span>
            )}
          </div>

          {showNotes && exercise.notes && (
            <p
              className="mb-3 rounded px-3 py-2 text-xs"
              style={{
                color: '#4A70B0',
                background: 'rgba(46, 80, 144, 0.08)',
                border: '1px solid rgba(46, 80, 144, 0.15)',
              }}
            >
              {exercise.notes}
            </p>
          )}

          <div className="mb-2 flex items-center gap-2 font-display text-[9px] font-bold uppercase tracking-[0.12em]" style={{ color: '#555568' }}>
            <span className="w-8 text-center">SET</span>
            <span className="flex-1 text-center">WEIGHT</span>
            <span className="w-4" />
            <span className="flex-1 text-center">REPS</span>
            <span className="w-11 text-center">DONE</span>
          </div>

          {loggedSets.map((set, i) => (
            <SetRow
              key={i}
              index={i}
              set={set}
              previousSet={previousSets?.[i]}
              onUpdate={(updates) => onUpdateSet(i, updates)}
              onComplete={() => onCompleteSet(i)}
            />
          ))}

          {activeTimerExercise === exercise.name && (
            <RestTimer
              seconds={restTimer.seconds}
              totalSeconds={restTimer.totalSeconds}
              isRunning={restTimer.isRunning}
              onStop={restTimer.stop}
              prescribedRest={exercise.rest}
            />
          )}
        </div>
      )}
    </div>
  );
}
