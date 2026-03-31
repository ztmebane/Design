import { useState, useCallback, useMemo } from 'react';
import { Sun, Moon, Coffee } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import ExerciseCard from './ExerciseCard';
import SessionSummary from './SessionSummary';
import { PROGRAM_DATA, SCHEDULE } from '../../data/programData';
import { useProgramSchedule, getDateString } from '../../hooks/useProgramSchedule';
import { useRestTimer } from '../../hooks/useRestTimer';

export default function TodayPage({ appData, onSaveWorkoutLog }) {
  const { programStartDate } = appData.settings;
  const schedule = useProgramSchedule(programStartDate);
  const todayStr = getDateString();
  const restTimer = useRestTimer();
  const [activeTimerExercise, setActiveTimerExercise] = useState(null);

  const { dayInfo, currentCycle, weekInCycle, isDeloadWeek, isRestDay, programStarted } = schedule;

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
        sets: Array.from({ length: ex.sets }, () => ({
          weight: null,
          reps: null,
          completed: false,
        })),
      })),
    };
  });

  const isFinished = !!workoutLog.completedAt;

  // Get previous week's data for ghost text
  const previousLog = useMemo(() => {
    const prevDate = new Date();
    prevDate.setDate(prevDate.getDate() - 7);
    const prevStr = getDateString(prevDate);
    return appData.workoutLogs[prevStr];
  }, [appData.workoutLogs]);

  const getPreviousSets = useCallback(
    (exerciseName) => {
      if (!previousLog) return null;
      const prevEx = previousLog.exercises?.find((e) => e.name === exerciseName);
      return prevEx?.sets || null;
    },
    [previousLog]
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
        const dateStr = getDateString();
        onSaveWorkoutLog(dateStr, next);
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
              return { ...s, completed: !s.completed };
            }),
          };
        });

        const setWasCompleted = !prev.exercises[exerciseIndex].sets[setIndex].completed;
        if (setWasCompleted && restSeconds) {
          restTimer.start(restSeconds);
          setActiveTimerExercise(exerciseName);
        }

        const dateStr = getDateString();
        onSaveWorkoutLog(dateStr, next);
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
          <Coffee size={48} className="mb-4 text-accent" />
          <h2 className="text-2xl font-bold text-text-primary">Rest Day</h2>
          <p className="mt-2 text-sm text-text-secondary">{dayName}, {dateStr}</p>
          <p className="mt-4 text-sm text-text-secondary">
            Recovery is when growth happens. Eat well, sleep more, hydrate.
          </p>
        </div>
      </PageContainer>
    );
  }

  let exerciseGlobalIndex = 0;

  return (
    <PageContainer>
      {/* Header */}
      <div className="px-4 pb-3 pt-4">
        <p className="text-xs font-medium text-text-secondary">{dayName}, {dateStr}</p>
        <h1 className="mt-1 text-xl font-bold text-text-primary">
          {dayInfo?.workout || 'No Session'}
          <span className="ml-2 text-sm font-medium text-accent">{dayInfo?.focus}</span>
        </h1>
        <div className="mt-2 flex gap-2">
          <span className="rounded-md bg-info/20 px-2.5 py-1 text-xs font-semibold text-info-light">
            Cycle {currentCycle}
          </span>
          <span className="rounded-md bg-bg-card px-2.5 py-1 text-xs font-semibold text-text-secondary">
            Week {weekInCycle}
          </span>
          {isDeloadWeek && (
            <span className="rounded-md bg-accent/20 px-2.5 py-1 text-xs font-bold text-accent">
              DELOAD
            </span>
          )}
        </div>
        {isDeloadWeek && (
          <p className="mt-2 text-xs text-accent/80">50-60% weight, 2 sets per exercise</p>
        )}
      </div>

      {/* Main Exercises */}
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

      {/* Abs Section */}
      {absExercises.length > 0 && (
        <>
          <div className="mx-4 mb-3 mt-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-accent">
              ABS — Lower Abs & Obliques
            </h2>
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

      {/* Session Summary Footer */}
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
