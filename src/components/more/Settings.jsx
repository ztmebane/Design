import { useRef } from 'react';

export default function Settings({
  appData,
  onUpdateSettings,
  onExportData,
  onImportData,
  onClearData,
}) {
  const fileInputRef = useRef(null);

  const handleDateChange = (e) => {
    onUpdateSettings({ programStartDate: e.target.value });
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      onImportData(event.target.result);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      onClearData();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="font-display mb-1.5 block text-[10px] font-bold uppercase tracking-wider" style={{ color: '#8B8FA3' }}>
          Program Start Date
        </label>
        <input
          type="date"
          value={appData.settings.programStartDate || ''}
          onChange={handleDateChange}
          className="h-11 w-full rounded-lg px-3 text-sm font-medium"
          style={{
            fontSize: 16,
            background: 'var(--color-raised)',
            border: '1px solid var(--color-border-subtle)',
            color: '#F0F0F5',
            colorScheme: 'dark',
          }}
        />
      </div>

      <button
        onClick={onExportData}
        className="font-display h-11 w-full rounded-lg text-sm font-bold uppercase tracking-wider"
        style={{
          background: 'rgba(46, 80, 144, 0.15)',
          color: '#4A70B0',
          border: '1px solid rgba(46, 80, 144, 0.25)',
        }}
      >
        Export Data
      </button>

      <input ref={fileInputRef} type="file" accept=".json" onChange={handleFileChange} className="hidden" />
      <button
        onClick={handleImportClick}
        className="font-display h-11 w-full rounded-lg text-sm font-bold uppercase tracking-wider"
        style={{
          background: 'var(--color-raised)',
          color: '#F0F0F5',
          border: '1px solid var(--color-border-subtle)',
        }}
      >
        Import Data
      </button>

      <button
        onClick={handleClear}
        className="font-display h-11 w-full rounded-lg text-sm font-bold uppercase tracking-wider"
        style={{
          background: 'rgba(255, 69, 58, 0.12)',
          color: '#FF453A',
          border: '1px solid rgba(255, 69, 58, 0.25)',
        }}
      >
        Clear All Data
      </button>
    </div>
  );
}
