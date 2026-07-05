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
        <h1 className="font-display text-2xl font-bold uppercase tracking-wide" style={{ color: '#F0F0F5' }}>
          Progress
        </h1>
      </div>
      <div
        className="flex rounded-lg p-1 mx-4"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}
      >
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className="font-display flex-1 rounded-md py-2.5 text-sm font-bold uppercase tracking-wider transition-colors"
            style={activeTab === tab.key
              ? { background: '#E8A838', color: '#06080C' }
              : { color: '#8B8FA3' }
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="px-4 pt-4">
        {activeTab === 'body' && <BodyMetrics appData={appData} onSaveBodyMetrics={onSaveBodyMetrics} />}
        {activeTab === '1rm' && <OneRepMaxTracker appData={appData} onSaveOneRepMax={onSaveOneRepMax} />}
        {activeTab === 'history' && <WorkoutHistory appData={appData} />}
      </div>
    </PageContainer>
  );
}
