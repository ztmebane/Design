import { useState, useMemo, useCallback, useRef } from 'react';
import { Search, Plus, Minus, X, Trash2, ChevronDown, ChevronUp, Zap, Crosshair, Target } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import { FOOD_DATABASE } from '../../data/foodDatabase';

const DAILY_TARGETS = {
  calories: { min: 3300, max: 3700, label: 'KCAL', unit: '', neon: '#ff003c', glow: '0 0 8px #ff003c, 0 0 20px #ff003c44' },
  protein: { min: 197, max: 237, label: 'PROT', unit: 'g', neon: '#00f0ff', glow: '0 0 8px #00f0ff, 0 0 20px #00f0ff44' },
  carbs: { min: 394, max: 493, label: 'CARB', unit: 'g', neon: '#f0e030', glow: '0 0 8px #f0e030, 0 0 20px #f0e03044' },
  fat: { min: 69, max: 89, label: 'FAT', unit: 'g', neon: '#c050ff', glow: '0 0 8px #c050ff, 0 0 20px #c050ff44' },
};

const MEAL_LABELS = ['Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Pre-Workout', 'Post-Workout'];
const CATEGORIES = ['All', ...new Set(FOOD_DATABASE.map((f) => f.category))];

function getDateKey(date = new Date()) {
  return date.toISOString().split('T')[0];
}

// Cyberpunk ring gauge
function RingGauge({ current, min, max, neon, glow, label, unit, size = 80 }) {
  const mid = (min + max) / 2;
  const pct = Math.min(current / mid, 1.3);
  const inRange = current >= min && current <= max;
  const over = current > max;
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = circ * Math.min(pct, 1);
  const activeColor = over ? '#ff003c' : inRange ? '#34C759' : neon;

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="drop-shadow-sm" style={{ filter: `drop-shadow(${glow.split(',')[0]})` }}>
        {/* Track */}
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#1a1a28" strokeWidth="5" />
        {/* Progress */}
        <circle
          cx={size/2} cy={size/2} r={r}
          fill="none" stroke={activeColor} strokeWidth="5"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: 'stroke-dasharray 0.5s ease, stroke 0.3s ease' }}
        />
        {/* Center text */}
        <text x={size/2} y={size/2 - 4} textAnchor="middle" fill={activeColor} fontSize="14" fontWeight="800" fontFamily="monospace">
          {Math.round(current)}
        </text>
        <text x={size/2} y={size/2 + 10} textAnchor="middle" fill="#666680" fontSize="8" fontFamily="monospace" letterSpacing="1">
          {label}
        </text>
      </svg>
      <p className="mt-1 text-center font-mono text-[9px] tracking-wide" style={{ color: '#666680' }}>
        {min}-{max}{unit}
      </p>
    </div>
  );
}

export default function FoodTrackerPage({ appData, onSaveFoodLog }) {
  const todayKey = getDateKey();
  const todayLog = appData.foodLog?.[todayKey] || { meals: {} };

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSearch, setShowSearch] = useState(false);
  const [addingToMeal, setAddingToMeal] = useState(null);
  const [servingMultiplier, setServingMultiplier] = useState({});
  const [expandedMeal, setExpandedMeal] = useState(null);
  const searchRef = useRef(null);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim() && selectedCategory === 'All') return [];
    let results = FOOD_DATABASE;
    if (selectedCategory !== 'All') {
      results = results.filter((f) => f.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter((f) => f.name.toLowerCase().includes(q));
    }
    return results.slice(0, 50);
  }, [searchQuery, selectedCategory]);

  const dailyTotals = useMemo(() => {
    const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    Object.values(todayLog.meals || {}).forEach((mealItems) => {
      mealItems.forEach((item) => {
        totals.calories += item.calories * item.servings;
        totals.protein += item.protein * item.servings;
        totals.carbs += item.carbs * item.servings;
        totals.fat += item.fat * item.servings;
      });
    });
    return totals;
  }, [todayLog]);

  const getMealTotals = useCallback((mealName) => {
    const items = todayLog.meals?.[mealName] || [];
    const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, count: items.length };
    items.forEach((item) => {
      totals.calories += item.calories * item.servings;
      totals.protein += item.protein * item.servings;
      totals.carbs += item.carbs * item.servings;
      totals.fat += item.fat * item.servings;
    });
    return totals;
  }, [todayLog]);

  const addFood = useCallback((food, mealName) => {
    const mult = servingMultiplier[food.id] || 1;
    const entry = {
      id: food.id,
      name: food.name,
      serving: food.serving,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      servings: mult,
      addedAt: Date.now(),
    };
    const updated = { ...todayLog };
    updated.meals = { ...updated.meals };
    updated.meals[mealName] = [...(updated.meals[mealName] || []), entry];
    onSaveFoodLog(todayKey, updated);
    setServingMultiplier((p) => ({ ...p, [food.id]: 1 }));
  }, [todayLog, todayKey, onSaveFoodLog, servingMultiplier]);

  const removeFood = useCallback((mealName, index) => {
    const updated = { ...todayLog };
    updated.meals = { ...updated.meals };
    updated.meals[mealName] = [...(updated.meals[mealName] || [])];
    updated.meals[mealName].splice(index, 1);
    onSaveFoodLog(todayKey, updated);
  }, [todayLog, todayKey, onSaveFoodLog]);

  const openSearch = (mealName) => {
    setAddingToMeal(mealName);
    setShowSearch(true);
    setSearchQuery('');
    setSelectedCategory('All');
    setTimeout(() => searchRef.current?.focus(), 100);
  };

  const closeSearch = () => {
    setShowSearch(false);
    setAddingToMeal(null);
    setSearchQuery('');
  };

  const today = new Date();
  const dateStr = today.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

  return (
    <PageContainer>
      {/* Scanline overlay */}
      <div className="pointer-events-none fixed inset-0 z-[1]" style={{
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.015) 2px, rgba(0,240,255,0.015) 4px)',
      }} />

      {/* Header */}
      <div className="relative px-4 pt-4 pb-2 z-[2]">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase" style={{ color: '#00f0ff88' }}>
              {dateStr} // INTAKE MONITOR
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight" style={{
              color: '#00f0ff',
              textShadow: '0 0 10px #00f0ff66, 0 0 30px #00f0ff22',
              fontFamily: '"SF Pro Display", system-ui, sans-serif',
            }}>
              FUEL TRACKER
            </h1>
          </div>
          <button
            onClick={() => openSearch(MEAL_LABELS[0])}
            className="flex h-11 w-11 items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, #00f0ff22, #00f0ff08)',
              border: '1px solid #00f0ff44',
              borderRadius: 8,
              boxShadow: '0 0 12px #00f0ff22, inset 0 0 8px #00f0ff11',
            }}
          >
            <Plus size={20} strokeWidth={2.5} style={{ color: '#00f0ff' }} />
          </button>
        </div>

        {/* Neon divider */}
        <div className="mt-3 h-px" style={{
          background: 'linear-gradient(90deg, #00f0ff00, #00f0ff66, #c050ff66, #ff003c66, #ff003c00)',
        }} />
      </div>

      {/* Ring Gauges */}
      <div className="relative z-[2] flex justify-around px-2 py-3">
        {Object.entries(DAILY_TARGETS).map(([key, target]) => (
          <RingGauge
            key={key}
            current={dailyTotals[key]}
            min={target.min}
            max={target.max}
            neon={target.neon}
            glow={target.glow}
            label={target.label}
            unit={target.unit}
            size={76}
          />
        ))}
      </div>

      {/* Macro split bar */}
      <div className="relative z-[2] px-4 pb-4">
        <div className="h-2 overflow-hidden" style={{
          background: '#0a0a14',
          border: '1px solid #1a1a2e',
          borderRadius: 2,
        }}>
          {dailyTotals.calories > 0 && (
            <div className="flex h-full">
              <div style={{
                width: `${((dailyTotals.protein * 4) / dailyTotals.calories) * 100}%`,
                background: '#00f0ff',
                boxShadow: '0 0 6px #00f0ff88',
                transition: 'width 0.3s ease',
              }} />
              <div style={{
                width: `${((dailyTotals.carbs * 4) / dailyTotals.calories) * 100}%`,
                background: '#f0e030',
                boxShadow: '0 0 6px #f0e03088',
                transition: 'width 0.3s ease',
              }} />
              <div style={{
                width: `${((dailyTotals.fat * 9) / dailyTotals.calories) * 100}%`,
                background: '#c050ff',
                boxShadow: '0 0 6px #c050ff88',
                transition: 'width 0.3s ease',
              }} />
            </div>
          )}
        </div>
        <div className="flex justify-between mt-1.5">
          <span className="font-mono text-[9px] tracking-wider" style={{ color: '#00f0ff' }}>
            P:{dailyTotals.calories > 0 ? Math.round((dailyTotals.protein * 4 / dailyTotals.calories) * 100) : 0}%
          </span>
          <span className="font-mono text-[9px] tracking-wider" style={{ color: '#f0e030' }}>
            C:{dailyTotals.calories > 0 ? Math.round((dailyTotals.carbs * 4 / dailyTotals.calories) * 100) : 0}%
          </span>
          <span className="font-mono text-[9px] tracking-wider" style={{ color: '#c050ff' }}>
            F:{dailyTotals.calories > 0 ? Math.round((dailyTotals.fat * 9 / dailyTotals.calories) * 100) : 0}%
          </span>
        </div>
      </div>

      {/* Meals */}
      <div className="relative z-[2] px-4 pb-32">
        {MEAL_LABELS.map((meal, mealIdx) => {
          const totals = getMealTotals(meal);
          const items = todayLog.meals?.[meal] || [];
          const isExpanded = expandedMeal === meal;

          return (
            <div key={meal} className="mb-3 overflow-hidden" style={{
              background: 'linear-gradient(180deg, #0e0e1a, #0a0a14)',
              border: '1px solid #1a1a2e',
              borderLeft: isExpanded ? '2px solid #00f0ff' : '1px solid #1a1a2e',
              borderRadius: 6,
              boxShadow: isExpanded ? '0 0 12px #00f0ff11, inset 0 0 20px #00f0ff05' : 'none',
              transition: 'all 0.2s ease',
            }}>
              <button
                onClick={() => setExpandedMeal(isExpanded ? null : meal)}
                className="flex w-full items-center justify-between p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center" style={{
                    border: '1px solid #00f0ff44',
                    borderRadius: 4,
                    background: '#00f0ff08',
                  }}>
                    <span className="font-mono text-[9px] font-bold" style={{ color: '#00f0ff88' }}>
                      {String(mealIdx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider" style={{ color: '#e0e0f0' }}>
                    {meal}
                  </span>
                  {totals.count > 0 && (
                    <span className="font-mono text-[9px] px-1.5 py-0.5" style={{
                      color: '#00f0ff',
                      background: '#00f0ff11',
                      border: '1px solid #00f0ff33',
                      borderRadius: 3,
                    }}>
                      {totals.count}x
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {totals.calories > 0 && (
                    <span className="font-mono text-xs font-bold tabular-nums" style={{
                      color: '#ff003c',
                      textShadow: '0 0 6px #ff003c44',
                    }}>
                      {Math.round(totals.calories)}
                    </span>
                  )}
                  {isExpanded
                    ? <ChevronUp size={14} style={{ color: '#00f0ff66' }} />
                    : <ChevronDown size={14} style={{ color: '#444460' }} />
                  }
                </div>
              </button>

              {isExpanded && (
                <div style={{ borderTop: '1px solid #1a1a2e' }}>
                  {items.length > 0 && (
                    <div>
                      {items.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2 px-3 py-2.5" style={{
                          borderBottom: idx < items.length - 1 ? '1px solid #12121e' : 'none',
                        }}>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm truncate" style={{ color: '#c8c8e0' }}>{item.name}</p>
                            <p className="font-mono text-[9px] mt-0.5" style={{ color: '#555570' }}>
                              {item.servings > 1 ? `${item.servings}x ` : ''}{item.serving}
                              <span className="ml-2" style={{ color: '#ff003c99' }}>
                                {Math.round(item.calories * item.servings)}
                              </span>
                              <span className="ml-1" style={{ color: '#444460' }}>
                                {Math.round(item.protein * item.servings)}p {Math.round(item.carbs * item.servings)}c {Math.round(item.fat * item.servings)}f
                              </span>
                            </p>
                          </div>
                          <button
                            onClick={() => removeFood(meal, idx)}
                            className="flex h-8 w-8 shrink-0 items-center justify-center"
                            style={{ color: '#ff003c66' }}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {items.length > 1 && (
                    <div className="px-3 py-2" style={{
                      borderTop: '1px solid #1a1a2e',
                      background: '#08080f',
                    }}>
                      <p className="font-mono text-[9px] tracking-wider" style={{ color: '#666680' }}>
                        TOTAL: <span style={{ color: '#ff003c' }}>{Math.round(totals.calories)}</span> cal
                        <span className="ml-2" style={{ color: '#00f0ff99' }}>{Math.round(totals.protein)}p</span>
                        <span className="ml-1" style={{ color: '#f0e03099' }}>{Math.round(totals.carbs)}c</span>
                        <span className="ml-1" style={{ color: '#c050ff99' }}>{Math.round(totals.fat)}f</span>
                      </p>
                    </div>
                  )}

                  <button
                    onClick={() => openSearch(meal)}
                    className="flex w-full items-center justify-center gap-2 py-3 font-mono text-xs font-bold uppercase tracking-wider"
                    style={{
                      borderTop: '1px solid #1a1a2e',
                      color: '#00f0ff',
                      background: '#00f0ff06',
                    }}
                  >
                    <Plus size={14} /> ADD ITEM
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Search Overlay — cyberpunk styled */}
      {showSearch && (
        <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: '#06060c' }}>
          {/* Scanline on search too */}
          <div className="pointer-events-none fixed inset-0 z-[61]" style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.012) 2px, rgba(0,240,255,0.012) 4px)',
          }} />

          {/* Search header */}
          <div className="relative z-[62] px-4 pt-3 pb-3" style={{
            background: 'linear-gradient(180deg, #0e0e1a, #08080f)',
            borderBottom: '1px solid #00f0ff33',
            boxShadow: '0 2px 20px #00f0ff11',
            paddingTop: 'max(env(safe-area-inset-top), 12px)',
          }}>
            <div className="flex items-center gap-3 mb-3">
              <button onClick={closeSearch} className="p-1" style={{ color: '#ff003c' }}>
                <X size={22} />
              </button>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.15em]" style={{ color: '#00f0ff' }}>
                {addingToMeal} // ADD ITEM
              </span>
            </div>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#00f0ff44' }} />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="SEARCH DATABASE..."
                className="h-11 w-full pl-9 pr-3 font-mono text-sm placeholder:uppercase"
                style={{
                  fontSize: 16,
                  background: '#0a0a14',
                  border: '1px solid #00f0ff33',
                  borderRadius: 6,
                  color: '#e0e0f0',
                  caretColor: '#00f0ff',
                  outline: 'none',
                }}
                onFocus={(e) => e.target.style.borderColor = '#00f0ff88'}
                onBlur={(e) => e.target.style.borderColor = '#00f0ff33'}
              />
            </div>

            {/* Category pills */}
            <div className="mt-3 flex gap-2 overflow-x-auto smooth-scroll pb-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="shrink-0 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider transition-all"
                  style={selectedCategory === cat ? {
                    background: '#00f0ff',
                    color: '#06060c',
                    borderRadius: 4,
                    boxShadow: '0 0 10px #00f0ff44',
                  } : {
                    background: '#12121e',
                    color: '#666680',
                    border: '1px solid #1a1a2e',
                    borderRadius: 4,
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Results */}
          <div className="relative z-[62] flex-1 overflow-y-auto smooth-scroll pb-8">
            {searchResults.length === 0 && searchQuery.trim() === '' && selectedCategory === 'All' ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <Crosshair size={40} style={{ color: '#00f0ff22' }} />
                <p className="mt-4 font-mono text-xs uppercase tracking-wider" style={{ color: '#444460' }}>
                  Search database or select category
                </p>
              </div>
            ) : searchResults.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <p className="font-mono text-xs uppercase tracking-wider" style={{ color: '#ff003c66' }}>
                  NO MATCHES FOUND
                </p>
              </div>
            ) : (
              <div>
                {searchResults.map((food, idx) => {
                  const mult = servingMultiplier[food.id] || 1;
                  return (
                    <div key={food.id} className="px-4 py-3" style={{
                      borderBottom: '1px solid #12121e',
                    }}>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold" style={{ color: '#d0d0e8' }}>{food.name}</p>
                          <p className="font-mono text-[9px] mt-0.5" style={{ color: '#444460' }}>{food.serving}</p>
                          <div className="flex gap-3 mt-1 font-mono text-[10px] tabular-nums">
                            <span style={{ color: '#ff003c', textShadow: '0 0 4px #ff003c44' }}>{Math.round(food.calories * mult)}</span>
                            <span style={{ color: '#00f0ff99' }}>{Math.round(food.protein * mult)}p</span>
                            <span style={{ color: '#f0e03099' }}>{Math.round(food.carbs * mult)}c</span>
                            <span style={{ color: '#c050ff99' }}>{Math.round(food.fat * mult)}f</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-0" style={{
                            background: '#0a0a14',
                            border: '1px solid #1a1a2e',
                            borderRadius: 6,
                          }}>
                            <button
                              onClick={() => setServingMultiplier((p) => ({ ...p, [food.id]: Math.max(0.5, (p[food.id] || 1) - 0.5) }))}
                              className="flex h-8 w-8 items-center justify-center"
                              style={{ color: '#666680' }}
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center font-mono text-[11px] font-bold tabular-nums" style={{ color: '#e0e0f0' }}>
                              {mult}
                            </span>
                            <button
                              onClick={() => setServingMultiplier((p) => ({ ...p, [food.id]: (p[food.id] || 1) + 0.5 }))}
                              className="flex h-8 w-8 items-center justify-center"
                              style={{ color: '#666680' }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <button
                            onClick={() => addFood(food, addingToMeal)}
                            className="flex h-9 w-9 items-center justify-center"
                            style={{
                              background: 'linear-gradient(135deg, #00f0ff22, #00f0ff11)',
                              border: '1px solid #00f0ff55',
                              borderRadius: 6,
                              color: '#00f0ff',
                              boxShadow: '0 0 8px #00f0ff22',
                            }}
                          >
                            <Plus size={16} strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
