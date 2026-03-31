import { useMemo } from 'react';
import { SCHEDULE } from '../data/programData';

export function useProgramSchedule(programStartDate) {
  return useMemo(() => {
    const start = new Date(programStartDate + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffTime = today.getTime() - start.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        currentWeek: 1,
        currentCycle: 1,
        currentDayIndex: 0,
        dayInfo: SCHEDULE[0],
        isRestDay: false,
        isDeloadWeek: false,
        totalDays: diffDays,
        programStarted: false,
      };
    }

    const totalWeeks = Math.floor(diffDays / 7);
    const dayInWeek = diffDays % 7;
    const weekInProgram = (totalWeeks % 12) + 1;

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

  const totalWeeks = Math.floor(diffDays / 7);
  const dayInWeek = diffDays % 7;
  const weekInProgram = (totalWeeks % 12) + 1;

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
