import { useState, useMemo, useRef, useEffect } from 'react';

const WEEKS = Array.from({ length: 12 }, (_, i) => i + 1);

const METRIC_FIELDS = [
  { key: 'weight', label: 'Weight', unit: 'lbs', placeholder: '0' },
  { key: 'waist', label: 'Waist', unit: 'in', placeholder: '0' },
  { key: 'chest', label: 'Chest', unit: 'in', placeholder: '0' },
  { key: 'arms', label: 'Arms', unit: 'in', placeholder: '0' },
  { key: 'quads', label: 'Quads', unit: 'in', placeholder: '0' },
  { key: 'calves', label: 'Calves', unit: 'in', placeholder: '0' },
  { key: 'shoulders', label: 'Shoulders', unit: 'in', placeholder: '0' },
  { key: 'neck', label: 'Neck', unit: 'in', placeholder: '0' },
  { key: 'bodyFat', label: 'Body Fat', unit: '%', placeholder: '0' },
];

export default function BodyMetrics({ appData, onSaveBodyMetrics }) {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const scrollRef = useRef(null);
  const bodyMetrics = appData.bodyMetrics || {};
  const weekData = bodyMetrics[String(selectedWeek)] || {};

  const [form, setForm] = useState({});

  useEffect(() => {
    setForm({ ...weekData });
  }, [selectedWeek]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    onSaveBodyMetrics(selectedWeek, { ...form, date: form.date || new Date().toISOString().slice(0, 10) });
  };

  const weightData = useMemo(() => {
    const points = [];
    WEEKS.forEach((w) => {
      const val = bodyMetrics[String(w)]?.weight;
      if (val != null && val !== '' && !isNaN(Number(val))) {
        points.push({ week: w, weight: Number(val) });
      }
    });
    return points;
  }, [bodyMetrics]);

  const { minW, maxW } = useMemo(() => {
    if (weightData.length === 0) return { minW: 0, maxW: 100 };
    const weights = weightData.map((p) => p.weight);
    const min = Math.min(...weights);
    const max = Math.max(...weights);
    const padding = Math.max((max - min) * 0.1, 2);
    return { minW: min - padding, maxW: max + padding };
  }, [weightData]);

  const firstWeight = weightData.length > 0 ? weightData[0].weight : null;
  const lastWeight = weightData.length > 0 ? weightData[weightData.length - 1].weight : null;
  const delta = firstWeight != null && lastWeight != null ? lastWeight - firstWeight : null;

  const chartWidth = 320;
  const chartHeight = 200;
  const padX = 32;
  const padY = 20;

  const toSvgPoint = (week, weight) => {
    const x = padX + ((week - 1) / 11) * (chartWidth - padX * 2);
    const y = padY + ((maxW - weight) / (maxW - minW || 1)) * (chartHeight - padY * 2);
    return `${x},${y}`;
  };

  const polylinePoints = weightData.map((p) => toSvgPoint(p.week, p.weight)).join(' ');

  return (
    <div className="space-y-4">
      <div ref={scrollRef} className="flex gap-2 overflow-x-auto pb-2 smooth-scroll">
        {WEEKS.map((w) => (
          <button
            key={w}
            onClick={() => setSelectedWeek(w)}
            className="font-display shrink-0 rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-wider transition-colors"
            style={selectedWeek === w
              ? { background: '#E8A838', color: '#06080C' }
              : { background: 'var(--color-surface)', color: '#8B8FA3', border: '1px solid var(--color-border-subtle)' }
            }
          >
            Wk {w}
          </button>
        ))}
      </div>

      <div className="rounded-lg p-4 card-shadow" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
        <h3 className="font-display text-base font-bold uppercase" style={{ color: '#F0F0F5' }}>
          Week {selectedWeek}
        </h3>

        <div className="grid grid-cols-2 gap-3 mt-3">
          {METRIC_FIELDS.map((field) => (
            <div key={field.key} className="space-y-1">
              <label className="font-display text-[10px] font-bold uppercase tracking-wider" style={{ color: '#555568' }}>
                {field.label} ({field.unit})
              </label>
              <input
                type="text"
                inputMode="decimal"
                placeholder={field.placeholder}
                value={form[field.key] ?? ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="font-mono w-full h-11 rounded-lg text-center font-medium"
                style={{ fontSize: 16, background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
              />
            </div>
          ))}
        </div>

        <div className="mt-3 space-y-1">
          <label className="font-display text-[10px] font-bold uppercase tracking-wider" style={{ color: '#555568' }}>Notes</label>
          <input
            type="text"
            placeholder="Optional notes..."
            value={form.notes ?? ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            className="font-body w-full h-11 rounded-lg px-3 font-medium"
            style={{ fontSize: 16, background: 'var(--color-raised)', border: '1px solid var(--color-border-subtle)', color: '#F0F0F5', outline: 'none' }}
          />
        </div>

        <button
          onClick={handleSave}
          className="font-display mt-3 w-full h-11 rounded-lg text-sm font-bold uppercase tracking-wider"
          style={{ background: '#E8A838', color: '#06080C' }}
        >
          Save Week {selectedWeek}
        </button>
      </div>

      <div className="rounded-lg p-4 card-shadow" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border-subtle)' }}>
        <h3 className="font-display text-base font-bold uppercase" style={{ color: '#F0F0F5' }}>Weight Trend</h3>

        {weightData.length < 2 ? (
          <p className="text-sm text-center py-8" style={{ color: '#555568' }}>
            Log weight for at least 2 weeks to see a trend.
          </p>
        ) : (
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full mt-2" style={{ height: '200px' }}>
            <text x={padX - 4} y={padY} fontSize="10" textAnchor="end" dominantBaseline="middle" fill="#555568">
              {Math.round(maxW)}
            </text>
            <text x={padX - 4} y={chartHeight - padY} fontSize="10" textAnchor="end" dominantBaseline="middle" fill="#555568">
              {Math.round(minW)}
            </text>
            <line x1={padX} y1={padY} x2={chartWidth - padX} y2={padY} stroke="#252D3B" strokeWidth="0.5" />
            <line x1={padX} y1={chartHeight - padY} x2={chartWidth - padX} y2={chartHeight - padY} stroke="#252D3B" strokeWidth="0.5" />
            {[1, 4, 8, 12].map((w) => {
              const x = padX + ((w - 1) / 11) * (chartWidth - padX * 2);
              return <text key={w} x={x} y={chartHeight - 4} fontSize="10" textAnchor="middle" fill="#555568">W{w}</text>;
            })}
            <polyline points={polylinePoints} fill="none" stroke="#E8A838" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            {weightData.map((p) => {
              const [cx, cy] = toSvgPoint(p.week, p.weight).split(',');
              return <circle key={p.week} cx={cx} cy={cy} r="3" fill="#E8A838" />;
            })}
          </svg>
        )}

        {delta != null && (
          <p className="font-mono text-sm text-center mt-2" style={{ color: '#8B8FA3' }}>
            Wk{weightData[0].week}: <span style={{ color: '#F0F0F5' }}>{firstWeight}</span>
            {' → '}
            Now: <span style={{ color: '#F0F0F5' }}>{lastWeight}</span>
            {' '}
            <span style={{ color: delta > 0 ? '#34C759' : delta < 0 ? '#FF453A' : '#555568' }}>
              ({delta > 0 ? '+' : ''}{delta.toFixed(1)})
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
