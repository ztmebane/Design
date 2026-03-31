import { useState } from 'react';
import { Dumbbell, Clock, StickyNote, ChevronRight, AlertTriangle } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import { PROGRAM_DATA, SCHEDULE } from '../../data/programData';

const CYCLE_LABELS = ['Weeks 1-4', 'Weeks 5-8', 'Weeks 9-12'];
const WORKOUT_DAYS = SCHEDULE.filter((d) => d.workout !== null);

function ExerciseCard({ exercise, index }) {
  return (
    <div className="rounded-xl bg-bg-card p-4">
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent">
            {index + 1}
          </span>
          <h3 className="text-sm font-semibold text-text-primary">{exercise.name}</h3>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-3 text-xs">
        <div className="flex items-center gap-1.5 rounded-lg bg-bg-primary px-2.5 py-1.5">
          <Dumbbell size={13} className="text-accent" />
          <span className="text-text-secondary">
            {exercise.sets} &times; {exercise.reps}
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg bg-bg-primary px-2.5 py-1.5">
          <Clock size={13} className="text-info" />
          <span className="text-text-secondary">{exercise.rest}s rest</span>
        </div>
      </div>

      {exercise.notes && (
        <div className="mt-3 flex items-start gap-1.5 text-xs text-text-tertiary">
          <StickyNote size={12} className="mt-0.5 shrink-0 text-text-tertiary/60" />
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
  const cycleKey = selectedCycle;
  const exercises = PROGRAM_DATA[currentDay.workout]?.[cycleKey] || [];
  const absExercises = currentDay.hasAbs ? PROGRAM_DATA['ABS']?.[cycleKey] || [] : [];

  return (
    <PageContainer>
      <div className="mx-auto max-w-lg px-4 pt-6">
        {/* Header */}
        <h1 className="mb-1 text-xl font-bold text-text-primary">12-Week Program</h1>
        <p className="mb-5 text-sm text-text-secondary">Push / Pull / Legs &mdash; 6 days per week</p>

        {/* Cycle Selector */}
        <div className="mb-2 flex overflow-hidden rounded-xl bg-bg-card">
          {[1, 2, 3].map((cycle) => (
            <button
              key={cycle}
              onClick={() => setSelectedCycle(cycle)}
              className={`flex-1 py-2.5 text-center text-sm font-semibold transition-colors ${
                selectedCycle === cycle
                  ? 'bg-accent text-bg-primary'
                  : 'bg-bg-card text-text-secondary'
              }`}
            >
              Cycle {cycle}
            </button>
          ))}
        </div>

        <p className="mb-2 text-center text-xs font-medium text-text-secondary">
          {CYCLE_LABELS[selectedCycle - 1]}
        </p>

        {/* Deload Banner */}
        <div className="mb-5 flex items-center gap-2 rounded-xl bg-info/10 px-4 py-2.5">
          <AlertTriangle size={15} className="shrink-0 text-info" />
          <span className="text-xs text-info">
            Week {selectedCycle * 4} = DELOAD: 50-60% weight, 2 sets per exercise
          </span>
        </div>

        {/* Day Selector */}
        <div className="-mx-4 mb-5 overflow-x-auto px-4">
          <div className="flex gap-2">
            {WORKOUT_DAYS.map((day, idx) => {
              const isActive = selectedDayIndex === idx;
              return (
                <button
                  key={day.day}
                  onClick={() => setSelectedDayIndex(idx)}
                  className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-accent text-accent'
                      : 'border-transparent bg-bg-card text-text-secondary'
                  }`}
                >
                  {day.label.slice(0, 3)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Workout Header */}
        <div className="mb-4 flex items-center gap-2">
          <ChevronRight size={16} className="text-accent" />
          <h2 className="text-base font-bold text-text-primary">{currentDay.workout}</h2>
          <span className="rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary">
            {currentDay.focus}
          </span>
        </div>

        {/* Exercise List */}
        <div className="flex flex-col gap-3">
          {exercises.map((exercise, idx) => (
            <ExerciseCard key={exercise.name} exercise={exercise} index={idx} />
          ))}
        </div>

        {/* Abs Section */}
        {absExercises.length > 0 && (
          <>
            <div className="mb-4 mt-6 flex items-center gap-2">
              <ChevronRight size={16} className="text-accent" />
              <h2 className="text-base font-bold text-text-primary">ABS</h2>
              <span className="rounded-full bg-bg-card px-2.5 py-0.5 text-[11px] text-text-tertiary">
                Core
              </span>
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
