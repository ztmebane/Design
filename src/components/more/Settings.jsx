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
      {/* Program Start Date */}
      <div>
        <label className="mb-1 block text-sm font-medium text-text-secondary">
          Program Start Date
        </label>
        <input
          type="date"
          value={appData.settings.programStartDate || ''}
          onChange={handleDateChange}
          className="h-11 w-full rounded-lg border border-border bg-bg-input px-3 text-sm text-text-primary"
        />
      </div>

      {/* Export Data */}
      <button
        onClick={onExportData}
        className="h-11 w-full rounded-lg bg-info font-semibold text-white"
      >
        Export Data
      </button>

      {/* Import Data */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={handleImportClick}
        className="h-11 w-full rounded-lg border border-border bg-bg-card font-semibold text-text-primary"
      >
        Import Data
      </button>

      {/* Clear All Data */}
      <button
        onClick={handleClear}
        className="h-11 w-full rounded-lg bg-danger font-semibold text-white"
      >
        Clear All Data
      </button>
    </div>
  );
}
