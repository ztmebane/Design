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

  // Chart data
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
      {/* Week selector */}
      <div ref={scrollRef} className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {WEEKS.map((w) => (
          <button
            key={w}
            onClick={() => setSelectedWeek(w)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedWeek === w
                ? 'bg-accent text-bg-primary'
                : 'bg-bg-card text-text-secondary'
            }`}
          >
            Wk {w}
          </button>
        ))}
      </div>

      {/* Form */}
      <div className="bg-bg-card rounded-xl p-4 space-y-3">
        <h3 className="text-text-primary font-semibold text-base">Week {selectedWeek} Measurements</h3>

        <div className="grid grid-cols-2 gap-3">
          {METRIC_FIELDS.map((field) => (
            <div key={field.key} className="space-y-1">
              <label className="text-text-secondary text-xs font-medium">
                {field.label} ({field.unit})
              </label>
              <input
                type="number"
                inputMode="decimal"
                placeholder={field.placeholder}
                value={form[field.key] ?? ''}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="w-full h-11 rounded-lg border border-border bg-bg-input text-text-primary text-center font-medium"
                style={{ fontSize: '16px' }}
              />
            </div>
          ))}
        </div>

        <div className="space-y-1">
          <label className="text-text-secondary text-xs font-medium">Notes</label>
          <input
            type="text"
            placeholder="Optional notes..."
            value={form.notes ?? ''}
            onChange={(e) => handleChange('notes', e.target.value)}
            className="w-full h-11 rounded-lg border border-border bg-bg-input text-text-primary px-3 font-medium"
            style={{ fontSize: '16px' }}
          />
        </div>

        <button
          onClick={handleSave}
          className="w-full h-11 rounded-lg bg-accent text-bg-primary font-semibold text-sm"
        >
          Save Week {selectedWeek}
        </button>
      </div>

      {/* Weight Chart */}
      <div className="bg-bg-card rounded-xl p-4 space-y-2">
        <h3 className="text-text-primary font-semibold text-base">Body Weight Trend</h3>

        {weightData.length < 2 ? (
          <p className="text-text-secondary text-sm text-center py-8">
            Log weight for at least 2 weeks to see a trend chart.
          </p>
        ) : (
          <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full" style={{ height: '200px' }}>
            {/* Y-axis labels */}
            <text x={padX - 4} y={padY} className="fill-text-secondary" fontSize="10" textAnchor="end" dominantBaseline="middle">
              {Math.round(maxW)}
            </text>
            <text x={padX - 4} y={chartHeight - padY} className="fill-text-secondary" fontSize="10" textAnchor="end" dominantBaseline="middle">
              {Math.round(minW)}
            </text>

            {/* Grid lines */}
            <line x1={padX} y1={padY} x2={chartWidth - padX} y2={padY} stroke="currentColor" className="text-border" strokeWidth="0.5" />
            <line x1={padX} y1={chartHeight - padY} x2={chartWidth - padX} y2={chartHeight - padY} stroke="currentColor" className="text-border" strokeWidth="0.5" />

            {/* X-axis week labels */}
            {[1, 4, 8, 12].map((w) => {
              const x = padX + ((w - 1) / 11) * (chartWidth - padX * 2);
              return (
                <text key={w} x={x} y={chartHeight - 4} className="fill-text-secondary" fontSize="10" textAnchor="middle">
                  W{w}
                </text>
              );
            })}

            {/* Line */}
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="currentColor"
              className="text-accent"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {weightData.map((p) => {
              const [cx, cy] = toSvgPoint(p.week, p.weight).split(',');
              return <circle key={p.week} cx={cx} cy={cy} r="3" className="fill-accent" />;
            })}
          </svg>
        )}

        {delta != null && (
          <p className="text-text-secondary text-sm text-center">
            Week {weightData[0].week}: <span className="text-text-primary font-medium">{firstWeight} lbs</span>
            {' → '}Current: <span className="text-text-primary font-medium">{lastWeight} lbs</span>
            {' '}
            <span className={delta > 0 ? 'text-red-400' : delta < 0 ? 'text-green-400' : 'text-text-secondary'}>
              ({delta > 0 ? '+' : ''}{delta.toFixed(1)} lbs)
            </span>
          </p>
        )}
      </div>
    </div>
  );
}
