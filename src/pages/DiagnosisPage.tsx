import { useState, useRef } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle, Loader2, Leaf } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';

export default function DiagnosisPage() {
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    problem: string;
    confidence: number;
    description: string;
    solutions: string[];
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        analyzeImage();
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    setIsAnalyzing(true);
    setResult(null);
    // Simulated analysis
    setTimeout(() => {
      setResult({
        problem: 'Nitrogen Deficiency',
        confidence: 85,
        description: 'Yellowing of lower leaves indicates nitrogen deficiency. Common in vegetative growth stage.',
        solutions: [
          'Apply Urea fertilizer (50kg/acre)',
          'Use organic compost or vermicompost',
          'Consider foliar spray of 2% Urea solution',
          'Ensure proper irrigation for nutrient uptake'
        ]
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Image-Based Crop Diagnosis</h1>
          <p className="text-muted-foreground mt-1">Upload a photo to identify crop problems</p>
        </div>

        <div className="card-elevated">
          <div className="text-center">
            {!image ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-border rounded-xl p-12 cursor-pointer hover:border-primary transition-colors"
              >
                <Camera className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-lg font-medium text-foreground mb-2">Upload Crop Photo</p>
                <p className="text-sm text-muted-foreground mb-4">Take a photo of affected leaves, stems, or soil</p>
                <button className="btn-primary inline-flex items-center gap-2">
                  <Upload className="w-5 h-5" /> Choose Image
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <img src={image} alt="Uploaded" className="max-h-64 mx-auto rounded-lg" />
                <button onClick={() => { setImage(null); setResult(null); }} className="text-primary hover:underline">
                  Upload Different Image
                </button>
              </div>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
          </div>
        </div>

        {isAnalyzing && (
          <div className="card-elevated text-center py-8">
            <Loader2 className="w-12 h-12 mx-auto text-primary animate-spin mb-4" />
            <p className="text-lg font-medium text-foreground">Analyzing your image...</p>
          </div>
        )}

        {result && (
          <div className="card-elevated">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-8 h-8 text-warning" />
              <div>
                <h3 className="text-xl font-bold text-foreground">{result.problem}</h3>
                <p className="text-sm text-muted-foreground">Confidence: {result.confidence}%</p>
              </div>
            </div>
            <p className="text-muted-foreground mb-4">{result.description}</p>
            <h4 className="font-medium text-foreground mb-2">Recommended Solutions:</h4>
            <ul className="space-y-2">
              {result.solutions.map((sol, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{sol}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
