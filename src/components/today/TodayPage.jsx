import { useState, useCallback, useMemo } from 'react';
import { Coffee } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import ExerciseCard from './ExerciseCard';
import SessionSummary from './SessionSummary';
import { PROGRAM_DATA, SCHEDULE } from '../../data/programData';
import { useProgramSchedule, getDateString } from '../../hooks/useProgramSchedule';
import { useRestTimer } from '../../hooks/useRestTimer';

function previousSetsForExercise(exerciseName, workoutLogs, currentCycle, todayStr) {
  const entries = Object.entries(workoutLogs || {})
    .filter(([date, log]) => date !== todayStr && log.completedAt)
    .sort((a, b) => b[0].localeCompare(a[0]));

  for (const [, log] of entries) {
    const cycleParts = log.cycle?.match(/\d+/);
    const logCycle = cycleParts ? Number(cycleParts[0]) : null;
    if (logCycle !== currentCycle) continue;
    const match = log.exercises?.find((e) => e.name === exerciseName);
    if (match?.sets?.some((s) => s.completed)) return match.sets;
  }

  for (const [, log] of entries) {
    const match = log.exercises?.find((e) => e.name === exerciseName);
    if (match?.sets?.some((s) => s.completed)) return match.sets;
  }
  return null;
}

export default function TodayPage({ appData, onSaveWorkoutLog }) {
  const { programStartDate } = appData.settings;
  const schedule = useProgramSchedule(programStartDate);
  const todayStr = getDateString();
  const restTimer = useRestTimer();
  const [activeTimerExercise, setActiveTimerExercise] = useState(null);

  const { dayInfo, currentCycle, weekInCycle, isDeloadWeek, isRestDay } = schedule;

  const exercises = useMemo(() => {
    if (isRestDay || !dayInfo?.workout) return [];
    return PROGRAM_DATA[dayInfo.workout]?.[currentCycle] || [];
  }, [isRestDay, dayInfo, currentCycle]);

  const absExercises = useMemo(() => {
    if (isRestDay || !dayInfo?.hasAbs) return [];
    return PROGRAM_DATA['ABS']?.[currentCycle] || [];
  }, [isRestDay, dayInfo, currentCycle]);

  const allExercises = useMemo(() => [...exercises, ...absExercises], [exercises, absExercises]);

  const existingLog = appData.workoutLogs[todayStr];

  const [workoutLog, setWorkoutLog] = useState(() => {
    if (existingLog) return existingLog;
    return {
      dayKey: dayInfo ? `${SCHEDULE[schedule.currentDayIndex]?.label}` : '',
      cycle: `Cycle ${currentCycle}`,
      week: weekInCycle,
      exercises: allExercises.map((ex) => ({
        name: ex.name,
        sets: Array.from({ length: ex.sets }, (_, i) => ({
          weight: null,
          reps: null,
          completed: false,
          setNumber: i + 1,
          timestamp: null,
        })),
      })),
    };
  });

  const isFinished = !!workoutLog.completedAt;

  const getPreviousSets = useCallback(
    (exerciseName) => previousSetsForExercise(exerciseName, appData.workoutLogs, currentCycle, todayStr),
    [appData.workoutLogs, currentCycle, todayStr]
  );

  const updateSet = useCallback(
    (exerciseIndex, setIndex, updates) => {
      setWorkoutLog((prev) => {
        const next = { ...prev };
        next.exercises = prev.exercises.map((ex, ei) => {
          if (ei !== exerciseIndex) return ex;
          return {
            ...ex,
            sets: ex.sets.map((s, si) => {
              if (si !== setIndex) return s;
              return { ...s, ...updates };
            }),
          };
        });
        onSaveWorkoutLog(getDateString(), next);
        return next;
      });
    },
    [onSaveWorkoutLog]
  );

  const completeSet = useCallback(
    (exerciseIndex, setIndex, restSeconds) => {
      setWorkoutLog((prev) => {
        const next = { ...prev };
        const exerciseName = prev.exercises[exerciseIndex]?.name;
        next.exercises = prev.exercises.map((ex, ei) => {
          if (ei !== exerciseIndex) return ex;
          return {
            ...ex,
            sets: ex.sets.map((s, si) => {
              if (si !== setIndex) return s;
              const nowCompleted = !s.completed;
              return {
                ...s,
                completed: nowCompleted,
                timestamp: nowCompleted ? new Date().toISOString() : null,
              };
            }),
          };
        });

        const setWasCompleted = !prev.exercises[exerciseIndex].sets[setIndex].completed;
        if (setWasCompleted && restSeconds) {
          restTimer.start(restSeconds);
          setActiveTimerExercise(exerciseName);
        }

        onSaveWorkoutLog(getDateString(), next);
        return next;
      });
    },
    [onSaveWorkoutLog, restTimer]
  );

  const finishWorkout = useCallback(() => {
    setWorkoutLog((prev) => {
      const next = { ...prev, completedAt: new Date().toISOString() };
      onSaveWorkoutLog(getDateString(), next);
      return next;
    });
  }, [onSaveWorkoutLog]);

  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = today.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  if (isRestDay) {
    return (
      <PageContainer>
        <div className="flex h-full flex-col items-center justify-center px-6 text-center">
          <Coffee size={48} style={{ color: '#E8A838' }} />
          <h2 className="font-display mt-4 text-3xl font-bold uppercase tracking-wide" style={{ color: '#F0F0F5' }}>
            Rest Day
          </h2>
          <p className="mt-2 text-sm" style={{ color: '#8B8FA3' }}>{dayName}, {dateStr}</p>
          <p className="mt-4 text-sm" style={{ color: '#555568' }}>
            Recovery is when growth happens. Eat well, sleep more, hydrate.
          </p>
        </div>
      </PageContainer>
    );
  }

  let exerciseGlobalIndex = 0;

  return (
    <PageContainer>
      <div className="px-4 pb-3 pt-4">
        <p className="font-mono text-[10px] font-medium tracking-wider uppercase" style={{ color: '#555568' }}>
          {dayName}, {dateStr}
        </p>
        <h1 className="font-display mt-1 text-2xl font-bold uppercase tracking-wide" style={{ color: '#F0F0F5' }}>
          {dayInfo?.workout || 'No Session'}
          <span className="ml-2 text-sm font-semibold normal-case tracking-normal" style={{ color: '#E8A838' }}>
            {dayInfo?.focus}
          </span>
        </h1>
        <div className="mt-2 flex gap-2">
          <span
            className="font-display rounded px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider"
            style={{
              color: '#58A6FF',
              background: 'rgba(88, 166, 255, 0.1)',
              border: '1px solid rgba(88, 166, 255, 0.2)',
            }}
          >
            Cycle {currentCycle}
          </span>
          <span
            className="font-display rounded px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider"
            style={{
              color: '#8B8FA3',
              background: 'rgba(139, 143, 163, 0.1)',
              border: '1px solid rgba(139, 143, 163, 0.15)',
            }}
          >
            Week {weekInCycle}
          </span>
          {isDeloadWeek && (
            <span
              className="font-display rounded px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider"
              style={{
                color: '#E8A838',
                background: 'rgba(232, 168, 56, 0.12)',
                border: '1px solid rgba(232, 168, 56, 0.25)',
              }}
            >
              DELOAD
            </span>
          )}
        </div>
        {isDeloadWeek && (
          <p className="mt-2 text-xs" style={{ color: 'rgba(232, 168, 56, 0.7)' }}>
            50-60% weight, 2 sets per exercise
          </p>
        )}
      </div>

      {exercises.map((ex, i) => {
        const globalIdx = exerciseGlobalIndex++;
        return (
          <ExerciseCard
            key={`main-${i}`}
            exercise={ex}
            loggedSets={workoutLog.exercises[globalIdx]?.sets || []}
            previousSets={getPreviousSets(ex.name)}
            onUpdateSet={(si, updates) => updateSet(globalIdx, si, updates)}
            onCompleteSet={(si) => completeSet(globalIdx, si, ex.rest)}
            restTimer={restTimer}
            activeTimerExercise={activeTimerExercise}
          />
        );
      })}

      {absExercises.length > 0 && (
        <>
          <div className="mx-4 mb-3 mt-5 flex items-center gap-3">
            <div className="h-px flex-1" style={{ background: 'rgba(232, 168, 56, 0.2)' }} />
            <h2 className="font-display text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: '#E8A838' }}>
              ABS
            </h2>
            <div className="h-px flex-1" style={{ background: 'rgba(232, 168, 56, 0.2)' }} />
          </div>
          {absExercises.map((ex, i) => {
            const globalIdx = exerciseGlobalIndex++;
            return (
              <ExerciseCard
                key={`abs-${i}`}
                exercise={ex}
                loggedSets={workoutLog.exercises[globalIdx]?.sets || []}
                previousSets={getPreviousSets(ex.name)}
                onUpdateSet={(si, updates) => updateSet(globalIdx, si, updates)}
                onCompleteSet={(si) => completeSet(globalIdx, si, ex.rest)}
                restTimer={restTimer}
                activeTimerExercise={activeTimerExercise}
              />
            );
          })}
        </>
      )}

      <div className="h-32" />

      {allExercises.length > 0 && (
        <SessionSummary
          exercises={allExercises}
          loggedExercises={workoutLog.exercises}
          onFinish={finishWorkout}
          isFinished={isFinished}
        />
      )}
    </PageContainer>
  );
}
