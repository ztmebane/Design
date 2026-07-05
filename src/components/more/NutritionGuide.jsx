import { NUTRITION_DATA } from '../../data/nutritionData';

const statLabels = {
  currentWeight: 'Current Weight',
  height: 'Height',
  estimatedTDEE: 'Estimated TDEE',
  surplusTarget: 'Surplus Target',
  dailyCalories: 'Daily Calories',
  protein: 'Protein',
  carbs: 'Carbs',
  fat: 'Fat',
  weightGainTarget: 'Weight Gain Target',
  waterIntake: 'Water Intake',
};

export default function NutritionGuide() {
  const { stats, mealTiming, supplements } = NUTRITION_DATA;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display mb-3 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: '#8B8FA3' }}>
          Daily Targets
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(stats).map(([key, value]) => (
            <div
              key={key}
              className="rounded-lg p-3"
              style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
            >
              <p className="font-display text-[10px] font-semibold uppercase tracking-wider" style={{ color: '#555568' }}>
                {statLabels[key]}
              </p>
              <p className="font-mono mt-1 text-sm font-bold" style={{ color: '#F0F0F5' }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display mb-3 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: '#8B8FA3' }}>
          Meal Timing
        </h3>
        <div className="space-y-2">
          {mealTiming.map((meal, i) => (
            <div
              key={i}
              className="rounded-lg p-3"
              style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
            >
              <p className="font-display text-sm font-bold" style={{ color: '#F0F0F5' }}>{meal.name}</p>
              <p className="mt-1 text-sm" style={{ color: '#8B8FA3' }}>{meal.details}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display mb-3 text-[11px] font-bold uppercase tracking-[0.12em]" style={{ color: '#8B8FA3' }}>
          Supplements
        </h3>
        <div className="space-y-2">
          {supplements.map((supp, i) => (
            <div
              key={i}
              className="rounded-lg p-3"
              style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}
            >
              <p className="font-display text-sm font-bold" style={{ color: '#E8A838' }}>{supp.name}</p>
              <p className="mt-1 text-sm" style={{ color: '#8B8FA3' }}>{supp.dose}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
