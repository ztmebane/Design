import { useState, useMemo, useCallback, useRef } from 'react';
import { Search, Plus, Minus, X, Trash2, ChevronDown, ChevronUp, Heart, Zap } from 'lucide-react';
import PageContainer from '../layout/PageContainer';
import { FOOD_DATABASE, FOOD_CATEGORIES } from '../../data/foodDatabase';

const MEAL_SLOTS = ['Pre-Workout', 'Post-Workout', 'Meal 1', 'Meal 2', 'Meal 3', 'Snacks'];

function getDateKey(date = new Date()) {
  return date.toISOString().split('T')[0];
}

function getMacrosForFood(food, methodKey, servingGrams) {
  const method = food.methods[methodKey];
  if (!method) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
  const m = method.per100g;
  const factor = servingGrams / 100;
  return {
    calories: Math.round(m.calories * factor),
    protein: Math.round(m.protein * factor * 10) / 10,
    carbs: Math.round(m.carbs * factor * 10) / 10,
    fat: Math.round(m.fat * factor * 10) / 10,
  };
}

function MacroBar({ label, current, target, color }) {
  const pct = target > 0 ? Math.min((current / target) * 100, 100) : 0;
  const over = current > target;
  return (
    <div className="flex-1">
      <div className="flex items-baseline justify-between mb-1">
        <span className="font-display text-[9px] font-bold uppercase tracking-[0.1em]" style={{ color }}>{label}</span>
        <span className="font-mono text-[10px] font-bold tabular-nums" style={{ color: over ? '#FF453A' : '#F0F0F5' }}>
          {Math.round(current)}<span style={{ color: '#555568' }}>/{target}</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            background: over ? '#FF453A' : color,
            boxShadow: pct > 10 ? `0 0 8px ${color}44` : 'none',
          }}
        />
      </div>
    </div>
  );
}

export default function FoodTrackerPage({ appData, onSaveFoodLog, onToggleFavorite }) {
  const todayKey = getDateKey();
  const todayLog = appData.foodLog?.[todayKey] || { meals: {} };
  const targets = appData.dailyTargets || { calories: 3500, protein: 230, carbs: 440, fat: 80 };
  const favorites = appData.favoriteFoods || [];

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showSearch, setShowSearch] = useState(false);
  const [addingToMeal, setAddingToMeal] = useState(null);
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [selectedMethods, setSelectedMethods] = useState({});
  const [servingGrams, setServingGrams] = useState({});
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [quickAdd, setQuickAdd] = useState({ name: '', calories: '', protein: '', carbs: '', fat: '' });
  const searchRef = useRef(null);

  const allFoods = useMemo(() => {
    const custom = (appData.customFoods || []).map((f) => ({ ...f, isCustom: true }));
    return [...FOOD_DATABASE, ...custom];
  }, [appData.customFoods]);

  const searchResults = useMemo(() => {
    let results = allFoods;
    if (selectedCategory === 'Favorites') {
      results = results.filter((f) => favorites.includes(f.id));
    } else if (selectedCategory !== 'All') {
      results = results.filter((f) => f.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter((f) => f.name.toLowerCase().includes(q));
    }
    if (!searchQuery.trim() && selectedCategory === 'All') return [];
    return results.slice(0, 50);
  }, [searchQuery, selectedCategory, allFoods, favorites]);

  const dailyTotals = useMemo(() => {
    const totals = { calories: 0, protein: 0, carbs: 0, fat: 0 };
    Object.values(todayLog.meals || {}).forEach((items) => {
      items.forEach((item) => {
        totals.calories += item.calories;
        totals.protein += item.protein;
        totals.carbs += item.carbs;
        totals.fat += item.fat;
      });
    });
    return totals;
  }, [todayLog]);

  const getMealTotals = useCallback((mealName) => {
    const items = todayLog.meals?.[mealName] || [];
    const totals = { calories: 0, protein: 0, carbs: 0, fat: 0, count: items.length };
    items.forEach((item) => {
      totals.calories += item.calories;
      totals.protein += item.protein;
      totals.carbs += item.carbs;
      totals.fat += item.fat;
    });
    return totals;
  }, [todayLog]);

  const addFood = useCallback((food, mealName) => {
    const methodKeys = Object.keys(food.methods);
    const method = selectedMethods[food.id] || methodKeys[0];
    const grams = servingGrams[food.id] || food.defaultServing;
    const macros = getMacrosForFood(food, method, grams);
    const entry = {
      id: food.id,
      name: food.name,
      method: food.methods[method]?.label || method,
      grams,
      ...macros,
      addedAt: Date.now(),
    };
    const updated = { ...todayLog, meals: { ...todayLog.meals } };
    updated.meals[mealName] = [...(updated.meals[mealName] || []), entry];
    onSaveFoodLog(todayKey, updated);
    setServingGrams((p) => ({ ...p, [food.id]: food.defaultServing }));
  }, [todayLog, todayKey, onSaveFoodLog, selectedMethods, servingGrams]);

  const removeFood = useCallback((mealName, index) => {
    const updated = { ...todayLog, meals: { ...todayLog.meals } };
    updated.meals[mealName] = [...(updated.meals[mealName] || [])];
    updated.meals[mealName].splice(index, 1);
    onSaveFoodLog(todayKey, updated);
  }, [todayLog, todayKey, onSaveFoodLog]);

  const handleQuickAdd = useCallback((mealName) => {
    const entry = {
      id: `quick_${Date.now()}`,
      name: quickAdd.name || 'Quick Entry',
      method: 'Manual',
      grams: 0,
      calories: Number(quickAdd.calories) || 0,
      protein: Number(quickAdd.protein) || 0,
      carbs: Number(quickAdd.carbs) || 0,
      fat: Number(quickAdd.fat) || 0,
      addedAt: Date.now(),
    };
    const updated = { ...todayLog, meals: { ...todayLog.meals } };
    updated.meals[mealName] = [...(updated.meals[mealName] || []), entry];
    onSaveFoodLog(todayKey, updated);
    setQuickAdd({ name: '', calories: '', protein: '', carbs: '', fat: '' });
    setShowQuickAdd(false);
  }, [todayLog, todayKey, onSaveFoodLog, quickAdd]);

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
      <div className="px-4 pt-4 pb-2">
        <p className="font-mono text-[10px] font-medium tracking-wider uppercase" style={{ color: '#555568' }}>
          {dateStr}
        </p>
        <h1 className="font-display mt-1 text-2xl font-bold uppercase tracking-wide" style={{ color: '#F0F0F5' }}>
          Fuel Tracker
        </h1>
      </div>

      <div className="px-4 py-3">
        <div className="flex items-baseline justify-between mb-2">
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.1em]" style={{ color: '#8B8FA3' }}>Calories</span>
          <span className="font-mono text-lg font-bold tabular-nums" style={{ color: dailyTotals.calories > targets.calories ? '#FF453A' : '#E8A838' }}>
            {Math.round(dailyTotals.calories)}
            <span className="text-sm" style={{ color: '#555568' }}>/{targets.calories}</span>
          </span>
        </div>
        <div className="h-2 rounded-full overflow-hidden mb-4" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${Math.min((dailyTotals.calories / targets.calories) * 100, 100)}%`,
              background: dailyTotals.calories > targets.calories ? '#FF453A' : '#E8A838',
              boxShadow: '0 0 10px rgba(232, 168, 56, 0.3)',
            }}
          />
        </div>
        <div className="flex gap-4">
          <MacroBar label="Protein" current={dailyTotals.protein} target={targets.protein} color="#58A6FF" />
          <MacroBar label="Carbs" current={dailyTotals.carbs} target={targets.carbs} color="#E8A838" />
          <MacroBar label="Fat" current={dailyTotals.fat} target={targets.fat} color="#F47067" />
        </div>
      </div>

      <div className="px-4 pb-32">
        {MEAL_SLOTS.map((meal) => {
          const totals = getMealTotals(meal);
          const items = todayLog.meals?.[meal] || [];
          const isExpanded = expandedMeal === meal;

          return (
            <div
              key={meal}
              className="mb-3 overflow-hidden rounded-lg card-shadow"
              style={{
                background: 'var(--color-surface)',
                border: isExpanded ? '1px solid rgba(232, 168, 56, 0.15)' : '1px solid var(--color-border-subtle)',
                borderLeft: isExpanded ? '2px solid #E8A838' : undefined,
              }}
            >
              <button
                onClick={() => setExpandedMeal(isExpanded ? null : meal)}
                className="flex w-full items-center justify-between p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: '#F0F0F5' }}>
                    {meal}
                  </span>
                  {totals.count > 0 && (
                    <span className="font-mono rounded px-1.5 py-0.5 text-[9px] font-bold" style={{
                      color: '#E8A838',
                      background: 'rgba(232, 168, 56, 0.08)',
                      border: '1px solid rgba(232, 168, 56, 0.15)',
                    }}>
                      {totals.count}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  {totals.calories > 0 && (
                    <span className="font-mono text-xs font-bold tabular-nums" style={{ color: '#8B8FA3' }}>
                      {Math.round(totals.calories)} cal
                    </span>
                  )}
                  {isExpanded
                    ? <ChevronUp size={14} style={{ color: '#555568' }} />
                    : <ChevronDown size={14} style={{ color: '#555568' }} />
                  }
                </div>
              </button>

              {isExpanded && (
                <div style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
                  {items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-2.5"
                      style={{ borderBottom: idx < items.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none' }}
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate" style={{ color: '#F0F0F5' }}>{item.name}</p>
                        <p className="font-mono text-[9px] mt-0.5" style={{ color: '#555568' }}>
                          {item.method}{item.grams > 0 ? ` - ${item.grams}g` : ''}
                        </p>
                        <div className="flex gap-2 mt-0.5 font-mono text-[9px] tabular-nums">
                          <span style={{ color: '#8B8FA3' }}>{item.calories}cal</span>
                          <span style={{ color: '#58A6FF' }}>{Math.round(item.protein)}p</span>
                          <span style={{ color: '#E8A838' }}>{Math.round(item.carbs)}c</span>
                          <span style={{ color: '#F47067' }}>{Math.round(item.fat)}f</span>
                        </div>
                      </div>
                      <button onClick={() => removeFood(meal, idx)} className="p-1.5" style={{ color: '#FF453A66' }}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))}

                  <div className="flex" style={{ borderTop: items.length > 0 ? '1px solid var(--color-border-subtle)' : 'none' }}>
                    <button
                      onClick={() => openSearch(meal)}
                      className="flex flex-1 items-center justify-center gap-2 py-3 font-display text-xs font-bold uppercase tracking-wider"
                      style={{ color: '#E8A838' }}
                    >
                      <Plus size={14} /> Search
                    </button>
                    <div style={{ width: 1, background: 'var(--color-border-subtle)' }} />
                    <button
                      onClick={() => { setAddingToMeal(meal); setShowQuickAdd(true); }}
                      className="flex flex-1 items-center justify-center gap-2 py-3 font-display text-xs font-bold uppercase tracking-wider"
                      style={{ color: '#8B8FA3' }}
                    >
                      <Zap size={14} /> Quick
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Quick Add Modal */}
      {showQuickAdd && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center" style={{ background: 'rgba(6,8,12,0.8)' }}>
          <div
            className="w-full max-w-lg rounded-t-xl p-4 pb-8"
            style={{
              background: 'var(--color-surface)',
              border: '1px solid var(--color-border-subtle)',
              borderBottom: 'none',
              paddingBottom: 'max(env(safe-area-inset-bottom), 24px)',
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold uppercase" style={{ color: '#F0F0F5' }}>Quick Add</h3>
              <button onClick={() => setShowQuickAdd(false)} className="p-1" style={{ color: '#555568' }}>
                <X size={20} />
              </button>
            </div>
            <input
              type="text"
              placeholder="Name (optional)"
              value={quickAdd.name}
              onChange={(e) => setQuickAdd((p) => ({ ...p, name: e.target.value }))}
              className="font-body mb-3 h-11 w-full rounded-lg px-3 text-sm"
              style={{ fontSize: 16, background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
            />
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                { key: 'calories', label: 'Cal', color: '#8B8FA3' },
                { key: 'protein', label: 'Prot', color: '#58A6FF' },
                { key: 'carbs', label: 'Carbs', color: '#E8A838' },
                { key: 'fat', label: 'Fat', color: '#F47067' },
              ].map(({ key, label, color }) => (
                <div key={key}>
                  <label className="font-display mb-1 block text-[9px] font-bold uppercase tracking-wider" style={{ color }}>{label}</label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={quickAdd[key]}
                    onChange={(e) => setQuickAdd((p) => ({ ...p, [key]: e.target.value }))}
                    className="font-mono h-10 w-full rounded-lg text-center text-sm font-bold"
                    style={{ fontSize: 16, background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
                  />
                </div>
              ))}
            </div>
            <button
              onClick={() => handleQuickAdd(addingToMeal)}
              className="font-display w-full rounded-lg py-3 text-sm font-bold uppercase tracking-wider"
              style={{ background: '#E8A838', color: '#06080C' }}
            >
              Add to {addingToMeal}
            </button>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      {showSearch && (
        <div className="fixed inset-0 z-[60] flex flex-col" style={{ background: 'var(--color-void)' }}>
          <div
            className="px-4 pb-3"
            style={{
              background: 'var(--color-surface)',
              borderBottom: '1px solid var(--color-border-subtle)',
              paddingTop: 'max(env(safe-area-inset-top), 12px)',
            }}
          >
            <div className="flex items-center gap-3 mb-3">
              <button onClick={closeSearch} className="p-1" style={{ color: '#FF453A' }}>
                <X size={22} />
              </button>
              <span className="font-display text-sm font-bold uppercase tracking-wider" style={{ color: '#E8A838' }}>
                {addingToMeal}
              </span>
            </div>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#555568' }} />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search foods..."
                className="font-body h-11 w-full rounded-lg pl-9 pr-3 text-sm"
                style={{
                  fontSize: 16,
                  background: 'var(--color-raised)',
                  border: '1px solid var(--color-border-subtle)',
                  color: '#F0F0F5',
                  outline: 'none',
                }}
              />
            </div>
            <div className="mt-3 flex gap-1.5 overflow-x-auto smooth-scroll pb-1">
              {['All', 'Favorites', ...FOOD_CATEGORIES.slice(1)].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className="font-display shrink-0 rounded px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider"
                  style={selectedCategory === cat ? {
                    background: '#E8A838',
                    color: '#06080C',
                  } : {
                    background: 'var(--color-raised)',
                    color: '#8B8FA3',
                    border: '1px solid var(--color-border-subtle)',
                  }}
                >
                  {cat === 'Favorites' ? '♥ Favs' : cat}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto smooth-scroll pb-8">
            {searchResults.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
                <Search size={36} style={{ color: '#252D3B' }} />
                <p className="font-body mt-4 text-sm" style={{ color: '#555568' }}>
                  {searchQuery.trim() || selectedCategory !== 'All'
                    ? 'No matches found'
                    : 'Search or pick a category'}
                </p>
              </div>
            ) : (
              searchResults.map((food) => {
                const methodKeys = Object.keys(food.methods);
                const activeMethod = selectedMethods[food.id] || methodKeys[0];
                const grams = servingGrams[food.id] || food.defaultServing;
                const macros = getMacrosForFood(food, activeMethod, grams);
                const isFav = favorites.includes(food.id);

                return (
                  <div key={food.id} className="px-4 py-3" style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold truncate" style={{ color: '#F0F0F5' }}>{food.name}</p>
                          {onToggleFavorite && (
                            <button onClick={() => onToggleFavorite(food.id)} className="shrink-0 p-0.5">
                              <Heart size={12} fill={isFav ? '#E8A838' : 'none'} style={{ color: isFav ? '#E8A838' : '#555568' }} />
                            </button>
                          )}
                        </div>
                        <p className="font-mono text-[9px] mt-0.5" style={{ color: '#555568' }}>{food.servingLabel}</p>
                      </div>
                      <button
                        onClick={() => addFood(food, addingToMeal)}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
                        style={{
                          background: 'rgba(232, 168, 56, 0.1)',
                          border: '1px solid rgba(232, 168, 56, 0.25)',
                          color: '#E8A838',
                        }}
                      >
                        <Plus size={18} strokeWidth={2.5} />
                      </button>
                    </div>

                    {/* Cooking method pills */}
                    {methodKeys.length > 1 && (
                      <div className="flex gap-1.5 mb-2">
                        {methodKeys.map((key) => (
                          <button
                            key={key}
                            onClick={() => setSelectedMethods((p) => ({ ...p, [food.id]: key }))}
                            className="font-display rounded px-2 py-1 text-[9px] font-bold uppercase tracking-wider"
                            style={activeMethod === key ? {
                              background: 'rgba(232, 168, 56, 0.12)',
                              color: '#E8A838',
                              border: '1px solid rgba(232, 168, 56, 0.25)',
                            } : {
                              background: 'var(--color-raised)',
                              color: '#555568',
                              border: '1px solid var(--color-border-subtle)',
                            }}
                          >
                            {food.methods[key].label}
                          </button>
                        ))}
                      </div>
                    )}

                    {/* Serving size controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center rounded-lg" style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}>
                        <button
                          onClick={() => setServingGrams((p) => ({ ...p, [food.id]: Math.max(10, (p[food.id] || food.defaultServing) - (food.defaultServing / 2)) }))}
                          className="flex h-7 w-7 items-center justify-center" style={{ color: '#555568' }}
                        >
                          <Minus size={11} />
                        </button>
                        <input
                          type="text"
                          inputMode="decimal"
                          value={grams}
                          onChange={(e) => {
                            const v = e.target.value === '' ? '' : Number(e.target.value);
                            setServingGrams((p) => ({ ...p, [food.id]: v || food.defaultServing }));
                          }}
                          className="font-mono w-12 text-center text-[11px] font-bold tabular-nums bg-transparent"
                          style={{ fontSize: 16, color: '#F0F0F5', outline: 'none' }}
                        />
                        <button
                          onClick={() => setServingGrams((p) => ({ ...p, [food.id]: (p[food.id] || food.defaultServing) + (food.defaultServing / 2) }))}
                          className="flex h-7 w-7 items-center justify-center" style={{ color: '#555568' }}
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                      <span className="font-mono text-[9px]" style={{ color: '#555568' }}>g</span>

                      <div className="flex-1 flex gap-3 font-mono text-[10px] font-bold tabular-nums justify-end">
                        <span style={{ color: '#8B8FA3' }}>{macros.calories}</span>
                        <span style={{ color: '#58A6FF' }}>{Math.round(macros.protein)}p</span>
                        <span style={{ color: '#E8A838' }}>{Math.round(macros.carbs)}c</span>
                        <span style={{ color: '#F47067' }}>{Math.round(macros.fat)}f</span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </PageContainer>
  );
}
