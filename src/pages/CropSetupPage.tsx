import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sprout, Droplets, MapPin, Calendar, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { useFarmer } from '@/contexts/FarmerContext';
import { CROP_TYPES, SOIL_TYPES } from '@/data/cropData';
import { toast } from 'sonner';

export default function CropSetupPage() {
  const navigate = useNavigate();
  const { farmer, setCropDetails } = useFarmer();
  const [formData, setFormData] = useState({
    cropType: '',
    soilType: '',
    fieldSize: '',
    fieldUnit: 'acre' as 'acre' | 'hectare' | 'bigha',
    sowingDate: '',
    irrigationType: 'drip' as 'drip' | 'sprinkler' | 'flood' | 'rainfed',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.cropType) {
      newErrors.cropType = 'Please select a crop';
    }
    if (!formData.soilType) {
      newErrors.soilType = 'Please select soil type';
    }
    if (!formData.fieldSize || parseFloat(formData.fieldSize) <= 0) {
      newErrors.fieldSize = 'Enter valid field size';
    }
    if (!formData.sowingDate) {
      newErrors.sowingDate = 'Please enter sowing date';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    const cropData = {
      farmerId: farmer?.id,
      cropType: formData.cropType,
      soilType: formData.soilType,
      fieldSize: parseFloat(formData.fieldSize),
      fieldUnit: formData.fieldUnit,
      sowingDate: formData.sowingDate,
      irrigationType: formData.irrigationType,
    };

    try {
      // Save to local context
      setCropDetails({
        cropType: formData.cropType,
        soilType: formData.soilType,
        fieldSize: parseFloat(formData.fieldSize),
        fieldUnit: formData.fieldUnit,
        sowingDate: formData.sowingDate,
        irrigationType: formData.irrigationType,
      });

      // Save to backend if logged in
      if (farmer?.id) {
        const response = await fetch('http://localhost:5002/api/crops', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(cropData),
        });

        if (!response.ok) {
          throw new Error('Failed to save crop details to server');
        }
      }
      
      toast.success('Crop setup complete!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Crop setup error:', error);
      toast.error('Could not save details to server. Local data saved.');
      navigate('/dashboard'); // Still navigate since local state is updated
    } finally {
      setIsLoading(false);
    }
  };

  const selectedCrop = CROP_TYPES.find(c => c.value === formData.cropType);
  const selectedSoil = SOIL_TYPES.find(s => s.value === formData.soilType);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
            <Sprout className="w-9 h-9 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Setup Your Crop</h1>
          <p className="text-muted-foreground">
            Tell us about your crop and field to get personalized recommendations
          </p>
          {farmer && (
            <p className="text-sm text-primary mt-2">
              Welcome, {farmer.name} from {farmer.district}, {farmer.state}
            </p>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card-elevated space-y-6">
          {/* Crop Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Sprout className="w-4 h-4 inline mr-2" />
              Select Crop Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {CROP_TYPES.slice(0, 9).map(crop => (
                <button
                  key={crop.value}
                  type="button"
                  disabled={isLoading}
                  onClick={() => setFormData({ ...formData, cropType: crop.value })}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.cropType === crop.value
                      ? 'border-primary bg-primary/5 ring-2 ring-primary'
                      : 'border-border hover:border-primary/50 hover:bg-muted/50'
                  }`}
                >
                  <p className="font-medium text-foreground text-sm">{crop.label}</p>
                  <p className="text-xs text-muted-foreground capitalize">{crop.season} crop</p>
                </button>
              ))}
            </div>
            <select
              value={formData.cropType}
              disabled={isLoading}
              onChange={(e) => setFormData({ ...formData, cropType: e.target.value })}
              className="input-farm mt-3"
            >
              <option value="">Or select from all crops...</option>
              {CROP_TYPES.map(crop => (
                <option key={crop.value} value={crop.value}>{crop.label}</option>
              ))}
            </select>
            {errors.cropType && <p className="text-destructive text-sm mt-1">{errors.cropType}</p>}
          </div>

          {/* Soil Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <MapPin className="w-4 h-4 inline mr-2" />
              Soil Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {SOIL_TYPES.map(soil => {
                const isRecommended = formData.cropType && soil.crops.includes(formData.cropType);
                return (
                <button
                  key={soil.value}
                  type="button"
                  disabled={isLoading}
                  onClick={() => setFormData({ ...formData, soilType: soil.value })}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.soilType === soil.value
                      ? 'border-earth bg-earth/5 ring-2 ring-earth'
                      : isRecommended ? 'border-success bg-success/5 hover:border-success/50' : 'border-border hover:border-earth/50 hover:bg-muted/50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <p className="font-medium text-foreground text-sm">{soil.label}</p>
                    {isRecommended && <span className="text-[10px] bg-success/20 text-success px-2 py-0.5 rounded-full ml-1">Best Match</span>}
                  </div>
                </button>
              )})}
            </div>
            {errors.soilType && <p className="text-destructive text-sm mt-1">{errors.soilType}</p>}
            
            {selectedSoil && (
              <div className="mt-3 p-3 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Suitable crops:</strong> {selectedSoil.crops.join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Field Size */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Field Size
            </label>
            <div className="flex gap-3">
              <input
                type="number"
                step="0.1"
                min="0"
                placeholder="Enter size"
                disabled={isLoading}
                value={formData.fieldSize}
                onChange={(e) => setFormData({ ...formData, fieldSize: e.target.value })}
                className="input-farm flex-1"
              />
              <select
                value={formData.fieldUnit}
                disabled={isLoading}
                onChange={(e) => setFormData({ ...formData, fieldUnit: e.target.value as any })}
                className="input-farm w-32"
              >
                <option value="acre">Acre</option>
                <option value="hectare">Hectare</option>
                <option value="bigha">Bigha</option>
              </select>
            </div>
            {errors.fieldSize && <p className="text-destructive text-sm mt-1">{errors.fieldSize}</p>}
          </div>

          {/* Sowing Date */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Sowing Date
            </label>
            <input
              type="date"
              disabled={isLoading}
              value={formData.sowingDate}
              onChange={(e) => setFormData({ ...formData, sowingDate: e.target.value })}
              className="input-farm"
            />
            {errors.sowingDate && <p className="text-destructive text-sm mt-1">{errors.sowingDate}</p>}
          </div>

          {/* Irrigation Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              <Droplets className="w-4 h-4 inline mr-2" />
              Irrigation Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'drip', label: 'Drip Irrigation', desc: 'Water efficient' },
                { value: 'sprinkler', label: 'Sprinkler', desc: 'Even coverage' },
                { value: 'flood', label: 'Flood/Canal', desc: 'Traditional method' },
                { value: 'rainfed', label: 'Rainfed', desc: 'Depends on rainfall' },
              ].map(type => {
                const soilHasIrrigation = selectedSoil && 'irrigation' in selectedSoil;
                const isRecommended = soilHasIrrigation && (selectedSoil as any).irrigation.includes(type.value);
                
                return (
                <button
                  key={type.value}
                  type="button"
                  disabled={isLoading}
                  onClick={() => setFormData({ ...formData, irrigationType: type.value as any })}
                  className={`p-3 rounded-lg border text-left transition-all ${
                    formData.irrigationType === type.value
                      ? 'border-water bg-water/5 ring-2 ring-water'
                      : isRecommended ? 'border-success bg-success/5 hover:border-success/50' : 'border-border hover:border-water/50 hover:bg-muted/50'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-foreground text-sm">{type.label}</p>
                      <p className="text-xs text-muted-foreground">{type.desc}</p>
                    </div>
                    {isRecommended && <span className="text-[10px] bg-success/20 text-success px-2 py-0.5 rounded-full ml-1 whitespace-nowrap">Recommended</span>}
                  </div>
                </button>
              )})}
            </div>
          </div>

          {/* Summary */}
          {selectedCrop && (
            <div className="p-4 gradient-primary rounded-lg text-primary-foreground">
              <h3 className="font-semibold mb-2">Your Crop Summary</h3>
              <p className="text-sm opacity-90">
                Growing <strong>{selectedCrop.label}</strong> on {formData.fieldSize || '0'} {formData.fieldUnit} 
                of <strong>{selectedSoil?.label || 'selected soil'}</strong> using {formData.irrigationType} irrigation.
              </p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              disabled={isLoading}
              onClick={() => navigate('/')}
              className="flex-1 px-6 py-3 rounded-lg border border-border text-foreground font-medium hover:bg-muted transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>
            <button 
              type="submit" 
              className="flex-1 btn-primary flex items-center justify-center gap-2"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Get Recommendations'}
              {!isLoading && <ArrowRight className="w-5 h-5" />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
