import { useState } from 'react';
import { Search, Book, Leaf, Bug, Droplets, ChevronRight, Lock } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { CROP_TYPES, SOIL_TYPES } from '@/data/cropData';
import { useFarmer } from '@/contexts/FarmerContext';
import { SubscriptionModal } from '@/components/subscription/SubscriptionModal';

export default function KnowledgePage() {
  const { subscriptionTier } = useFarmer();
  const [searchQuery, setSearchQuery] = useState('');
  const [showSubscription, setShowSubscription] = useState(false);

  const isLocked = subscriptionTier === 'free';

  const categories = [
    { icon: Leaf, label: 'Crops', count: CROP_TYPES.length, color: 'text-primary' },
    { icon: Bug, label: 'Pests & Diseases', count: 12, color: 'text-secondary' },
    { icon: Droplets, label: 'Irrigation', count: 8, color: 'text-water' },
    { icon: Book, label: 'Best Practices', count: 15, color: 'text-earth' },
  ];

  const filteredCrops = CROP_TYPES.filter(c => 
    c.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="relative h-full">
        <div className={`space-y-6 animate-fade-in ${isLocked ? 'filter blur-md pointer-events-none select-none opacity-50' : ''}`}>
          <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Knowledge Hub</h1>
          <p className="text-muted-foreground mt-1">Search farming information and best practices</p>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search crops, diseases, fertilizers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-farm pl-12 text-lg"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(cat => (
            <div key={cat.label} className="stat-card cursor-pointer hover:border-primary">
              <cat.icon className={`w-8 h-8 ${cat.color} mb-2`} />
              <p className="font-semibold text-foreground">{cat.label}</p>
              <p className="text-sm text-muted-foreground">{cat.count} articles</p>
            </div>
          ))}
        </div>

        <div className="card-elevated">
          <h3 className="text-lg font-semibold text-foreground mb-4">Crop Information</h3>
          <div className="space-y-2">
            {(searchQuery ? filteredCrops : CROP_TYPES.slice(0, 6)).map(crop => (
              <div key={crop.value} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted cursor-pointer">
                <div>
                  <p className="font-medium text-foreground">{crop.label}</p>
                  <p className="text-sm text-muted-foreground capitalize">
                    {crop.season} season • {crop.waterNeed} water need
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            ))}
          </div>
        </div>

        <div className="alert-info">
          <p className="font-medium text-foreground">Future Scope</p>
          <p className="text-sm text-muted-foreground">
            Multilingual support (Hindi, regional languages) • Mobile app • AI predictions • Offline access
          </p>
        </div>
      </div>
        </div>

      {isLocked && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-background/95 p-8 rounded-2xl shadow-2xl max-w-md border border-border backdrop-blur-sm">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Premium Knowledge Hub</h2>
            <p className="text-muted-foreground mb-6">
              Access expertly curated articles, pest control strategies, and the latest agricultural practices. Upgrade to premium to unlock this feature.
            </p>
            <button 
              onClick={() => setShowSubscription(true)}
              className="btn-primary w-full py-3 text-lg shadow-lg"
            >
              Unlock Premium
            </button>
          </div>
        </div>
      )}

      <SubscriptionModal 
        isOpen={showSubscription} 
        onClose={() => setShowSubscription(false)} 
      />
    </MainLayout>
  );
}
