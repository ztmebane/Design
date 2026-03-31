import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock } from 'lucide-react';
import SetRow from './SetRow';
import RestTimer from './RestTimer';

export default function ExerciseCard({
  exercise,
  exerciseData,
  loggedSets,
  previousSets,
  onUpdateSet,
  onCompleteSet,
  restTimer,
  activeTimerExercise,
}) {
  const [expanded, setExpanded] = useState(false);

  const completedSets = loggedSets.filter((s) => s.completed).length;
  const totalSets = loggedSets.length;
  const allDone = completedSets === totalSets;

  return (
    <div className={`mx-4 mb-3 rounded-lg border transition-colors duration-150 ${
      allDone ? 'border-success/30 bg-success/5' : 'border-border bg-bg-card'
    }`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 p-4"
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-bg-input text-xs font-bold text-accent">
          {completedSets}/{totalSets}
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold leading-tight text-text-primary">{exercise.name}</p>
          <p className="mt-0.5 text-xs text-text-secondary">
            {exercise.sets} × {exercise.reps}
            <span className="ml-2 inline-flex items-center gap-1 text-text-ghost">
              <Clock size={10} /> {exercise.rest}s
            </span>
          </p>
        </div>
        {expanded ? (
          <ChevronUp size={18} className="text-text-secondary" />
        ) : (
          <ChevronDown size={18} className="text-text-secondary" />
        )}
      </button>

      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-2">
          {exercise.notes && (
            <p className="mb-3 rounded-md bg-info/10 px-3 py-2 text-xs text-info-light">
              {exercise.notes}
            </p>
          )}

          <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-text-ghost">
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
              restSeconds={exercise.rest}
              onUpdate={(updates) => onUpdateSet(i, updates)}
              onComplete={() => onCompleteSet(i, exercise.rest)}
            />
          ))}

          {activeTimerExercise === exercise.name && (
            <RestTimer
              seconds={restTimer.seconds}
              totalSeconds={restTimer.totalSeconds}
              isRunning={restTimer.isRunning}
              onStop={restTimer.stop}
            />
          )}
        </div>
      )}
    </div>
  );
}
