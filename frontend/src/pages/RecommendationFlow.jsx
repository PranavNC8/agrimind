import React from 'react';
import { useAgroMind } from '../context/AgroMindContext';
import { LocationInput } from '../components/LocationInput';
import { NutrientInput } from '../components/NutrientInput';
import { PhSlider } from '../components/PhSlider';
import { LoadingState } from '../components/LoadingState';
import { WeatherCard } from '../components/WeatherCard';
import { RecommendationCard } from '../components/RecommendationCard';
import { AlternativeCrops } from '../components/AlternativeCrops';
import { MetricTable } from '../components/MetricTable';
import { Brain, Thermometer, Cpu, BookOpen, LineChart, RotateCcw, AlertCircle } from 'lucide-react';

export const RecommendationFlow = () => {
  const {
    formValues,
    updateFormField,
    submitRecommendation,
    isLoading,
    recommendationResult,
    hasSubmitted,
    resetForm,
    error,
  } = useAgroMind();

  const handleSubmit = (e) => {
    e.preventDefault();
    submitRecommendation();
  };

  if (isLoading) {
    return <LoadingState />;
  }

  if (hasSubmitted && recommendationResult) {
    const topMatch = recommendationResult.recommendations?.[0];
    const alternatives = recommendationResult.recommendations?.slice(1) || [];

    return (
      <div className="w-full flex flex-col gap-stack-lg animate-fadeIn">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-headline-lg text-headline-lg font-bold text-on-surface mb-2">
              Crop Recommendation Results
            </h1>
            <p className="font-body-md text-body-md text-secondary">
              Based on real-time environmental analysis and trained Machine Learning models.
            </p>
          </div>
          <button
            onClick={resetForm}
            className="flex items-center gap-2 bg-surface-container-high hover:bg-surface-container-highest text-on-surface px-4 py-2.5 rounded-lg border border-[#E5E7EB] transition-colors self-start md:self-auto font-medium text-sm"
          >
            <RotateCcw className="w-4 h-4 text-primary" />
            Analyze Another Farm
          </button>
        </div>

        {/* Live Weather Card */}
        <WeatherCard
          locationName={recommendationResult.location}
          weatherData={recommendationResult.weather}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
          {/* Main Column */}
          <div className="lg:col-span-8 flex flex-col gap-stack-lg">
            
            {/* Primary Recommendation */}
            <RecommendationCard
              topRecommendation={topMatch}
              weatherData={recommendationResult.weather}
              formValues={formValues}
            />

            {/* Alternatives */}
            <AlternativeCrops alternatives={alternatives} />

            {/* Metric Comparison Table */}
            <MetricTable recommendations={recommendationResult.recommendations} />
          </div>

          {/* Sidebar / Farm Parameters Overview */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-6 shadow-sm">
              <h3 className="text-body-lg font-bold text-on-surface mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                Input Farm Parameters
              </h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                  <span className="text-secondary">Location</span>
                  <span className="font-semibold text-on-surface">{recommendationResult.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                  <span className="text-secondary">Nitrogen (N)</span>
                  <span className="font-bold text-primary">{formValues.N} mg/kg</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                  <span className="text-secondary">Phosphorus (P)</span>
                  <span className="font-bold text-primary">{formValues.P} mg/kg</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                  <span className="text-secondary">Potassium (K)</span>
                  <span className="font-bold text-primary">{formValues.K} mg/kg</span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#E5E7EB]">
                  <span className="text-secondary">Soil pH</span>
                  <span className="font-bold text-emerald-700">{formValues.ph}</span>
                </div>
              </div>

              <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20 text-xs text-secondary leading-relaxed">
                <span className="font-bold text-primary block mb-1">Model Information</span>
                Random Forest Classifier (22 Crop Classes) trained on agricultural soil profiles and real-time climate inputs.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-headline-lg-mobile md:text-display-lg font-bold text-on-surface mb-4 tracking-tight">
          Find the Best Crop for Your Farm
        </h1>
        <p className="text-body-lg text-secondary">
          Get AI-powered crop recommendations using soil nutrients (N, P, K), soil pH, farm location, and real-time weather conditions.
        </p>
      </section>

      {/* Error Alert if any */}
      {error && (
        <div className="max-w-4xl w-full mb-6 p-4 bg-error-container text-on-error-container rounded-xl flex items-center gap-3 border border-error/20">
          <AlertCircle className="w-5 h-5 shrink-0 text-error" />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      {/* Main Input Form Card */}
      <section className="max-w-4xl w-full mx-auto mb-20 relative">
        <div className="bg-[#F9FAFB] rounded-xl border border-[#E5E7EB] p-6 md:p-10 ambient-shadow relative z-10">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Location */}
            <LocationInput
              value={formValues.location}
              onChange={(val) => updateFormField('location', val)}
            />

            {/* Nutrients Grid */}
            <NutrientInput
              values={formValues}
              onChange={(field, val) => updateFormField(field, val)}
            />

            {/* Soil pH Slider */}
            <PhSlider
              value={formValues.ph}
              onChange={(val) => updateFormField('ph', val)}
            />

            {/* Submit Button */}
            <div className="pt-6 border-t border-[#E5E7EB] flex justify-center">
              <button
                type="submit"
                className="premium-button text-on-primary text-headline-md font-bold rounded-lg py-4 px-10 w-full md:w-auto min-w-[300px] flex items-center justify-center gap-2 text-lg shadow-md cursor-pointer"
              >
                <Brain className="w-6 h-6" />
                Get AI Recommendation
              </button>
            </div>

          </form>
        </div>

        {/* Decorative blur behind card */}
        <div className="absolute -inset-4 bg-primary/5 blur-2xl -z-10 rounded-3xl"></div>
      </section>

      {/* Features Highlight Section */}
      <section className="max-w-container-max w-full mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB] flex flex-col items-start hover:border-primary/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4 text-primary">
              <Thermometer className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-body-md font-semibold text-on-surface mb-2">Live Weather Analysis</h4>
            <p className="text-body-md text-secondary text-sm">
              Integrates real-time temperature, humidity, and rainfall data for your location.
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB] flex flex-col items-start hover:border-primary/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4 text-primary">
              <Cpu className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-body-md font-semibold text-on-surface mb-2">AI Crop Prediction</h4>
            <p className="text-body-md text-secondary text-sm">
              Advanced machine learning models analyze your specific soil profile for maximum yield.
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB] flex flex-col items-start hover:border-primary/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4 text-primary">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-body-md font-semibold text-on-surface mb-2">Knowledge Base</h4>
            <p className="text-body-md text-secondary text-sm">
              Access detailed cultivation guides and best practices for all 22 supported crops.
            </p>
          </div>

          <div className="bg-[#F9FAFB] p-6 rounded-xl border border-[#E5E7EB] flex flex-col items-start hover:border-primary/40 transition-all shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center mb-4 text-primary">
              <LineChart className="w-5 h-5 text-primary" />
            </div>
            <h4 className="text-body-md font-semibold text-on-surface mb-2">Explainable Results</h4>
            <p className="text-body-md text-secondary text-sm">
              Understand exactly why a crop was recommended based on your input parameters.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};
