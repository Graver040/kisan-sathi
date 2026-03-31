import { Bug, Shield, AlertTriangle, CheckCircle, Leaf } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { COMMON_PESTS } from '@/data/cropData';
import { useFarmer } from '@/contexts/FarmerContext';

export default function PestAdvisoryPage() {
  const { cropDetails } = useFarmer();

  const relevantPests = cropDetails 
    ? COMMON_PESTS.filter(p => p.affectedCrops.includes(cropDetails.cropType))
    : COMMON_PESTS;

  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Pest & Disease Advisory
          </h1>
          <p className="text-muted-foreground mt-1">
            Common threats and preventive measures for your crops
          </p>
        </div>

        {/* Risk Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="stat-card border-l-4 border-l-destructive">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-destructive" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {relevantPests.filter(p => p.riskLevel === 'high').length}
                </p>
                <p className="text-sm text-muted-foreground">High Risk Threats</p>
              </div>
            </div>
          </div>
          <div className="stat-card border-l-4 border-l-warning">
            <div className="flex items-center gap-3">
              <Bug className="w-8 h-8 text-warning" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {relevantPests.filter(p => p.riskLevel === 'medium').length}
                </p>
                <p className="text-sm text-muted-foreground">Medium Risk</p>
              </div>
            </div>
          </div>
          <div className="stat-card border-l-4 border-l-success">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-success" />
              <div>
                <p className="text-2xl font-bold text-foreground">
                  {relevantPests.filter(p => p.riskLevel !== 'high' && p.riskLevel !== 'medium').length}
                </p>
                <p className="text-sm text-muted-foreground">Low Risk</p>
              </div>
            </div>
          </div>
        </div>

        {/* Seasonal Alert */}
        <div className="alert-warning">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Monsoon Season Alert</p>
              <p className="text-sm text-muted-foreground">
                High humidity increases fungal disease risk. Regular monitoring and preventive sprays recommended.
              </p>
            </div>
          </div>
        </div>

        {/* Pest & Disease Cards */}
        <div className="space-y-6">
          {relevantPests.map(pest => (
            <div key={pest.id} className="card-elevated">
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                {/* Header */}
                <div className="md:w-1/4">
                  <div className="flex items-center gap-3 mb-2">
                    {pest.type === 'pest' ? (
                      <div className="icon-circle bg-secondary/10">
                        <Bug className="w-6 h-6 text-secondary" />
                      </div>
                    ) : (
                      <div className="icon-circle bg-destructive/10">
                        <Leaf className="w-6 h-6 text-destructive" />
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-foreground">{pest.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        pest.riskLevel === 'high' 
                          ? 'bg-destructive/10 text-destructive' 
                        : pest.riskLevel === 'medium'
                        ? 'bg-warning/10 text-warning'
                        : 'bg-success/10 text-success'
                      }`}>
                        {pest.riskLevel.toUpperCase()} RISK
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground capitalize">
                    {pest.type} • Affects: {pest.affectedCrops.join(', ')}
                  </p>
                </div>

                {/* Details */}
                <div className="md:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Symptoms */}
                  <div className="p-4 bg-muted/30 rounded-lg">
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      Symptoms
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {pest.symptoms.map((symptom, i) => (
                        <li key={i}>• {symptom}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Prevention */}
                  <div className="p-4 bg-primary/5 rounded-lg">
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-primary" />
                      Prevention
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {pest.prevention.map((prev, i) => (
                        <li key={i}>• {prev}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Treatment */}
                  <div className="p-4 bg-success/5 rounded-lg">
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-success" />
                      Treatment
                    </h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {pest.treatment.map((treat, i) => (
                        <li key={i}>• {treat}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* General Prevention Tips */}
        <div className="card-elevated gradient-primary text-primary-foreground">
          <h3 className="text-lg font-semibold mb-4">General Prevention Tips</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="font-medium">🌱 Cultural Practices</p>
              <ul className="text-sm opacity-90 space-y-1">
                <li>• Rotate crops every season</li>
                <li>• Remove crop residues after harvest</li>
                <li>• Maintain proper plant spacing</li>
                <li>• Use certified disease-free seeds</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-medium">🛡️ Biological Control</p>
              <ul className="text-sm opacity-90 space-y-1">
                <li>• Encourage natural predators (birds, ladybugs)</li>
                <li>• Use neem-based organic sprays</li>
                <li>• Apply Trichoderma for soil health</li>
                <li>• Install pheromone traps for monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
