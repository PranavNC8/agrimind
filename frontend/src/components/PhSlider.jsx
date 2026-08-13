import React from 'react';

export const PhSlider = ({ value, onChange }) => {
  const handleSliderChange = (e) => {
    onChange(Number(e.target.value));
  };

  const handleNumberChange = (e) => {
    let val = parseFloat(e.target.value);
    if (isNaN(val)) val = 7.0;
    if (val < 0) val = 0;
    if (val > 14) val = 14;
    onChange(val);
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-2">
        <div>
          <label className="block text-body-md font-medium text-on-surface" htmlFor="ph_slider">
            Soil pH
          </label>
          <p className="text-xs text-secondary mt-0.5">Acidity / Alkalinity level</p>
        </div>
        <div className="flex items-center gap-1.5">
          <input
            id="ph_number"
            type="number"
            min="0"
            max="14"
            step="0.1"
            value={value}
            onChange={handleNumberChange}
            className="premium-input w-20 py-1.5 px-2 border border-[#E5E7EB] rounded-md text-body-md font-bold text-center text-primary bg-white outline-none"
          />
        </div>
      </div>

      <div className="relative pt-3 pb-1">
        <input
          id="ph_slider"
          type="range"
          min="0"
          max="14"
          step="0.1"
          value={value}
          onChange={handleSliderChange}
          className="w-full cursor-pointer accent-primary"
        />
      </div>

      <div className="flex justify-between text-label-sm text-tertiary mt-1 font-mono text-xs">
        <span className="text-amber-700">0.0 (Acidic)</span>
        <span className="text-emerald-700 font-semibold">7.0 (Neutral)</span>
        <span className="text-blue-700">14.0 (Alkaline)</span>
      </div>
    </div>
  );
};
