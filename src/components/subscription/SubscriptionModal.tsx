import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { useFarmer } from '@/contexts/FarmerContext';
import { PaymentModal } from './PaymentModal';
import { Check, Sparkles, UploadCloud, BookOpen, Calculator } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export function SubscriptionModal({ isOpen, onClose, title, description }: SubscriptionModalProps) {
  const { setSubscriptionTier, addExtraUploads } = useFarmer();
  const { toast } = useToast();
  
  const [showPayment, setShowPayment] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{name: string, amount: number, type: 'per_upload' | 'monthly' | 'annual'} | null>(null);

  const handleSelectPlan = (name: string, amount: number, type: 'per_upload' | 'monthly' | 'annual') => {
    setSelectedPlan({ name, amount, type });
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    if (!selectedPlan) return;

    if (selectedPlan.type === 'per_upload') {
      addExtraUploads(1);
      toast({
        title: "Payment Successful",
        description: "You have purchased 1 extra diagnosis upload.",
      });
    } else {
      setSubscriptionTier(selectedPlan.type);
      toast({
        title: "Premium Activated!",
        description: `Your ${selectedPlan.type} subscription is now active. All features unlocked.`,
      });
    }

    setShowPayment(false);
    onClose();
  };

  return (
    <>
      <Dialog open={isOpen && !showPayment} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="sm:max-w-4xl p-0 overflow-hidden bg-background">
          <div className="gradient-hero p-8 text-primary-foreground text-center relative overflow-hidden">
            <Sparkles className="absolute top-4 right-4 w-6 h-6 opacity-50 animate-pulse" />
            <Sparkles className="absolute bottom-4 left-4 w-4 h-4 opacity-50 animate-pulse delay-1000" />
            <DialogHeader>
              <DialogTitle className="text-3xl font-bold mb-2">
                {title || 'Unlock Kisan Saathi Premium'}
              </DialogTitle>
              <DialogDescription className="text-primary-foreground/90 text-lg max-w-xl mx-auto">
                {description || 'Get unlimited AI diagnosis and access to all expert farming tools.'}
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Single Upload Plan */}
              <div className="card-elevated border-border hover:border-primary transition-all flex flex-col">
                <h3 className="text-xl font-bold text-foreground mb-1">Single Pass</h3>
                <p className="text-sm text-muted-foreground mb-4">Pay as you go</p>
                <div className="text-3xl font-bold text-primary mb-6">₹20<span className="text-sm text-muted-foreground font-normal">/upload</span></div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>1 AI Disease Diagnosis</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm text-muted-foreground">
                    <UploadCloud className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Instant Result</span>
                  </li>
                </ul>
                <button 
                  onClick={() => handleSelectPlan('Single Diagnosis Pass', 20, 'per_upload')}
                  className="w-full py-2.5 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
                >
                  Pay ₹20
                </button>
              </div>

              {/* Monthly Plan */}
              <div className="card-elevated border-2 border-primary relative transform md:-translate-y-4 shadow-xl flex flex-col">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">Monthly</h3>
                <p className="text-sm text-muted-foreground mb-4">Full access for 30 days</p>
                <div className="text-3xl font-bold text-primary mb-6">₹500<span className="text-sm text-muted-foreground font-normal">/mo</span></div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium">Unlimited AI Diagnosis</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium">Unlock Knowledge Hub</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="font-medium">Unlock Expense Tracker</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Priority Support</span>
                  </li>
                </ul>
                <button 
                  onClick={() => handleSelectPlan('Monthly Premium', 500, 'monthly')}
                  className="w-full btn-primary py-2.5 shadow-md hover:shadow-lg transition-shadow"
                >
                  Subscribe Monthly
                </button>
              </div>

              {/* Annual Plan */}
              <div className="card-elevated border-border hover:border-primary transition-all flex flex-col">
                <div className="absolute top-4 right-4 bg-success/10 text-success text-xs font-bold px-2 py-1 rounded-md">
                  Save 66%
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">Annual</h3>
                <p className="text-sm text-muted-foreground mb-4">Best value for full year</p>
                <div className="text-3xl font-bold text-primary mb-6">₹2000<span className="text-sm text-muted-foreground font-normal">/yr</span></div>
                <ul className="space-y-3 mb-8 flex-1">
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Everything in Monthly</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Cost covers full crop cycles</span>
                  </li>
                  <li className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Expert Agronomist Consultation (1/yr)</span>
                  </li>
                </ul>
                <button 
                  onClick={() => handleSelectPlan('Annual Premium', 2000, 'annual')}
                  className="w-full py-2.5 rounded-lg border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors"
                >
                  Subscribe Annually
                </button>
              </div>
            </div>
            
            <p className="text-center text-sm text-muted-foreground mt-6">
              Secure payments via UPI. Cancel anytime.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {selectedPlan && (
        <PaymentModal
          isOpen={showPayment}
          onClose={() => setShowPayment(false)}
          onSuccess={handlePaymentSuccess}
          amount={selectedPlan.amount}
          planName={selectedPlan.name}
        />
      )}
    </>
  );
}
