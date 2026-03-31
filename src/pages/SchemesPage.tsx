import { Building2, ExternalLink, CheckCircle, Calendar, IndianRupee } from 'lucide-react';
import MainLayout from '@/components/layout/MainLayout';
import { GOVERNMENT_SCHEMES } from '@/data/cropData';

export default function SchemesPage() {
  return (
    <MainLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Header */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">
            Government Schemes & Subsidies
          </h1>
          <p className="text-muted-foreground mt-1">
            Agricultural support programs for Indian farmers
          </p>
        </div>

        {/* Info Banner */}
        <div className="card-farm gradient-secondary text-secondary-foreground">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-2">Get Benefits You Deserve</h3>
              <p className="opacity-90">
                Apply for government schemes and subsidies to support your farming activities.
                Most schemes offer direct bank transfers.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <IndianRupee className="w-12 h-12 opacity-80" />
              <div>
                <p className="text-3xl font-bold">₹6,000</p>
                <p className="text-sm opacity-80">PM-KISAN yearly</p>
              </div>
            </div>
          </div>
        </div>

        {/* Schemes Grid */}
        <div className="space-y-4">
          {GOVERNMENT_SCHEMES.map(scheme => (
            <div key={scheme.id} className="card-elevated">
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Scheme Info */}
                <div className="lg:flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="icon-circle bg-primary/10 shrink-0">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-foreground">{scheme.name}</h3>
                      <p className="text-muted-foreground mt-1">{scheme.description}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {/* Eligibility */}
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-medium text-foreground mb-2">Eligibility</h4>
                      <ul className="space-y-1">
                        {scheme.eligibility.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benefits */}
                    <div className="p-4 bg-primary/5 rounded-lg">
                      <h4 className="font-medium text-foreground mb-2">Benefits</h4>
                      <ul className="space-y-1">
                        {scheme.benefits.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <IndianRupee className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Apply Button */}
                <div className="lg:w-48 flex flex-col gap-3">
                  {scheme.applyLink && (
                    <a
                      href={scheme.applyLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center justify-center gap-2"
                    >
                      Apply Now
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="card-elevated">
          <h3 className="text-lg font-semibold text-foreground mb-4">Helpful Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a 
              href="https://www.india.gov.in/topics/agriculture" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
            >
              <h4 className="font-medium text-foreground mb-1">India.gov.in</h4>
              <p className="text-sm text-muted-foreground">Official agriculture portal</p>
            </a>
            <a 
              href="https://agricoop.nic.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
            >
              <h4 className="font-medium text-foreground mb-1">Agriculture Ministry</h4>
              <p className="text-sm text-muted-foreground">Latest policies and news</p>
            </a>
            <a 
              href="https://kcc.icar.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 border border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all"
            >
              <h4 className="font-medium text-foreground mb-1">Kisan Call Centre</h4>
              <p className="text-sm text-muted-foreground">Toll-free: 1800-180-1551</p>
            </a>
          </div>
        </div>

        {/* Future Scope Banner */}
        <div className="alert-info">
          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-water shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Coming Soon</p>
              <p className="text-sm text-muted-foreground">
                State-specific schemes based on your location • Direct application through app • 
                Application status tracking • SMS notifications for new schemes
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
