import { Droplets, Leaf, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { useFarmer } from '@/contexts/FarmerContext';
import { CROP_TYPES, SOIL_TYPES, getWaterRecommendation, getFertilizerRecommendation } from '@/data/cropData';
import MainLayout from '@/components/layout/MainLayout';

export default function RecommendationsPage() {
  const { cropDetails } = useFarmer();

  if (!cropDetails) {
    return (
      <MainLayout>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Please complete crop setup first.</p>
        </div>
      </MainLayout>
    );
  }

  const crop = CROP_TYPES.find(c => c.value === cropDetails.cropType);
  const soil = SOIL_TYPES.find(s => s.value === cropDetails.soilType);
  const waterRec = getWaterRecommendation(cropDetails.cropType, cropDetails.soilType, cropDetails.fieldSize);
  const fertilizerRec = getFertilizerRecommendation(cropDetails.cropType, cropDetails.soilType, cropDetails.fieldSize);

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Water & Fertilizer Recommendations
          </h1>
          <p className="text-muted-foreground mt-1">
            Personalized recommendations for {crop?.label} on {soil?.label}
          </p>
        </div>

        {/* Summary Card */}
        <div className="card-farm gradient-primary text-primary-foreground">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className="text-sm opacity-80">Crop</p>
              <p className="text-xl font-bold">{crop?.label.split(' ')[0]}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Soil</p>
              <p className="text-xl font-bold capitalize">{cropDetails.soilType}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Field Size</p>
              <p className="text-xl font-bold">{cropDetails.fieldSize} {cropDetails.fieldUnit}</p>
            </div>
            <div>
              <p className="text-sm opacity-80">Irrigation</p>
              <p className="text-xl font-bold capitalize">{cropDetails.irrigationType}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Water Recommendations */}
          <div className="card-elevated">
            <div className="flex items-center gap-3 mb-6">
              <div className="icon-circle bg-water/10">
                <Droplets className="w-6 h-6 text-water" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Water Requirements</h2>
                <p className="text-sm text-muted-foreground">Irrigation schedule for your crop</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Main Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-water/5 rounded-xl border border-water/20">
                  <p className="text-sm text-muted-foreground">Daily Water Need</p>
                  <p className="text-3xl font-bold text-water">{waterRec.dailyWater}L</p>
                  <p className="text-xs text-muted-foreground mt-1">for {cropDetails.fieldSize} {cropDetails.fieldUnit}</p>
                </div>
                <div className="p-4 bg-water/5 rounded-xl border border-water/20">
                  <p className="text-sm text-muted-foreground">Irrigation Interval</p>
                  <p className="text-3xl font-bold text-water">{waterRec.irrigationInterval}</p>
                  <p className="text-xs text-muted-foreground mt-1">days between watering</p>
                </div>
              </div>

              {/* Best Time */}
              <div className="flex items-center gap-3 p-4 bg-muted/50 rounded-lg">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <p className="font-medium text-foreground">Best Time to Water</p>
                  <p className="text-sm text-muted-foreground">{waterRec.bestTime}</p>
                </div>
              </div>

              {/* Tips */}
              <div>
                <h4 className="font-medium text-foreground mb-3">Important Tips</h4>
                <ul className="space-y-2">
                  {waterRec.notes.map((note, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Fertilizer Recommendations */}
          <div className="card-elevated">
            <div className="flex items-center gap-3 mb-6">
              <div className="icon-circle bg-earth/10">
                <Leaf className="w-6 h-6 text-earth" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Fertilizer Requirements</h2>
                <p className="text-sm text-muted-foreground">Manure and nutrient schedule</p>
              </div>
            </div>

            <div className="space-y-4">
              {fertilizerRec.map((fert, index) => (
                <div key={index} className="p-4 border border-border rounded-xl">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{fert.name}</h4>
                    <span className="badge-secondary">
                      {fert.quantity} {fert.unit}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{fert.frequency}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{fert.applicationMethod}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Warning */}
            <div className="mt-6 alert-warning">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Important</p>
                  <p className="text-sm text-muted-foreground">
                    Get your soil tested before applying fertilizers. Over-fertilization can harm your crops.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Table */}
        <div className="card-elevated">
          <h3 className="text-lg font-semibold text-foreground mb-4">Application Schedule</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Growth Stage</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Days</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Water</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Fertilizer</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 text-foreground">Germination</td>
                  <td className="py-3 px-4 text-muted-foreground">0-14</td>
                  <td className="py-3 px-4 text-water">Light watering daily</td>
                  <td className="py-3 px-4 text-muted-foreground">DAP at sowing</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 text-foreground">Seedling</td>
                  <td className="py-3 px-4 text-muted-foreground">15-30</td>
                  <td className="py-3 px-4 text-water">Moderate watering</td>
                  <td className="py-3 px-4 text-muted-foreground">First Urea dose</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 text-foreground">Vegetative</td>
                  <td className="py-3 px-4 text-muted-foreground">31-60</td>
                  <td className="py-3 px-4 text-water">Regular irrigation</td>
                  <td className="py-3 px-4 text-muted-foreground">Second Urea + Potash</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="py-3 px-4 text-foreground">Flowering</td>
                  <td className="py-3 px-4 text-muted-foreground">61-90</td>
                  <td className="py-3 px-4 text-water">Critical irrigation</td>
                  <td className="py-3 px-4 text-muted-foreground">Micronutrient spray</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 text-foreground">Maturity</td>
                  <td className="py-3 px-4 text-muted-foreground">91+</td>
                  <td className="py-3 px-4 text-water">Reduce watering</td>
                  <td className="py-3 px-4 text-muted-foreground">No fertilizer</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
