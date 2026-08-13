import React from 'react';

export const MetricTable = ({ recommendations }) => {
  if (!recommendations || recommendations.length === 0) return null;

  const topMatch = recommendations[0];
  const alt1 = recommendations[1] || {};
  const alt2 = recommendations[2] || {};

  const formatName = (item) => {
    if (!item || !item.crop) return '-';
    const name = item.crop.charAt(0).toUpperCase() + item.crop.slice(1);
    const pct = Math.round((item.confidence || 0) * 100);
    return `${name} (${pct}%)`;
  };

  return (
    <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-[0_12px_24px_rgba(17,24,39,0.04)]">
      <div className="p-6 border-b border-[#E5E7EB]">
        <h3 className="font-headline-md text-headline-md font-semibold text-on-surface">
          Comparison Metrics
        </h3>
        <p className="text-xs text-secondary mt-1">Detailed comparison across top crop choices</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
              <th className="p-4 text-label-sm text-secondary uppercase tracking-wider font-semibold text-xs">
                Metric
              </th>
              <th className="p-4 text-label-sm text-primary uppercase tracking-wider font-semibold text-xs">
                {formatName(topMatch)}
              </th>
              <th className="p-4 text-label-sm text-secondary uppercase tracking-wider font-semibold text-xs">
                {formatName(alt1)}
              </th>
              <th className="p-4 text-label-sm text-secondary uppercase tracking-wider font-semibold text-xs">
                {formatName(alt2)}
              </th>
            </tr>
          </thead>
          <tbody className="text-body-md text-on-surface text-sm">
            
            <tr className="border-b border-[#E5E7EB]">
              <td className="p-4 text-secondary font-medium">Growth Season</td>
              <td className="p-4 font-semibold text-on-surface">{topMatch?.season || 'Kharif'}</td>
              <td className="p-4">{alt1?.season || 'Rabi'}</td>
              <td className="p-4">{alt2?.season || 'Kharif'}</td>
            </tr>

            <tr className="border-b border-[#E5E7EB]">
              <td className="p-4 text-secondary font-medium">Duration (Days)</td>
              <td className="p-4 font-semibold text-on-surface">{topMatch?.duration_days ? `${topMatch.duration_days} Days` : '120-150 Days'}</td>
              <td className="p-4">{alt1?.duration_days ? `${alt1.duration_days} Days` : '90-120 Days'}</td>
              <td className="p-4">{alt2?.duration_days ? `${alt2.duration_days} Days` : '150-180 Days'}</td>
            </tr>

            <tr className="border-b border-[#E5E7EB]">
              <td className="p-4 text-secondary font-medium">Ideal Temperature</td>
              <td className="p-4 font-semibold text-on-surface">{topMatch?.ideal_temp ? `${topMatch.ideal_temp}°C` : '20-35°C'}</td>
              <td className="p-4">{alt1?.ideal_temp ? `${alt1.ideal_temp}°C` : '18-30°C'}</td>
              <td className="p-4">{alt2?.ideal_temp ? `${alt2.ideal_temp}°C` : '22-35°C'}</td>
            </tr>

            <tr className="border-b border-[#E5E7EB]">
              <td className="p-4 text-secondary font-medium">Ideal Soil pH</td>
              <td className="p-4 font-semibold text-on-surface">{topMatch?.ideal_ph || '5.5-7.0'}</td>
              <td className="p-4">{alt1?.ideal_ph || '6.0-7.5'}</td>
              <td className="p-4">{alt2?.ideal_ph || '5.5-6.5'}</td>
            </tr>

            <tr className="border-b border-[#E5E7EB]">
              <td className="p-4 text-secondary font-medium">Water Req. (mm)</td>
              <td className="p-4 font-semibold text-on-surface">{topMatch?.water_requirement ? `${topMatch.water_requirement} mm` : '1200-1500 mm'}</td>
              <td className="p-4">{alt1?.water_requirement ? `${alt1.water_requirement} mm` : '500-800 mm'}</td>
              <td className="p-4">{alt2?.water_requirement ? `${alt2.water_requirement} mm` : '600-900 mm'}</td>
            </tr>

            <tr>
              <td className="p-4 text-secondary font-medium">Compatible Soil Types</td>
              <td className="p-4 font-semibold text-on-surface">{topMatch?.soil_types?.join(', ') || 'Loamy, Alluvial'}</td>
              <td className="p-4">{alt1?.soil_types?.join(', ') || 'Loamy'}</td>
              <td className="p-4">{alt2?.soil_types?.join(', ') || 'Sandy, Loamy'}</td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
};
