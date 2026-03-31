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
      {/* Daily Targets */}
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-secondary">
          Daily Targets
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(stats).map(([key, value]) => (
            <div
              key={key}
              className="rounded-lg border border-border bg-bg-card p-3"
            >
              <p className="text-xs text-text-secondary">{statLabels[key]}</p>
              <p className="mt-1 text-sm font-semibold text-text-primary">{value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Meal Timing */}
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-secondary">
          Meal Timing
        </h3>
        <div className="space-y-2">
          {mealTiming.map((meal, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-bg-card p-3"
            >
              <p className="text-sm font-bold text-text-primary">{meal.name}</p>
              <p className="mt-1 text-sm text-text-secondary">{meal.details}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Supplements */}
      <div>
        <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-text-secondary">
          Supplements
        </h3>
        <div className="space-y-2">
          {supplements.map((supp, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-bg-card p-3"
            >
              <p className="text-sm font-bold text-text-primary">{supp.name}</p>
              <p className="mt-1 text-sm text-text-secondary">{supp.dose}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
