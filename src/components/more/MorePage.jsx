import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import NutritionGuide from './NutritionGuide';
import WeeklyChecklist from './WeeklyChecklist';
import Settings from './Settings';

const ABOUT_TEXT =
  '12-Week Mass Gain Program. Push/Pull/Legs split, 6 days/week. Designed for hypertrophy and mass gain with progressive overload across 3 cycles.';

export default function MorePage({
  appData,
  onUpdateSettings,
  onSaveChecklist,
  onExportData,
  onImportData,
  onClearData,
}) {
  const [open, setOpen] = useState({});

  const toggle = (key) => {
    setOpen((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sections = [
    { key: 'nutrition', title: 'Nutrition Guide', content: <NutritionGuide /> },
    { key: 'checklist', title: 'Weekly Checklist', content: <WeeklyChecklist appData={appData} onSaveChecklist={onSaveChecklist} /> },
    { key: 'settings', title: 'Settings', content: <Settings appData={appData} onUpdateSettings={onUpdateSettings} onExportData={onExportData} onImportData={onImportData} onClearData={onClearData} /> },
    { key: 'about', title: 'About', content: <p className="text-sm" style={{ color: '#8B8FA3' }}>{ABOUT_TEXT}</p> },
  ];

  return (
    <PageContainer>
      <div className="px-4 pt-4 pb-2">
        <h1 className="font-display text-2xl font-bold uppercase tracking-wide" style={{ color: '#F0F0F5' }}>
          More
        </h1>
      </div>
      <div className="space-y-3 px-4 pb-8">
        {sections.map(({ key, title, content }) => {
          const isOpen = open[key];
          const Chevron = isOpen ? ChevronUp : ChevronDown;

          return (
            <div key={key}>
              <button
                onClick={() => toggle(key)}
                className="flex w-full items-center justify-between rounded-lg p-4 card-shadow"
                style={{
                  background: 'var(--color-surface)',
                  border: '1px solid var(--color-border-subtle)',
                }}
              >
                <span className="font-display text-base font-bold uppercase tracking-wider" style={{ color: '#F0F0F5' }}>
                  {title}
                </span>
                <Chevron size={18} style={{ color: '#555568' }} />
              </button>
              {isOpen && (
                <div
                  className="mt-2 rounded-lg p-4 card-shadow"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border-subtle)',
                  }}
                >
                  {content}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </PageContainer>
  );
}
