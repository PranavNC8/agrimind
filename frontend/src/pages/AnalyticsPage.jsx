import React, { useState, useMemo } from 'react';
import { useAgroMind } from '../context/AgroMindContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  LineChart,
  Line,
  Legend
} from 'recharts';
import {
  Activity,
  Sprout,
  Sparkles,
  MapPin,
  Search,
  Trash2,
  ExternalLink,
  BarChart2,
  PieChart as PieIcon,
  TrendingUp,
  Droplets,
  Calendar,
  Thermometer
} from 'lucide-react';

export const AnalyticsPage = () => {
  const { history, deleteHistoryItem, clearHistory, loadHistoryItem } = useAgroMind();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCropFilter, setSelectedCropFilter] = useState('ALL');

  // Filter history based on search query and crop filter
  const filteredHistory = useMemo(() => {
    return history.filter(item => {
      const matchSearch =
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.topCrop?.crop?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.dateFormatted?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchCrop =
        selectedCropFilter === 'ALL' ||
        item.topCrop?.crop?.toLowerCase() === selectedCropFilter.toLowerCase();

      return matchSearch && matchCrop;
    });
  }, [history, searchQuery, selectedCropFilter]);

  // --- OVERALL COMPUTED METRICS ---
  const overallMetrics = useMemo(() => {
    if (!history || history.length === 0) {
      return {
        totalDetections: 0,
        topCropName: 'N/A',
        topCropShare: 0,
        avgConfidence: 0,
        mostFrequentLocation: 'N/A',
        avgN: 0,
        avgP: 0,
        avgK: 0,
        avgPh: 0,
      };
    }

    const total = history.length;
    const cropCounts = {};
    let totalConf = 0;
    const locationCounts = {};

    let sumN = 0, sumP = 0, sumK = 0, sumPh = 0;

    history.forEach(item => {
      const crop = item.topCrop?.crop || 'unknown';
      cropCounts[crop] = (cropCounts[crop] || 0) + 1;
      totalConf += item.topCrop?.confidence || 0;

      const loc = item.location.split(',')[0] || item.location;
      locationCounts[loc] = (locationCounts[loc] || 0) + 1;

      sumN += Number(item.N || 0);
      sumP += Number(item.P || 0);
      sumK += Number(item.K || 0);
      sumPh += Number(item.ph || 0);
    });

    let topCropName = 'N/A';
    let maxCropCount = 0;
    Object.entries(cropCounts).forEach(([crop, count]) => {
      if (count > maxCropCount) {
        maxCropCount = count;
        topCropName = crop;
      }
    });

    let topLoc = 'N/A';
    let maxLocCount = 0;
    Object.entries(locationCounts).forEach(([loc, count]) => {
      if (count > maxLocCount) {
        maxLocCount = count;
        topLoc = loc;
      }
    });

    return {
      totalDetections: total,
      topCropName: topCropName.charAt(0).toUpperCase() + topCropName.slice(1),
      topCropShare: Math.round((maxCropCount / total) * 100),
      avgConfidence: Math.round((totalConf / total) * 100),
      mostFrequentLocation: topLoc,
      avgN: Math.round(sumN / total),
      avgP: Math.round(sumP / total),
      avgK: Math.round(sumK / total),
      avgPh: (sumPh / total).toFixed(1),
    };
  }, [history]);

  // 1. Crop Distribution Chart Data
  const cropDistributionData = useMemo(() => {
    const counts = {};
    history.forEach(item => {
      const crop = item.topCrop?.crop || 'Other';
      const formatted = crop.charAt(0).toUpperCase() + crop.slice(1);
      counts[formatted] = (counts[formatted] || 0) + 1;
    });

    return Object.entries(counts).map(([name, count]) => ({
      name,
      detections: count,
    }));
  }, [history]);

  // 2. Timeline Confidence & Rainfall Trend Chart
  const timelineData = useMemo(() => {
    return [...history].reverse().map((item, index) => ({
      index: `#${index + 1}`,
      label: item.location.split(',')[0],
      confidence: Math.round((item.topCrop?.confidence || 0) * 100),
      rainfall: Math.round(item.weather?.rainfall || 0),
      temp: Math.round(item.weather?.temperature || 0),
    }));
  }, [history]);

  // 3. Average Soil Profile Radar Data
  const nutrientRadarData = useMemo(() => {
    return [
      { subject: 'Nitrogen (N)', value: overallMetrics.avgN, fullMark: 140 },
      { subject: 'Phosphorus (P)', value: overallMetrics.avgP, fullMark: 140 },
      { subject: 'Potassium (K)', value: overallMetrics.avgK, fullMark: 200 },
      { subject: 'pH Level (x10)', value: Math.round(overallMetrics.avgPh * 10), fullMark: 140 },
    ];
  }, [overallMetrics]);

  // Unique list of crops for filter dropdown
  const uniqueCrops = useMemo(() => {
    const cropsSet = new Set();
    history.forEach(item => {
      if (item.topCrop?.crop) cropsSet.add(item.topCrop.crop);
    });
    return Array.from(cropsSet);
  }, [history]);

  return (
    <div className="w-full flex flex-col gap-6 animate-fadeIn pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5E7EB] pb-5">
        <div>
          <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-1 flex items-center gap-2">
            <Activity className="w-7 h-7 text-primary" />
            Detection Analytics & History Log
          </h1>
          <p className="font-body-md text-body-md text-secondary">
            Aggregated metrics, historical crop trends, and detection records from previous ML recommendation runs.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to clear all prediction history?')) {
                clearHistory();
              }
            }}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors self-start md:self-auto"
          >
            <Trash2 className="w-4 h-4" />
            Clear All History
          </button>
        )}
      </div>

      {/* OVERALL TOP METRICS BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Detections */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <span className="text-xs font-semibold text-secondary block uppercase tracking-wider">Total Detections</span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-on-surface">{overallMetrics.totalDetections}</span>
              <span className="text-xs font-medium text-emerald-600">Active History</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Top Recommended Crop */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center shrink-0">
            <Sprout className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <span className="text-xs font-semibold text-secondary block uppercase tracking-wider">Top Recommended Crop</span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-on-surface">{overallMetrics.topCropName}</span>
              {overallMetrics.topCropShare > 0 && (
                <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                  {overallMetrics.topCropShare}% share
                </span>
              )}
            </div>
          </div>
        </div>

        {/* KPI 3: Avg Confidence */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <span className="text-xs font-semibold text-secondary block uppercase tracking-wider">Avg Model Confidence</span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-bold text-on-surface">{overallMetrics.avgConfidence}%</span>
              <span className="text-xs font-medium text-blue-600">High Precision</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Most Queried Region */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center shrink-0">
            <MapPin className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <span className="text-xs font-semibold text-secondary block uppercase tracking-wider">Top Location</span>
            <div className="flex items-baseline gap-2 mt-0.5 truncate">
              <span className="text-xl font-bold text-on-surface truncate">{overallMetrics.mostFrequentLocation}</span>
            </div>
          </div>
        </div>

      </div>

      {/* ANALYTICAL CHARTS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Crop Recommendation Frequency */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-on-surface text-lg">
                Historical Crop Frequency Distribution
              </h3>
            </div>
            <span className="text-xs text-secondary font-medium bg-[#F3F4F6] px-2.5 py-1 rounded-full">
              {cropDistributionData.length} Unique Crops
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cropDistributionData} margin={{ top: 10, right: 30, left: 0, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#575e70" tick={{ fontSize: 12 }} />
                <YAxis stroke="#575e70" tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', borderColor: '#E5E7EB', fontSize: '12px' }}
                />
                <Bar dataKey="detections" name="Total Predictions" fill="#006b2c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Average Soil Profile Radar */}
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <PieIcon className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-on-surface text-lg">
              Avg Soil Profile
            </h3>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={nutrientRadarData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" stroke="#575e70" tick={{ fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 140]} stroke="#bdcaba" />
                <Radar name="Average Soil Inputs" dataKey="value" stroke="#006b2c" fill="#006b2c" fillOpacity={0.45} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Chart 3: Historical Confidence & Rainfall Trends */}
      {timelineData.length > 1 && (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-on-surface text-lg">
              Historical Confidence (%) & Rainfall (mm) Correlation Trend
            </h3>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData} margin={{ top: 10, right: 30, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="label" stroke="#575e70" tick={{ fontSize: 11 }} />
                <YAxis stroke="#575e70" tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', borderColor: '#E5E7EB', fontSize: '12px' }} />
                <Legend />
                <Line type="monotone" dataKey="confidence" name="Confidence Score (%)" stroke="#006b2c" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="#2563eb" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* PREVIOUS DETECTIONS HISTORY TABLE */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 shadow-sm mt-2">
        
        {/* Table Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h3 className="font-bold text-on-surface text-xl flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              Previous Detections Log
            </h3>
            <p className="text-xs text-secondary mt-0.5">
              Click any detection entry to reload parameters into the recommendation model.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-secondary absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search location or crop..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 text-xs border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-primary w-48 sm:w-56"
              />
            </div>

            {/* Filter Crop Dropdown */}
            {uniqueCrops.length > 0 && (
              <select
                value={selectedCropFilter}
                onChange={e => setSelectedCropFilter(e.target.value)}
                className="px-3 py-1.5 text-xs border border-[#E5E7EB] rounded-lg focus:outline-none focus:border-primary bg-white font-medium text-on-surface"
              >
                <option value="ALL">All Crops ({history.length})</option>
                {uniqueCrops.map(crop => (
                  <option key={crop} value={crop}>
                    {crop.charAt(0).toUpperCase() + crop.slice(1)}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* Table Content */}
        {filteredHistory.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-[#E5E7EB] rounded-xl bg-gray-50/50">
            <Sprout className="w-10 h-10 text-gray-400 mx-auto mb-2 stroke-1" />
            <h4 className="font-semibold text-on-surface text-sm">No Detections Found</h4>
            <p className="text-xs text-secondary mt-1">
              {searchQuery || selectedCropFilter !== 'ALL'
                ? 'Try clearing your search filters to view previous runs.'
                : 'Submit a new crop recommendation to begin recording analytics history.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-secondary font-semibold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Date & Location</th>
                  <th className="py-3 px-4">Soil Profile (N-P-K / pH)</th>
                  <th className="py-3 px-4">Weather Snapshot</th>
                  <th className="py-3 px-4">Top Crop Match</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {filteredHistory.map(item => {
                  const cropName = item.topCrop?.crop
                    ? item.topCrop.crop.charAt(0).toUpperCase() + item.topCrop.crop.slice(1)
                    : 'N/A';
                  const confPct = Math.round((item.topCrop?.confidence || 0) * 100);

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-emerald-50/40 transition-colors group cursor-pointer"
                      onClick={() => loadHistoryItem(item)}
                    >
                      {/* Date & Location */}
                      <td className="py-4 px-4">
                        <div className="font-semibold text-on-surface text-sm flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                          {item.location}
                        </div>
                        <div className="text-[11px] text-secondary flex items-center gap-1 mt-0.5 font-mono">
                          <Calendar className="w-3 h-3" />
                          {item.timestamp || item.dateFormatted}
                        </div>
                      </td>

                      {/* Soil Profile */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2 font-mono text-[11px]">
                          <span className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-semibold border border-emerald-200">
                            N:{item.N}
                          </span>
                          <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-semibold border border-blue-200">
                            P:{item.P}
                          </span>
                          <span className="bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-semibold border border-purple-200">
                            K:{item.K}
                          </span>
                          <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded font-semibold border border-gray-200">
                            pH:{item.ph}
                          </span>
                        </div>
                      </td>

                      {/* Weather Snapshot */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3 text-secondary text-[11px]">
                          <span className="flex items-center gap-1">
                            <Thermometer className="w-3.5 h-3.5 text-amber-500" />
                            {item.weather?.temperature}°C
                          </span>
                          <span className="flex items-center gap-1">
                            <Droplets className="w-3.5 h-3.5 text-blue-500" />
                            {item.weather?.humidity}%
                          </span>
                        </div>
                      </td>

                      {/* Top Crop Match */}
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-on-surface text-sm">{cropName}</span>
                          <span className="inline-flex items-center bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded-full text-[11px]">
                            {confPct}% match
                          </span>
                        </div>
                        {item.topCrop?.season && (
                          <span className="text-[11px] text-secondary">
                            Season: {item.topCrop.season}
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-4 px-4 text-right" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => loadHistoryItem(item)}
                            title="Load detection into recommendation view"
                            className="p-1.5 text-primary hover:bg-primary/10 rounded-lg transition-colors flex items-center gap-1 font-semibold text-[11px]"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            Inspect
                          </button>

                          <button
                            onClick={() => deleteHistoryItem(item.id)}
                            title="Delete record"
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
