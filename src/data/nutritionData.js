export const NUTRITION_DATA = {
  stats: {
    currentWeight: "197 lbs",
    height: "6'0\"",
    estimatedTDEE: "~3,000-3,200 kcal",
    surplusTarget: "+300-500 kcal/day",
    dailyCalories: "3,300-3,700 kcal",
    protein: "197-237 g/day (1.0-1.2 g/lb)",
    carbs: "394-493 g/day (2.0-2.5 g/lb)",
    fat: "69-89 g/day (0.35-0.45 g/lb)",
    weightGainTarget: "0.5-1.0 lb per week",
    waterIntake: "1 gallon / day minimum",
  },
  mealTiming: [
    { name: "Pre-Workout (60-90 min before)", details: "40-50g protein, 60-80g carbs, low fat" },
    { name: "Intra-Workout (optional)", details: "BCAA / EAA + 30-40g fast carbs" },
    { name: "Post-Workout (within 60 min)", details: "40-50g protein, 60-80g carbs, moderate fat" },
    { name: "Remaining Meals (3-4)", details: "Distribute rest of macros evenly" },
    { name: "Before Bed", details: "Casein protein or cottage cheese (slow digesting)" },
  ],
  supplements: [
    { name: "Creatine Monohydrate", dose: "5g daily" },
    { name: "Whey Protein Isolate", dose: "As needed to hit protein targets" },
    { name: "Casein Protein", dose: "Before bed for slow-release amino acids" },
    { name: "Caffeine (Pre-Workout)", dose: "200-400mg, 30-60 min pre-training" },
    { name: "Vitamin D3", dose: "2000-5000 IU daily" },
    { name: "Omega-3 (Fish Oil)", dose: "2-3g EPA+DHA daily" },
    { name: "Magnesium Glycinate", dose: "200-400mg before bed" },
  ],
};

export const CHECKLIST_CATEGORIES = [
  "TRAINING COMPLETED",
  "PROTEIN TARGET HIT",
  "CALORIE TARGET HIT",
  "7+ HRS SLEEP",
  "1 GAL WATER",
  "CREATINE TAKEN",
];
