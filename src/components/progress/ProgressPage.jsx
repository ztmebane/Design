import { useState } from 'react';
import PageContainer from '../layout/PageContainer';
import BodyMetrics from './BodyMetrics';
import OneRepMaxTracker from './OneRepMaxTracker';
import WorkoutHistory from './WorkoutHistory';

const TABS = [
  { key: 'body', label: 'Body' },
  { key: '1rm', label: '1RM' },
  { key: 'history', label: 'History' },
];

export default function ProgressPage({ appData, onSaveBodyMetrics, onSaveOneRepMax }) {
  const [activeTab, setActiveTab] = useState('body');

  return (
    <PageContainer>
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-bold text-text-primary mb-4">Progress</h1>
      </div>
      {/* Segmented control */}
      <div className="flex bg-bg-card rounded-xl p-1 mx-4">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              activeTab === tab.key
                ? 'bg-accent text-bg-primary'
                : 'text-text-secondary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="px-4 pt-4">
        {activeTab === 'body' && (
          <BodyMetrics appData={appData} onSaveBodyMetrics={onSaveBodyMetrics} />
        )}
        {activeTab === '1rm' && (
          <OneRepMaxTracker appData={appData} onSaveOneRepMax={onSaveOneRepMax} />
        )}
        {activeTab === 'history' && (
          <WorkoutHistory appData={appData} />
        )}
      </div>
    </PageContainer>
  );
}
