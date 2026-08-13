import React from 'react';
import { Sprout } from 'lucide-react';

export const AlternativeCrops = ({ alternatives }) => {
  if (!alternatives || alternatives.length === 0) return null;

  return (
    <div>
      <h3 className="font-headline-md text-headline-md font-semibold text-on-surface mb-4">
        Alternative Options
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {alternatives.map((item, index) => {
          const cropName = item.crop
            ? item.crop.charAt(0).toUpperCase() + item.crop.slice(1)
            : `Option ${index + 2}`;

          const confidencePct = Math.round((item.confidence || 0.05) * 100);
          const subtitle = confidencePct > 15 ? 'Secondary consideration' : 'Low probability alternative';

          return (
            <div
              key={index}
              className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-4 flex items-center justify-between hover:bg-surface-container-low transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-surface-container-highest rounded-lg flex items-center justify-center text-primary">
                  <Sprout className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-body-lg text-body-lg font-semibold text-on-surface">
                    {cropName}
                  </h4>
                  <p className="font-label-sm text-label-sm text-secondary text-xs">{subtitle}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="font-headline-md text-headline-md font-bold text-secondary block">
                  {confidencePct}%
                </span>
                <span className="font-label-sm text-label-sm text-secondary text-xs">Match</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
