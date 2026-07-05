import { useState } from 'react';
import { Dumbbell, Clock, StickyNote, ChevronRight, AlertTriangle } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import { PROGRAM_DATA, SCHEDULE } from '../../data/programData';

const CYCLE_LABELS = ['Weeks 1-4', 'Weeks 5-8', 'Weeks 9-12'];
const WORKOUT_DAYS = SCHEDULE.filter((d) => d.workout !== null);

function ExerciseCard({ exercise, index }) {
  return (
    <div
      className="rounded-lg p-4 card-shadow"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="font-mono flex h-6 w-6 shrink-0 items-center justify-center rounded text-[10px] font-bold"
            style={{ background: 'rgba(232, 168, 56, 0.1)', color: '#E8A838', border: '1px solid rgba(232, 168, 56, 0.2)' }}
          >
            {index + 1}
          </span>
          <h3 className="text-sm font-semibold" style={{ color: '#F0F0F5' }}>{exercise.name}</h3>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        <div
          className="flex items-center gap-1.5 rounded px-2.5 py-1.5"
          style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
        >
          <Dumbbell size={12} style={{ color: '#E8A838' }} />
          <span className="font-mono" style={{ color: '#8B8FA3' }}>
            {exercise.sets} x {exercise.reps}
          </span>
        </div>
        <div
          className="flex items-center gap-1.5 rounded px-2.5 py-1.5"
          style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
        >
          <Clock size={12} style={{ color: '#4A70B0' }} />
          <span className="font-mono" style={{ color: '#8B8FA3' }}>{exercise.rest}s</span>
        </div>
      </div>

      {exercise.notes && (
        <div className="mt-3 flex items-start gap-1.5 text-xs" style={{ color: '#555568' }}>
          <StickyNote size={11} className="mt-0.5 shrink-0" />
          <span>{exercise.notes}</span>
        </div>
      )}
    </div>
  );
}

export default function ProgramPage() {
  const [selectedCycle, setSelectedCycle] = useState(1);
  const [selectedDayIndex, setSelectedDayIndex] = useState(0);

  const currentDay = WORKOUT_DAYS[selectedDayIndex];
  const exercises = PROGRAM_DATA[currentDay.workout]?.[selectedCycle] || [];
  const absExercises = currentDay.hasAbs ? PROGRAM_DATA['ABS']?.[selectedCycle] || [] : [];

  return (
    <PageContainer>
      <div className="mx-auto max-w-lg px-4 pt-4">
        <h1 className="font-display mb-1 text-2xl font-bold uppercase tracking-wide" style={{ color: '#F0F0F5' }}>
          12-Week Program
        </h1>
        <p className="mb-5 text-sm" style={{ color: '#8B8FA3' }}>Push / Pull / Legs — 6 days per week</p>

        <div className="mb-2 flex overflow-hidden rounded-lg" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
          {[1, 2, 3].map((cycle) => (
            <button
              key={cycle}
              onClick={() => setSelectedCycle(cycle)}
              className="font-display flex-1 py-2.5 text-center text-sm font-bold uppercase tracking-wider transition-colors"
              style={selectedCycle === cycle
                ? { background: '#E8A838', color: '#06080C' }
                : { color: '#8B8FA3' }
              }
            >
              Cycle {cycle}
            </button>
          ))}
        </div>

        <p className="font-mono mb-2 text-center text-[10px]" style={{ color: '#555568' }}>
          {CYCLE_LABELS[selectedCycle - 1]}
        </p>

        <div
          className="mb-5 flex items-center gap-2 rounded-lg px-4 py-2.5"
          style={{ background: 'rgba(46, 80, 144, 0.08)', border: '1px solid rgba(46, 80, 144, 0.15)' }}
        >
          <AlertTriangle size={14} style={{ color: '#4A70B0' }} />
          <span className="text-xs" style={{ color: '#4A70B0' }}>
            Week {selectedCycle * 4} = DELOAD: 50-60% weight, 2 sets per exercise
          </span>
        </div>

        <div className="-mx-4 mb-5 overflow-x-auto px-4 smooth-scroll">
          <div className="flex gap-2">
            {WORKOUT_DAYS.map((day, idx) => (
              <button
                key={day.day}
                onClick={() => setSelectedDayIndex(idx)}
                className="font-display shrink-0 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors"
                style={selectedDayIndex === idx
                  ? { color: '#E8A838', border: '1px solid rgba(232, 168, 56, 0.3)', background: 'rgba(232, 168, 56, 0.06)' }
                  : { color: '#8B8FA3', background: 'var(--color-surface)', border: '1px solid transparent' }
                }
              >
                {day.label.slice(0, 3)}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4 flex items-center gap-2">
          <ChevronRight size={16} style={{ color: '#E8A838' }} />
          <h2 className="font-display text-base font-bold uppercase" style={{ color: '#F0F0F5' }}>{currentDay.workout}</h2>
          <span
            className="font-display rounded px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{ color: '#555568', background: 'var(--color-raised)' }}
          >
            {currentDay.focus}
          </span>
        </div>

        <div className="flex flex-col gap-3">
          {exercises.map((exercise, idx) => (
            <ExerciseCard key={exercise.name} exercise={exercise} index={idx} />
          ))}
        </div>

        {absExercises.length > 0 && (
          <>
            <div className="mb-4 mt-6 flex items-center gap-3">
              <div className="h-px flex-1" style={{ background: 'rgba(232, 168, 56, 0.2)' }} />
              <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: '#E8A838' }}>ABS</h2>
              <div className="h-px flex-1" style={{ background: 'rgba(232, 168, 56, 0.2)' }} />
            </div>
            <div className="flex flex-col gap-3">
              {absExercises.map((exercise, idx) => (
                <ExerciseCard key={exercise.name} exercise={exercise} index={idx} />
              ))}
            </div>
          </>
        )}

        <div className="h-6" />
      </div>
    </PageContainer>
  );
}
