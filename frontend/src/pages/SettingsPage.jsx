import React, { useState } from 'react';
import { useAgroMind } from '../context/AgroMindContext';
import { Settings, Server, CheckCircle2, Shield, Globe, Thermometer } from 'lucide-react';

export const SettingsPage = () => {
  const { settings, setSettings } = useAgroMind();
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleToggleTemp = (unit) => {
    setSettings(prev => ({ ...prev, tempUnit: unit }));
  };

  const handleTogglePrecip = (unit) => {
    setSettings(prev => ({ ...prev, precipUnit: unit }));
  };

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  return (
    <div className="w-full flex flex-col gap-stack-lg max-w-4xl mx-auto animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">
          System Preferences & API Settings
        </h1>
        <p className="font-body-md text-body-md text-secondary">
          Configure units of measurement, location defaults, and check backend connection health.
        </p>
      </div>

      {saveSuccess && (
        <div className="p-4 bg-primary/10 text-primary border border-primary/30 rounded-xl flex items-center gap-2 text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          Settings updated successfully!
        </div>
      )}

      {/* Settings Card */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm space-y-6">
        
        {/* Temperature Unit */}
        <div className="flex justify-between items-center pb-6 border-b border-[#E5E7EB]">
          <div>
            <h3 className="font-semibold text-on-surface text-base flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-primary" />
              Temperature Unit
            </h3>
            <p className="text-xs text-secondary mt-0.5">Select preferred scale for weather analysis</p>
          </div>
          <div className="flex bg-surface-container-low p-1 rounded-lg border border-[#E5E7EB]">
            <button
              onClick={() => handleToggleTemp('C')}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                settings.tempUnit === 'C' ? 'bg-primary text-on-primary shadow-sm' : 'text-secondary hover:text-on-surface'
              }`}
            >
              Celsius (°C)
            </button>
            <button
              onClick={() => handleToggleTemp('F')}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                settings.tempUnit === 'F' ? 'bg-primary text-on-primary shadow-sm' : 'text-secondary hover:text-on-surface'
              }`}
            >
              Fahrenheit (°F)
            </button>
          </div>
        </div>

        {/* Precipitation Unit */}
        <div className="flex justify-between items-center pb-6 border-b border-[#E5E7EB]">
          <div>
            <h3 className="font-semibold text-on-surface text-base flex items-center gap-2">
              <Globe className="w-4 h-4 text-primary" />
              Rainfall & Water Unit
            </h3>
            <p className="text-xs text-secondary mt-0.5">Select unit for precipitation and water requirements</p>
          </div>
          <div className="flex bg-surface-container-low p-1 rounded-lg border border-[#E5E7EB]">
            <button
              onClick={() => handleTogglePrecip('mm')}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                settings.precipUnit === 'mm' ? 'bg-primary text-on-primary shadow-sm' : 'text-secondary hover:text-on-surface'
              }`}
            >
              Millimeters (mm)
            </button>
            <button
              onClick={() => handleTogglePrecip('in')}
              className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${
                settings.precipUnit === 'in' ? 'bg-primary text-on-primary shadow-sm' : 'text-secondary hover:text-on-surface'
              }`}
            >
              Inches (in)
            </button>
          </div>
        </div>

        {/* Backend API Connection Status */}
        <div className="pb-6 border-b border-[#E5E7EB]">
          <h3 className="font-semibold text-on-surface text-base flex items-center gap-2 mb-2">
            <Server className="w-4 h-4 text-primary" />
            Backend FastAPI Connection
          </h3>
          <div className="bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB] flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-secondary block">Endpoint URL</span>
              <span className="text-sm font-semibold text-on-surface">http://127.0.0.1:8080</span>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Connected
            </span>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="premium-button text-on-primary font-bold px-6 py-2.5 rounded-lg text-sm cursor-pointer"
          >
            Save Preferences
          </button>
        </div>

      </div>
    </div>
  );
};
