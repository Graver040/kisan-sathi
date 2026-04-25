import { useState, useRef } from 'react';
import { Camera, Upload, AlertCircle, CheckCircle, Loader2, Leaf, Lock } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { useFarmer } from '@/contexts/FarmerContext';
import { SubscriptionModal } from '@/components/subscription/SubscriptionModal';

export default function DiagnosisPage() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<{
    problem: string;
    confidence: number;
    description: string;
    solutions: string[];
    isHealthy: boolean;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showSubscription, setShowSubscription] = useState(false);
  
  const { subscriptionTier, diagnosisCount, extraUploads, incrementDiagnosis } = useFarmer();

  // Configuration for when the real backend API is ready
  const API_ENDPOINT = 'http://localhost:5000/api/diagnose'; 
  const USE_MOCK_API = false; // Set to false to use the real API

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        analyzeImage(file);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (file: File) => {
    // Check Subscription Limits
    if (subscriptionTier === 'free') {
      if (diagnosisCount >= 5 && extraUploads <= 0) {
        setShowSubscription(true);
        setImage(null);
        setImageFile(null);
        return;
      }
    }

    setIsAnalyzing(true);
    setResult(null);

    if (USE_MOCK_API) {
      // Simulated analysis using dataset classes
      const mockClasses = [
        {
          problem: 'Tomato___Bacterial_spot',
          confidence: 94.2,
          description: 'Bacterial spot is a devastating disease of tomatoes causing spots on leaves, stems, and fruits.',
          solutions: ['Remove infected plants', 'Apply copper-based fungicides', 'Avoid overhead watering'],
          isHealthy: false
        },
        {
          problem: 'Potato___Early_blight',
          confidence: 88.5,
          description: 'Early blight causes target-like spots on older leaves, reducing yield.',
          solutions: ['Apply appropriate fungicides', 'Practice crop rotation', 'Ensure proper spacing'],
          isHealthy: false
        },
        {
          problem: 'Corn_(maize)___healthy',
          confidence: 98.1,
          description: 'Your crop appears healthy with no visible signs of disease.',
          solutions: ['Continue regular maintenance', 'Monitor for pests', 'Maintain watering schedule'],
          isHealthy: true
        }
      ];

      setTimeout(() => {
        // Randomly pick a mock result for demonstration
        const randomResult = mockClasses[Math.floor(Math.random() * mockClasses.length)];
        setResult(randomResult);
        setIsAnalyzing(false);
      }, 2500);
      return;
    }

    // Real API integration code for when backend is ready
    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) throw new Error('API request failed');

      const data = await response.json();
      setResult({
        problem: data.class_name.replace(/___/g, ' - ').replace(/_/g, ' '),
        confidence: parseFloat((data.confidence * 100).toFixed(1)),
        description: data.description || 'Detailed description not available.',
        solutions: data.solutions || ['Consult local agricultural expert'],
        isHealthy: data.class_name.toLowerCase().includes('healthy')
      });
    } catch (error) {
      console.error('Error analyzing image:', error);
      setResult({
        problem: 'Analysis Failed',
        confidence: 0,
        description: 'We could not connect to the diagnostic server. Please ensure the backend is running.',
        solutions: ['Check your internet connection', 'Try again later'],
        isHealthy: false
      });
    } finally {
      setIsAnalyzing(false);
      incrementDiagnosis();
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-foreground">Image-Based Crop Diagnosis</h1>
            <p className="text-muted-foreground mt-1">Upload a photo to identify crop problems</p>
          </div>
          {subscriptionTier === 'free' && (
            <div className="bg-primary/10 border border-primary/20 px-4 py-2 rounded-lg flex items-center gap-2">
              <span className="text-sm font-medium text-primary">
                {5 - diagnosisCount > 0 
                  ? `${5 - diagnosisCount} Free Diagnoses Left` 
                  : `${extraUploads} Single Passes Left`}
              </span>
              {(diagnosisCount >= 5 && extraUploads === 0) && (
                <Lock className="w-4 h-4 text-warning" />
              )}
            </div>
          )}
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
              {result.isHealthy ? (
                <CheckCircle className="w-8 h-8 text-success" />
              ) : (
                <AlertCircle className="w-8 h-8 text-warning" />
              )}
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {result.problem.replace(/___/g, ' - ').replace(/_/g, ' ')}
                </h3>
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

      <SubscriptionModal 
        isOpen={showSubscription} 
        onClose={() => setShowSubscription(false)} 
        title="Diagnosis Limit Reached"
        description="You've used all 5 free AI crop diagnoses. Purchase a single pass or subscribe to continue."
      />
    </MainLayout>
  );
}
