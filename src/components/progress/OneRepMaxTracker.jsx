import { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Calculator } from 'lucide-react';
import { TRACKED_LIFTS } from '../../data/programData';

const WEEKS = Array.from({ length: 12 }, (_, i) => i + 1);

function Sparkline({ data }) {
  const values = WEEKS.map((w) => data[String(w)]).filter((v) => v != null && !isNaN(Number(v))).map(Number);
  if (values.length < 2) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const w = 100;
  const h = 40;
  const pad = 4;

  const points = values
    .map((v, i) => {
      const x = pad + (i / (values.length - 1)) * (w - pad * 2);
      const y = pad + ((max - v) / range) * (h - pad * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="flex-shrink-0">
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        className="text-accent"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EpleyCalculator({ onSave }) {
  const [calcWeight, setCalcWeight] = useState('');
  const [calcReps, setCalcReps] = useState('');

  const estimated = useMemo(() => {
    const w = Number(calcWeight);
    const r = Number(calcReps);
    if (!w || !r || r < 1) return null;
    if (r === 1) return w;
    return Math.round(w * (1 + r / 30) * 10) / 10;
  }, [calcWeight, calcReps]);

  return (
    <div className="mt-3 p-3 bg-bg-primary rounded-lg space-y-2">
      <div className="flex items-center gap-2 text-text-secondary text-xs font-medium">
        <Calculator size={14} />
        Epley 1RM Calculator
      </div>
      <div className="flex gap-2 items-end">
        <div className="flex-1 space-y-1">
          <label className="text-text-secondary text-xs">Weight</label>
          <input
            type="number"
            inputMode="decimal"
            value={calcWeight}
            onChange={(e) => setCalcWeight(e.target.value)}
            placeholder="0"
            className="w-full h-11 rounded-lg border border-border bg-bg-input text-text-primary text-center font-medium"
            style={{ fontSize: '16px' }}
          />
        </div>
        <div className="flex-1 space-y-1">
          <label className="text-text-secondary text-xs">Reps</label>
          <input
            type="number"
            inputMode="decimal"
            value={calcReps}
            onChange={(e) => setCalcReps(e.target.value)}
            placeholder="0"
            className="w-full h-11 rounded-lg border border-border bg-bg-input text-text-primary text-center font-medium"
            style={{ fontSize: '16px' }}
          />
        </div>
      </div>
      {estimated != null && (
        <div className="flex items-center justify-between">
          <p className="text-text-primary text-sm font-semibold">
            Est. 1RM = <span className="text-accent">{estimated} lbs</span>
          </p>
          <button
            onClick={() => onSave(estimated)}
            className="px-4 py-2 rounded-lg bg-accent text-bg-primary text-xs font-semibold"
          >
            Save to Week
          </button>
        </div>
      )}
    </div>
  );
}

function LiftRow({ liftName, weekData, currentWeek, onSave }) {
  const [expanded, setExpanded] = useState(false);
  const data = weekData || {};

  const latestValue = useMemo(() => {
    for (let w = 12; w >= 1; w--) {
      const val = data[String(w)];
      if (val != null && val !== '') return { week: w, value: Number(val) };
    }
    return null;
  }, [data]);

  const handleWeekChange = (week, value) => {
    const num = value === '' ? null : Number(value);
    onSave(liftName, week, num);
  };

  const handleCalcSave = (estimated) => {
    onSave(liftName, currentWeek, estimated);
  };

  return (
    <div className="bg-bg-card rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-4"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-text-primary font-medium text-sm truncate">{liftName}</span>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          {latestValue && (
            <span className="text-accent font-semibold text-sm">{latestValue.value} lbs</span>
          )}
          {expanded ? (
            <ChevronUp size={18} className="text-text-secondary" />
          ) : (
            <ChevronDown size={18} className="text-text-secondary" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3">
          {/* Sparkline */}
          <div className="flex items-center justify-between">
            <span className="text-text-secondary text-xs">Trend</span>
            <Sparkline data={data} />
          </div>

          {/* Week inputs */}
          <div className="grid grid-cols-4 gap-2">
            {WEEKS.map((w) => (
              <div key={w} className="space-y-1">
                <label className="text-text-secondary text-[10px] text-center block">Wk {w}</label>
                <input
                  type="number"
                  inputMode="decimal"
                  value={data[String(w)] ?? ''}
                  onChange={(e) => handleWeekChange(w, e.target.value)}
                  placeholder="—"
                  className="w-full h-11 rounded-lg border border-border bg-bg-input text-text-primary text-center text-sm font-medium"
                  style={{ fontSize: '16px' }}
                />
              </div>
            ))}
          </div>

          {/* Epley Calculator */}
          <EpleyCalculator onSave={handleCalcSave} />
        </div>
      )}
    </div>
  );
}

export default function OneRepMaxTracker({ appData, onSaveOneRepMax }) {
  const oneRepMaxes = appData.oneRepMaxes || {};

  // Determine current week (rough heuristic: latest week with any data, or 1)
  const currentWeek = useMemo(() => {
    let latest = 1;
    Object.values(oneRepMaxes).forEach((liftData) => {
      Object.keys(liftData || {}).forEach((wk) => {
        if (liftData[wk] != null && Number(wk) > latest) latest = Number(wk);
      });
    });
    return latest;
  }, [oneRepMaxes]);

  return (
    <div className="space-y-3">
      <p className="text-text-secondary text-xs px-1">
        Track your estimated 1-rep max for each lift across 12 weeks.
      </p>
      {TRACKED_LIFTS.map((lift) => (
        <LiftRow
          key={lift}
          liftName={lift}
          weekData={oneRepMaxes[lift]}
          currentWeek={currentWeek}
          onSave={onSaveOneRepMax}
        />
      ))}
    </div>
  );
}
