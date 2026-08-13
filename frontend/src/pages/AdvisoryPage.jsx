import React, { useState } from 'react';
import { Search, Filter, Sprout, Calendar, Clock, Droplets, Layers, ChevronRight, X } from 'lucide-react';

const CROP_DATABASE = [
  { crop: 'rice', season: 'Kharif', duration: '120-150 Days', temp: '20-35°C', ph: '5.5-7.0', water: '1200-1500 mm', soil: ['Clayey', 'Loamy'] },
  { crop: 'maize', season: 'Kharif/Rabi', duration: '90-120 Days', temp: '18-32°C', ph: '5.5-7.5', water: '500-800 mm', soil: ['Loamy'] },
  { crop: 'cotton', season: 'Kharif', duration: '150-180 Days', temp: '21-30°C', ph: '6.0-8.0', water: '700-1300 mm', soil: ['Black', 'Loamy'] },
  { crop: 'jute', season: 'Kharif', duration: '120-150 Days', temp: '24-35°C', ph: '6.0-7.5', water: '1500-2500 mm', soil: ['Alluvial', 'Loamy'] },
  { crop: 'wheat', season: 'Rabi', duration: '120-140 Days', temp: '12-25°C', ph: '6.0-7.5', water: '450-650 mm', soil: ['Loamy', 'Clayey'] },
  { crop: 'barley', season: 'Rabi', duration: '90-120 Days', temp: '12-24°C', ph: '6.0-7.5', water: '400-600 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'sugarcane', season: 'Kharif/Rabi', duration: '270-360 Days', temp: '21-32°C', ph: '6.0-7.5', water: '1500-2500 mm', soil: ['Loamy', 'Clayey'] },
  { crop: 'mustard', season: 'Rabi', duration: '90-120 Days', temp: '15-25°C', ph: '6.0-7.5', water: '300-500 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'soybean', season: 'Kharif', duration: '90-120 Days', temp: '20-30°C', ph: '6.0-7.0', water: '400-650 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'banana', season: 'All-season', duration: '300-360 Days', temp: '26-32°C', ph: '5.5-7.0', water: '1200-1800 mm', soil: ['Loamy', 'Alluvial'] },
  { crop: 'coconut', season: 'All-season', duration: '365-400 Days', temp: '25-35°C', ph: '5.5-8.0', water: '1200-2200 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'coffee', season: 'All-season', duration: '365-420 Days', temp: '18-28°C', ph: '5.5-6.5', water: '1200-2200 mm', soil: ['Loamy', 'Red'] },
  { crop: 'apple', season: 'Winter', duration: '150-180 Days', temp: '21-24°C', ph: '5.5-6.5', water: '100-125 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'blackgram', season: 'Kharif', duration: '75-90 Days', temp: '25-35°C', ph: '6.5-7.8', water: '60-75 mm', soil: ['Loamy', 'Clayey'] },
  { crop: 'chickpea', season: 'Rabi', duration: '90-110 Days', temp: '17-21°C', ph: '6.0-8.9', water: '65-95 mm', soil: ['Loamy', 'Clayey'] },
  { crop: 'grapes', season: 'Rabi', duration: '120-150 Days', temp: '9-42°C', ph: '5.5-6.5', water: '65-75 mm', soil: ['Sandy', 'Loamy'] },
  { crop: 'kidneybeans', season: 'Rabi', duration: '90-110 Days', temp: '15-25°C', ph: '5.5-6.0', water: '60-150 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'lentil', season: 'Rabi', duration: '110-130 Days', temp: '18-30°C', ph: '5.9-7.8', water: '35-55 mm', soil: ['Loamy', 'Clayey'] },
  { crop: 'mango', season: 'Kharif', duration: '120-150 Days', temp: '27-36°C', ph: '4.5-7.0', water: '89-101 mm', soil: ['Alluvial', 'Loamy'] },
  { crop: 'mothbeans', season: 'Kharif', duration: '75-90 Days', temp: '24-32°C', ph: '3.5-9.9', water: '31-74 mm', soil: ['Sandy', 'Loamy'] },
  { crop: 'mungbean', season: 'Kharif', duration: '60-75 Days', temp: '27-30°C', ph: '6.2-7.2', water: '36-60 mm', soil: ['Loamy', 'Sandy'] },
  { crop: 'pomegranate', season: 'All-season', duration: '120-150 Days', temp: '18-25°C', ph: '5.6-7.2', water: '103-113 mm', soil: ['Sandy', 'Loamy'] },
];

export const AdvisoryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeason, setSelectedSeason] = useState('All');
  const [selectedCrop, setSelectedCrop] = useState(null);

  const filteredCrops = CROP_DATABASE.filter((item) => {
    const matchesSearch = item.crop.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSeason = selectedSeason === 'All' || item.season.includes(selectedSeason);
    return matchesSearch && matchesSeason;
  });

  return (
    <div className="w-full flex flex-col gap-stack-lg animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">
          Crop Knowledge Base & Advisory Catalog
        </h1>
        <p className="font-body-md text-body-md text-secondary">
          Explore agronomic requirements, soil pH limits, and cultivation cycles for all 22 supported crops.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-[#F9FAFB] p-4 rounded-xl border border-[#E5E7EB]">
        
        <div className="relative w-full md:w-96">
          <Search className="w-5 h-5 text-secondary absolute left-3.5 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Search crop (e.g. Rice, Grapes, Pomegranate)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm text-on-surface outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <Filter className="w-4 h-4 text-secondary shrink-0" />
          {['All', 'Kharif', 'Rabi', 'All-season', 'Winter'].map((season) => (
            <button
              key={season}
              onClick={() => setSelectedSeason(season)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedSeason === season
                  ? 'bg-primary text-on-primary font-bold'
                  : 'bg-white text-secondary border border-[#E5E7EB] hover:border-primary/40'
              }`}
            >
              {season}
            </button>
          ))}
        </div>

      </div>

      {/* Crop Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCrops.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedCrop(item)}
            className="bg-white border border-[#E5E7EB] rounded-xl p-5 hover:border-primary/50 transition-all shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-surface-container-low flex items-center justify-center text-primary border border-[#E5E7EB]">
                    <Sprout className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-on-surface text-lg capitalize">
                      {item.crop}
                    </h3>
                    <span className="text-xs text-secondary bg-surface-container-low px-2 py-0.5 rounded border border-[#E5E7EB]">
                      {item.season}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs py-3 border-t border-b border-[#F0F0F0] my-3">
                <div className="text-secondary">
                  Duration: <span className="font-semibold text-on-surface">{item.duration}</span>
                </div>
                <div className="text-secondary">
                  Ideal Temp: <span className="font-semibold text-on-surface">{item.temp}</span>
                </div>
                <div className="text-secondary">
                  Ideal pH: <span className="font-semibold text-on-surface">{item.ph}</span>
                </div>
                <div className="text-secondary">
                  Water: <span className="font-semibold text-on-surface">{item.water}</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-primary font-semibold pt-1">
              <span>View Cultivation Specs</span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedCrop && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 relative border border-[#E5E7EB] shadow-2xl animate-scaleUp">
            <button
              onClick={() => setSelectedCrop(null)}
              className="absolute top-4 right-4 p-1 rounded-full text-secondary hover:text-on-surface hover:bg-surface-container-low"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Sprout className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-on-surface capitalize">
                  {selectedCrop.crop}
                </h2>
                <span className="text-xs bg-surface-container-low px-2.5 py-0.5 rounded border border-[#E5E7EB] text-secondary font-medium">
                  {selectedCrop.season} Crop
                </span>
              </div>
            </div>

            <div className="space-y-3 border-t border-b border-[#E5E7EB] py-4 my-4 text-sm">
              <div className="flex justify-between">
                <span className="text-secondary">Growth Duration</span>
                <span className="font-semibold text-on-surface">{selectedCrop.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Ideal Temperature</span>
                <span className="font-semibold text-on-surface">{selectedCrop.temp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Optimal Soil pH</span>
                <span className="font-semibold text-on-surface">{selectedCrop.ph}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Seasonal Water Requirement</span>
                <span className="font-semibold text-on-surface">{selectedCrop.water}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-secondary">Soil Type Compatibility</span>
                <span className="font-semibold text-on-surface">{selectedCrop.soil.join(', ')}</span>
              </div>
            </div>

            <div className="bg-surface-container-low p-3.5 rounded-lg border border-[#E5E7EB] text-xs text-secondary">
              <span className="font-bold text-primary block mb-1">Agronomic Note</span>
              Maintain proper field drainage and monitor seasonal rainfall patterns for optimal yield performance.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
