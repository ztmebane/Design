import { useState } from 'react';
import BottomNav from './components/layout/BottomNav';
import TodayPage from './components/today/TodayPage';
import ProgramPage from './components/program/ProgramPage';
import ProgressPage from './components/progress/ProgressPage';
import FoodTrackerPage from './components/food/FoodTrackerPage';
import MorePage from './components/more/MorePage';
import { useAppData } from './hooks/useAppData';

export default function App() {
  const [activeTab, setActiveTab] = useState('today');
  const {
    data,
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
  } = useAppData();

  return (
    <div className="relative h-full w-full" style={{ background: 'var(--color-void)' }}>
      {activeTab === 'today' && (
        <TodayPage appData={data} onSaveWorkoutLog={saveWorkoutLog} />
      )}
      {activeTab === 'program' && <ProgramPage />}
      {activeTab === 'food' && (
        <FoodTrackerPage
          appData={data}
          onSaveFoodLog={saveFoodLog}
          onUpdateDailyTargets={updateDailyTargets}
          onToggleFavorite={toggleFavoriteFood}
          onSaveCustomFood={saveCustomFood}
          onRemoveCustomFood={removeCustomFood}
        />
      )}
      {activeTab === 'progress' && (
        <ProgressPage
          appData={data}
          onSaveBodyMetrics={saveBodyMetrics}
          onSaveOneRepMax={saveOneRepMax}
        />
      )}
      {activeTab === 'more' && (
        <MorePage
          appData={data}
          onUpdateSettings={updateSettings}
          onSaveChecklist={saveWeeklyChecklist}
          onExportData={exportData}
          onImportData={importData}
          onClearData={clearData}
        />
      )}
      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}
