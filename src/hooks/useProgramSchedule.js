import { useMemo } from 'react';
import { SCHEDULE } from '../data/programData';

// Map JS getDay() (0=Sun) to SCHEDULE index (0=Mon, 6=Sun)
function calendarDayToScheduleIndex(jsDay) {
  return jsDay === 0 ? 6 : jsDay - 1;
}

export function useProgramSchedule(programStartDate) {
  return useMemo(() => {
    const start = new Date(programStartDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Use actual calendar day of the week for workout selection
    const dayInWeek = calendarDayToScheduleIndex(today.getDay());

    // Use start date only to determine which cycle/week we're in
    const diffTime = today.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Find which Monday starts the current week
    const daysSinceMonday = dayInWeek; // 0=Mon already
    const currentMonday = new Date(today);
    currentMonday.setDate(currentMonday.getDate() - daysSinceMonday);
    const startMonday = new Date(start);
    const startDow = calendarDayToScheduleIndex(start.getDay());
    startMonday.setDate(startMonday.getDate() - startDow);

    const weeksDiff = Math.floor((currentMonday.getTime() - startMonday.getTime()) / (1000 * 60 * 60 * 24 * 7));

    if (diffDays < 0) {
      return {
        currentWeek: 1,
        currentCycle: 1,
        weekInCycle: 1,
        currentDayIndex: dayInWeek,
        dayInfo: SCHEDULE[dayInWeek],
        isRestDay: dayInWeek === 6,
        isDeloadWeek: false,
        totalDays: diffDays,
        programStarted: false,
      };
    }

    const weekInProgram = (weeksDiff % 12) + 1;

    let cycle, weekInCycle;
    if (weekInProgram <= 4) {
      cycle = 1;
      weekInCycle = weekInProgram;
    } else if (weekInProgram <= 8) {
      cycle = 2;
      weekInCycle = weekInProgram - 4;
    } else {
      cycle = 3;
      weekInCycle = weekInProgram - 8;
    }

    const isDeloadWeek = weekInCycle === 4;
    const dayInfo = SCHEDULE[dayInWeek] || null;
    const isRestDay = dayInWeek === 6;

    return {
      currentWeek: weekInProgram,
      currentCycle: cycle,
      weekInCycle,
      currentDayIndex: dayInWeek,
      dayInfo,
      isRestDay,
      isDeloadWeek,
      totalDays: diffDays,
      programStarted: true,
    };
  }, [programStartDate]);
}

export function getDateString(date = new Date()) {
  return date.toISOString().split('T')[0];
}

export function getScheduleForDate(programStartDate, targetDate) {
  const start = new Date(programStartDate + 'T00:00:00');
  const target = new Date(targetDate + 'T00:00:00');
  const diffDays = Math.floor((target.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return null;

  // Use actual calendar day for workout selection
  const dayInWeek = calendarDayToScheduleIndex(target.getDay());

  // Calculate week based on Monday-aligned weeks from start
  const daysSinceMonday = dayInWeek;
  const targetMonday = new Date(target);
  targetMonday.setDate(targetMonday.getDate() - daysSinceMonday);
  const startMonday = new Date(start);
  const startDow = calendarDayToScheduleIndex(start.getDay());
  startMonday.setDate(startMonday.getDate() - startDow);

  const weeksDiff = Math.floor((targetMonday.getTime() - startMonday.getTime()) / (1000 * 60 * 60 * 24 * 7));
  const weekInProgram = (weeksDiff % 12) + 1;

  let cycle;
  if (weekInProgram <= 4) cycle = 1;
  else if (weekInProgram <= 8) cycle = 2;
  else cycle = 3;

  let weekInCycle;
  if (cycle === 1) weekInCycle = weekInProgram;
  else if (cycle === 2) weekInCycle = weekInProgram - 4;
  else weekInCycle = weekInProgram - 8;

  return {
    cycle,
    weekInCycle,
    weekInProgram,
    dayIndex: dayInWeek,
    dayInfo: SCHEDULE[dayInWeek],
    isRestDay: dayInWeek === 6,
    isDeloadWeek: weekInCycle === 4,
  };
}
