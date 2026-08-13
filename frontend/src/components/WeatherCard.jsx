import React from 'react';
import { MapPin, Thermometer, Droplets, CloudRain } from 'lucide-react';

export const WeatherCard = ({ locationName, weatherData }) => {
  const temp = weatherData?.temperature ?? 25.2;
  const humidity = weatherData?.humidity ?? 78;
  const precip = weatherData?.precipitation ?? 12;

  return (
    <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_12px_24px_rgba(17,24,39,0.04)]">
      <div className="flex items-center gap-4">
        <div className="bg-primary/10 p-3 rounded-full text-primary flex items-center justify-center">
          <MapPin className="w-6 h-6 text-primary fill-primary/20" />
        </div>
        <div>
          <h3 className="font-headline-md text-headline-md font-bold text-on-surface">
            {locationName || 'Nashik, Maharashtra'}
          </h3>
          <p className="font-body-md text-body-md text-secondary text-sm">
            Live Weather & Environmental Conditions
          </p>
        </div>
      </div>

      <div className="flex gap-8">
        <div className="flex flex-col items-center">
          <Thermometer className="w-5 h-5 text-secondary mb-1" />
          <span className="font-headline-md text-headline-md font-bold text-on-surface">
            {temp}°C
          </span>
          <span className="font-label-sm text-label-sm text-secondary text-xs">Temperature</span>
        </div>

        <div className="flex flex-col items-center">
          <Droplets className="w-5 h-5 text-secondary mb-1" />
          <span className="font-headline-md text-headline-md font-bold text-on-surface">
            {humidity}%
          </span>
          <span className="font-label-sm text-label-sm text-secondary text-xs">Humidity</span>
        </div>

        <div className="flex flex-col items-center">
          <CloudRain className="w-5 h-5 text-secondary mb-1" />
          <span className="font-headline-md text-headline-md font-bold text-on-surface">
            {precip} mm
          </span>
          <span className="font-label-sm text-label-sm text-secondary text-xs">Precipitation</span>
        </div>
      </div>
    </div>
  );
};
