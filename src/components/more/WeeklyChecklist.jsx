import { CHECKLIST_CATEGORIES } from '../../data/nutritionData';
import { useProgramSchedule } from '../../hooks/useProgramSchedule';

const DAY_HEADERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export default function WeeklyChecklist({ appData, onSaveChecklist }) {
  const { currentWeek } = useProgramSchedule(appData.settings.programStartDate);
  const weekNum = `week${currentWeek}`;
  const weekData = appData.weeklyChecklist?.[weekNum] || {};

  const isChecked = (category, dayKey) => {
    return weekData[category]?.[dayKey] === true;
  };

  const handleToggle = (category, dayKey) => {
    const current = isChecked(category, dayKey);
    onSaveChecklist(weekNum, category, dayKey, !current);
  };

  const score = CHECKLIST_CATEGORIES.reduce((total, category) => {
    return total + DAY_KEYS.reduce((dayTotal, dayKey) => {
      return dayTotal + (isChecked(category, dayKey) ? 1 : 0);
    }, 0);
  }, 0);

  return (
    <div className="space-y-4">
      <p className="text-center text-sm font-semibold text-text-secondary">
        Week {currentWeek} of 12
      </p>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              <th className="pb-2 text-left text-xs text-text-secondary" />
              {DAY_HEADERS.map((d, i) => (
                <th key={i} className="pb-2 text-center text-xs font-semibold text-text-secondary">
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CHECKLIST_CATEGORIES.map((category) => (
              <tr key={category}>
                <td className="py-1 pr-2 text-xs font-medium text-text-primary whitespace-nowrap">
                  {category}
                </td>
                {DAY_KEYS.map((dayKey) => {
                  const checked = isChecked(category, dayKey);
                  return (
                    <td key={dayKey} className="py-1 text-center">
                      <button
                        onClick={() => handleToggle(category, dayKey)}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-md text-sm font-bold transition-colors ${
                          checked
                            ? 'bg-success text-white'
                            : 'bg-bg-input text-text-ghost'
                        }`}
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

      <p className="text-center text-sm font-semibold text-accent">
        Weekly Score: {score}/42
      </p>
    </div>
  );
}
