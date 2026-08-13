import React from 'react';

export const NutrientInput = ({ values, onChange }) => {
  const handleChange = (field, val) => {
    const num = val === '' ? '' : Math.max(0, Number(val));
    onChange(field, num);
  };

  return (
    <div>
      <h3 className="text-body-md font-medium text-on-surface mb-4">
        Soil Nutrients <span className="text-secondary font-normal text-sm">(mg/kg)</span>
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Nitrogen (N) */}
        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] hover:border-primary/40 transition-all shadow-sm">
          <label className="flex items-center gap-2 mb-2 text-label-sm text-secondary" htmlFor="nitrogen">
            <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
              N
            </span>
            Nitrogen
          </label>
          <input
            id="nitrogen"
            type="number"
            min="0"
            placeholder="e.g. 20"
            value={values.N}
            onChange={(e) => handleChange('N', e.target.value)}
            required
            className="premium-input block w-full py-2 px-3 border border-[#E5E7EB] rounded-md text-body-md text-on-surface outline-none"
          />
          <p className="text-[11px] text-tertiary mt-2">Optimal range varies by crop growth stage.</p>
        </div>

        {/* Phosphorus (P) */}
        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] hover:border-primary/40 transition-all shadow-sm">
          <label className="flex items-center gap-2 mb-2 text-label-sm text-secondary" htmlFor="phosphorus">
            <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
              P
            </span>
            Phosphorus
          </label>
          <input
            id="phosphorus"
            type="number"
            min="0"
            placeholder="e.g. 20"
            value={values.P}
            onChange={(e) => handleChange('P', e.target.value)}
            required
            className="premium-input block w-full py-2 px-3 border border-[#E5E7EB] rounded-md text-body-md text-on-surface outline-none"
          />
          <p className="text-[11px] text-tertiary mt-2">Crucial for root & seed development.</p>
        </div>

        {/* Potassium (K) */}
        <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] hover:border-primary/40 transition-all shadow-sm">
          <label className="flex items-center gap-2 mb-2 text-label-sm text-secondary" htmlFor="potassium">
            <span className="w-6 h-6 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
              K
            </span>
            Potassium
          </label>
          <input
            id="potassium"
            type="number"
            min="0"
            placeholder="e.g. 40"
            value={values.K}
            onChange={(e) => handleChange('K', e.target.value)}
            required
            className="premium-input block w-full py-2 px-3 border border-[#E5E7EB] rounded-md text-body-md text-on-surface outline-none"
          />
          <p className="text-[11px] text-tertiary mt-2">Aids in water regulation & disease resistance.</p>
        </div>

      </div>
    </div>
  );
};
