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
    {
      key: 'nutrition',
      title: 'Nutrition Guide',
      content: <NutritionGuide />,
    },
    {
      key: 'checklist',
      title: 'Weekly Checklist',
      content: (
        <WeeklyChecklist appData={appData} onSaveChecklist={onSaveChecklist} />
      ),
    },
    {
      key: 'settings',
      title: 'Settings',
      content: (
        <Settings
          appData={appData}
          onUpdateSettings={onUpdateSettings}
          onExportData={onExportData}
          onImportData={onImportData}
          onClearData={onClearData}
        />
      ),
    },
    {
      key: 'about',
      title: 'About',
      content: <p className="text-sm text-text-secondary">{ABOUT_TEXT}</p>,
    },
  ];

  return (
    <PageContainer>
      <div className="space-y-3 p-4">
        {sections.map(({ key, title, content }) => {
          const isOpen = open[key];
          const Chevron = isOpen ? ChevronUp : ChevronDown;

          return (
            <div key={key}>
              <button
                onClick={() => toggle(key)}
                className="flex w-full items-center justify-between rounded-lg border border-border bg-bg-card p-4"
              >
                <span className="text-base font-semibold text-text-primary">
                  {title}
                </span>
                <Chevron size={20} className="text-text-secondary" />
              </button>
              {isOpen && (
                <div className="mt-2 rounded-lg border border-border bg-bg-card p-4">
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
