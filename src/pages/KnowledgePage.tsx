import { useState } from 'react';
import { Search, Book, Leaf, Bug, Droplets, ChevronRight } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { CROP_TYPES, SOIL_TYPES } from '@/data/cropData';

export default function KnowledgePage() {
  const [searchQuery, setSearchQuery] = useState('');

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
      <div className="space-y-6 animate-fade-in">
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
    </MainLayout>
  );
}
