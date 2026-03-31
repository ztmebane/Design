import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'workout_app_data_v1';

const DEFAULT_DATA = {
  version: 1,
  settings: {
    programStartDate: new Date().toISOString().split('T')[0],
    units: 'lbs',
  },
  workoutLogs: {},
  foodLog: {},
  bodyMetrics: {},
  oneRepMaxes: {},
  weeklyChecklist: {},
};

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_DATA, ...parsed };
    }
  } catch (e) {
    console.error('Failed to load data:', e);
  }
  return { ...DEFAULT_DATA };
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    if (e.name === 'QuotaExceededError') {
      alert('Storage is full. Please export and clear old data.');
    }
    console.error('Failed to save data:', e);
  }
}

export function useAppData() {
  const [data, setData] = useState(loadData);

  const updateData = useCallback((updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      saveData(next);
      return next;
    });
  }, []);

  const updateSettings = useCallback((settings) => {
    updateData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...settings },
    }));
  }, [updateData]);

  const saveWorkoutLog = useCallback((dateStr, log) => {
    updateData((prev) => ({
      ...prev,
      workoutLogs: { ...prev.workoutLogs, [dateStr]: log },
    }));
  }, [updateData]);

  const saveFoodLog = useCallback((dateStr, log) => {
    updateData((prev) => ({
      ...prev,
      foodLog: { ...prev.foodLog, [dateStr]: log },
    }));
  }, [updateData]);

  const saveBodyMetrics = useCallback((weekNum, metrics) => {
    updateData((prev) => ({
      ...prev,
      bodyMetrics: { ...prev.bodyMetrics, [weekNum]: metrics },
    }));
  }, [updateData]);

  const saveOneRepMax = useCallback((liftName, weekNum, value) => {
    updateData((prev) => ({
      ...prev,
      oneRepMaxes: {
        ...prev.oneRepMaxes,
        [liftName]: { ...(prev.oneRepMaxes[liftName] || {}), [weekNum]: value },
      },
    }));
  }, [updateData]);

  const saveWeeklyChecklist = useCallback((weekNum, category, day, value) => {
    updateData((prev) => {
      const week = prev.weeklyChecklist[weekNum] || {};
      const cat = week[category] || {};
      return {
        ...prev,
        weeklyChecklist: {
          ...prev.weeklyChecklist,
          [weekNum]: { ...week, [category]: { ...cat, [day]: value } },
        },
      };
    });
  }, [updateData]);

  const exportData = useCallback(() => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `workout-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [data]);

  const importData = useCallback((jsonString) => {
    try {
      const imported = JSON.parse(jsonString);
      if (imported.version) {
        saveData(imported);
        setData(imported);
        return true;
      }
    } catch (e) {
      console.error('Import failed:', e);
    }
    return false;
  }, []);

  const clearData = useCallback(() => {
    const fresh = { ...DEFAULT_DATA };
    saveData(fresh);
    setData(fresh);
  }, []);

  return {
    data,
    updateData,
    updateSettings,
    saveWorkoutLog,
    saveFoodLog,
    saveBodyMetrics,
    saveOneRepMax,
    saveWeeklyChecklist,
    exportData,
    importData,
    clearData,
  };
}
