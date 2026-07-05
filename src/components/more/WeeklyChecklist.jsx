import { CHECKLIST_CATEGORIES } from '../../data/nutritionData';
import { useProgramSchedule } from '../../hooks/useProgramSchedule';

const DAY_HEADERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export default function WeeklyChecklist({ appData, onSaveChecklist }) {
  const { currentWeek } = useProgramSchedule(appData.settings.programStartDate);
  const weekNum = `week${currentWeek}`;
  const weekData = appData.weeklyChecklist?.[weekNum] || {};

  const isChecked = (category, dayKey) => weekData[category]?.[dayKey] === true;

  const handleToggle = (category, dayKey) => {
    onSaveChecklist(weekNum, category, dayKey, !isChecked(category, dayKey));
  };

  const score = CHECKLIST_CATEGORIES.reduce((total, category) => {
    return total + DAY_KEYS.reduce((dayTotal, dayKey) => dayTotal + (isChecked(category, dayKey) ? 1 : 0), 0);
  }, 0);

  return (
    <div className="space-y-4">
      <p className="font-display text-center text-sm font-bold uppercase tracking-wider" style={{ color: '#8B8FA3' }}>
        Week {currentWeek} of 12
      </p>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="pb-2 text-left text-xs" style={{ color: '#555568' }} />
              {DAY_HEADERS.map((d, i) => (
                <th key={i} className="font-display pb-2 text-center text-[10px] font-bold uppercase" style={{ color: '#555568' }}>
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHECKLIST_CATEGORIES.map((category) => (
              <tr key={category}>
                <td className="py-1 pr-2 text-xs font-medium whitespace-nowrap" style={{ color: '#F0F0F5' }}>
                  {category}
                </td>
                {DAY_KEYS.map((dayKey) => {
                  const checked = isChecked(category, dayKey);
                  return (
                    <td key={dayKey} className="py-1 text-center">
                      <button
                        onClick={() => handleToggle(category, dayKey)}
                        className="inline-flex h-8 w-8 items-center justify-center rounded text-xs font-bold transition-all"
                        style={checked ? {
                          background: 'rgba(52, 199, 89, 0.15)',
                          color: '#34C759',
                          border: '1px solid rgba(52, 199, 89, 0.3)',
                        } : {
                          background: 'var(--color-raised)',
                          color: '#555568',
                          border: '1px solid var(--color-border-subtle)',
                        }}
                      >
                        {checked ? '✓' : '✗'}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="font-mono text-center text-sm font-bold" style={{ color: '#E8A838' }}>
        Score: {score}/42
      </p>
    </div>
  );
}
