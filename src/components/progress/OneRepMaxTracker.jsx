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
      <polyline points={points} fill="none" stroke="#E8A838" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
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
    <div className="mt-3 rounded-lg p-3 space-y-2" style={{ background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)' }}>
      <div className="flex items-center gap-2 text-xs font-medium" style={{ color: '#8B8FA3' }}>
        <Calculator size={14} />
        <span className="font-display uppercase tracking-wider">Epley 1RM</span>
      </div>
      <div className="flex gap-2 items-end">
        <div className="flex-1 space-y-1">
          <label className="font-display text-[9px] font-bold uppercase tracking-wider" style={{ color: '#555568' }}>Weight</label>
          <input
            type="text"
            inputMode="decimal"
            value={calcWeight}
            onChange={(e) => setCalcWeight(e.target.value)}
            placeholder="0"
            className="font-mono w-full h-11 rounded-lg text-center font-medium"
            style={{ fontSize: 16, background: 'var(--color-void)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
          />
        </div>
        <div className="flex-1 space-y-1">
          <label className="font-display text-[9px] font-bold uppercase tracking-wider" style={{ color: '#555568' }}>Reps</label>
          <input
            type="text"
            inputMode="decimal"
            value={calcReps}
            onChange={(e) => setCalcReps(e.target.value)}
            placeholder="0"
            className="font-mono w-full h-11 rounded-lg text-center font-medium"
            style={{ fontSize: 16, background: 'var(--color-void)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
          />
        </div>
      </div>
      {estimated != null && (
        <div className="flex items-center justify-between pt-1">
          <p className="font-mono text-sm font-bold" style={{ color: '#F0F0F5' }}>
            1RM = <span style={{ color: '#E8A838' }}>{estimated} lbs</span>
          </p>
          <button
            onClick={() => onSave(estimated)}
            className="font-display rounded-lg px-4 py-2 text-[10px] font-bold uppercase tracking-wider"
            style={{ background: '#E8A838', color: '#06080C' }}
          >
            Save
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
    <div
      className="overflow-hidden rounded-lg card-shadow"
      style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}
    >
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-between p-4">
        <span className="text-sm font-semibold truncate" style={{ color: '#F0F0F5' }}>{liftName}</span>
        <div className="flex items-center gap-3 shrink-0">
          {latestValue && (
            <span className="font-mono text-sm font-bold" style={{ color: '#E8A838' }}>{latestValue.value}</span>
          )}
          {expanded
            ? <ChevronUp size={18} style={{ color: '#555568' }} />
            : <ChevronDown size={18} style={{ color: '#555568' }} />
          }
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 space-y-3" style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
          <div className="flex items-center justify-between pt-2">
            <span className="font-display text-[10px] font-bold uppercase tracking-wider" style={{ color: '#555568' }}>Trend</span>
            <Sparkline data={data} />
          </div>

          <div className="grid grid-cols-4 gap-2">
            {WEEKS.map((w) => (
              <div key={w} className="space-y-1">
                <label className="font-display block text-center text-[9px] font-bold uppercase" style={{ color: '#555568' }}>Wk {w}</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={data[String(w)] ?? ''}
                  onChange={(e) => handleWeekChange(w, e.target.value)}
                  placeholder="—"
                  className="font-mono w-full h-11 rounded-lg text-center text-sm font-medium"
                  style={{ fontSize: 16, background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
                />
              </div>
            ))}
          </div>

          <EpleyCalculator onSave={handleCalcSave} />
        </div>
      )}
    </div>
  );
}

export default function OneRepMaxTracker({ appData, onSaveOneRepMax }) {
  const oneRepMaxes = appData.oneRepMaxes || {};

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
      <p className="font-body text-xs px-1" style={{ color: '#555568' }}>
        Track estimated 1RM across 12 weeks.
      </p>
      {TRACKED_LIFTS.map((lift) => (
        <LiftRow key={lift} liftName={lift} weekData={oneRepMaxes[lift]} currentWeek={currentWeek} onSave={onSaveOneRepMax} />
      ))}
    </div>
  );
}
