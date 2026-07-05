import { useState, useCallback } from 'react';

const STORAGE_KEY = 'workout_app_data_v1';
const CURRENT_SCHEMA = 2;

const DEFAULT_DATA = {
  version: 1,
  schemaVersion: CURRENT_SCHEMA,
  settings: {
    programStartDate: new Date().toISOString().split('T')[0],
    units: 'lbs',
  },
  workoutLogs: {},
  foodLog: {},
  bodyMetrics: {},
  oneRepMaxes: {},
  weeklyChecklist: {},
  customFoods: [],
  favoriteFoods: [],
  dailyTargets: { calories: 3500, protein: 230, carbs: 440, fat: 80 },
};

function migrateData(data) {
  if (!data.schemaVersion || data.schemaVersion < 2) {
    const logs = data.workoutLogs || {};
    Object.keys(logs).forEach((dateKey) => {
      const log = logs[dateKey];
      if (log.exercises) {
        log.exercises.forEach((ex) => {
          if (ex.sets) {
            ex.sets = ex.sets.map((s, idx) => ({
              ...s,
              setNumber: s.setNumber ?? idx + 1,
              timestamp: s.timestamp ?? null,
            }));
          }
        });
      }
    });
    data.schemaVersion = 2;
    data.customFoods = data.customFoods || [];
    data.favoriteFoods = data.favoriteFoods || [];
    data.dailyTargets = data.dailyTargets || DEFAULT_DATA.dailyTargets;
  }
  return data;
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      let parsed = JSON.parse(raw);
      parsed = { ...DEFAULT_DATA, ...parsed };
      parsed = migrateData(parsed);
      return parsed;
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

  const updateDailyTargets = useCallback((targets) => {
    updateData((prev) => ({
      ...prev,
      dailyTargets: { ...prev.dailyTargets, ...targets },
    }));
  }, [updateData]);

  const toggleFavoriteFood = useCallback((foodId) => {
    updateData((prev) => {
      const favs = prev.favoriteFoods || [];
      const next = favs.includes(foodId)
        ? favs.filter((id) => id !== foodId)
        : [...favs, foodId];
      return { ...prev, favoriteFoods: next };
    });
  }, [updateData]);

  const saveCustomFood = useCallback((food) => {
    updateData((prev) => ({
      ...prev,
      customFoods: [...(prev.customFoods || []), food],
    }));
  }, [updateData]);

  const removeCustomFood = useCallback((foodId) => {
    updateData((prev) => ({
      ...prev,
      customFoods: (prev.customFoods || []).filter((f) => f.id !== foodId),
    }));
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
      let imported = JSON.parse(jsonString);
      if (imported.version) {
        imported = migrateData({ ...DEFAULT_DATA, ...imported });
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
    updateDailyTargets,
    toggleFavoriteFood,
    saveCustomFood,
    removeCustomFood,
    exportData,
    importData,
    clearData,
  };
}
