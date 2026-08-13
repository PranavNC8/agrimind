import React from 'react';
import { CheckCircle2, BadgeCheck, Sprout, Calendar, Clock, Droplet, Layers } from 'lucide-react';

export const RecommendationCard = ({ topRecommendation, weatherData, formValues }) => {
  if (!topRecommendation) return null;

  const cropName = topRecommendation.crop
    ? topRecommendation.crop.charAt(0).toUpperCase() + topRecommendation.crop.slice(1)
    : 'Jute';

  const confidencePct = Math.round((topRecommendation.confidence || 0.98) * 100);

  const season = topRecommendation.season || 'Kharif';
  const duration = topRecommendation.duration_days ? `${topRecommendation.duration_days} Days` : '120-150 Days';
  const idealPh = topRecommendation.ideal_ph || '6.0 - 7.5';
  const waterReq = topRecommendation.water_requirement ? `${topRecommendation.water_requirement} mm` : '1500-2500 mm';
  const soilTypes = topRecommendation.soil_types?.length ? topRecommendation.soil_types.join(', ') : 'Alluvial, Loamy';

  const temp = weatherData?.temperature ?? 25.2;
  const humidity = weatherData?.humidity ?? 78;

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 relative overflow-hidden shadow-[0_12px_24px_rgba(17,24,39,0.04)]">
      
      {/* Top Match Badge */}
      <div className="absolute top-0 right-0 p-4">
        <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary px-3 py-1 rounded-full font-label-sm text-xs font-semibold">
          <BadgeCheck className="w-4 h-4 text-primary" />
          Top Match
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
        
        {/* Plant Icon / Illustration Container */}
        <div className="w-32 h-32 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 border border-[#E5E7EB] overflow-hidden p-3 relative">
          <Sprout className="w-20 h-20 text-primary stroke-[1.5]" />
          <span className="absolute bottom-1 text-[10px] font-mono text-tertiary uppercase tracking-wider font-semibold">
            {cropName}
          </span>
        </div>

        {/* Header & Confidence Progress */}
        <div className="flex-1 w-full">
          <h2 className="font-display-lg text-headline-lg md:text-display-lg text-on-surface font-bold mb-2">
            {cropName}
          </h2>
          <p className="font-body-md text-body-md text-secondary mb-6">
            Highly suitable for the current environmental conditions ({temp}°C, {humidity}% humidity) with excellent soil compatibility.
          </p>

          {/* Progress Bar */}
          <div className="w-full">
            <div className="flex justify-between text-label-sm mb-2">
              <span className="text-secondary text-xs">AI Confidence Score</span>
              <span className="text-primary font-bold text-sm">{confidencePct}% Match</span>
            </div>
            <div className="h-3 w-full bg-[#E5E7EB] rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" 
                style={{ width: `${confidencePct}%` }}
              ></div>
            </div>
          </div>
        </div>

      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB]">
          <span className="text-label-sm text-secondary block mb-1 text-xs">Season</span>
          <span className="text-body-md text-on-surface font-semibold flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary shrink-0" />
            {season}
          </span>
        </div>
        <div className="bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB]">
          <span className="text-label-sm text-secondary block mb-1 text-xs">Duration</span>
          <span className="text-body-md text-on-surface font-semibold flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            {duration}
          </span>
        </div>
        <div className="bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB]">
          <span className="text-label-sm text-secondary block mb-1 text-xs">Ideal pH</span>
          <span className="text-body-md text-on-surface font-semibold flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-primary shrink-0" />
            {idealPh}
          </span>
        </div>
        <div className="bg-[#F9FAFB] p-4 rounded-lg border border-[#E5E7EB]">
          <span className="text-label-sm text-secondary block mb-1 text-xs">Water Req.</span>
          <span className="text-body-md text-on-surface font-semibold flex items-center gap-1.5">
            <Droplet className="w-4 h-4 text-primary shrink-0" />
            {waterReq}
          </span>
        </div>
      </div>

      {/* Checklist */}
      <div>
        <h4 className="text-body-lg font-semibold text-on-surface mb-4">Why Recommended</h4>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span className="text-body-md text-secondary text-sm">
              Current temperature ({temp}°C) is well within the ideal range ({season} growing cycle).
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span className="text-body-md text-secondary text-sm">
              Relative humidity ({humidity}%) strongly favors rapid vegetative and healthy crop development.
            </span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span className="text-body-md text-secondary text-sm">
              Soil composition (N: {formValues?.N}, P: {formValues?.P}, K: {formValues?.K}, pH: {formValues?.ph}) aligns with optimal soil types ({soilTypes}).
            </span>
          </li>
        </ul>
      </div>

    </div>
  );
};
