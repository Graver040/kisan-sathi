import { CreditCard, ShieldCheck } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import qrCodeImg from '@/assets/qrcode.png';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  amount: number;
  planName: string;
}

export function PaymentModal({ isOpen, onClose, onSuccess, amount, planName }: PaymentModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl text-center">Complete Payment</DialogTitle>
          <DialogDescription className="text-center">
            Scan the QR code to pay for {planName}
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center p-6 space-y-6">
          <div className="bg-white p-4 rounded-xl border-2 border-primary/20 shadow-sm">
            <img src={qrCodeImg} alt="UPI QR Code" className="w-48 h-48 object-contain" />
          </div>

          <div className="text-center space-y-1 w-full bg-muted/50 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">Paying to</p>
            <p className="font-semibold text-lg">Benisha Sharma</p>
            <p className="text-sm text-muted-foreground">UPI ID: benishasharma@upi</p>
          </div>

          <div className="flex items-center justify-between w-full pt-4 border-t border-border">
            <span className="text-muted-foreground font-medium">Total Amount</span>
            <span className="text-2xl font-bold text-primary">₹{amount}</span>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-success font-medium bg-success/10 px-4 py-2 rounded-full w-full">
            <ShieldCheck className="w-4 h-4" />
            100% Secure Payment
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <button 
            onClick={onSuccess}
            className="w-full btn-primary flex items-center justify-center gap-2 py-3"
          >
            <CreditCard className="w-5 h-5" />
            Simulate Successful Payment
          </button>
          <button 
            onClick={onClose}
            className="w-full px-4 py-3 border border-border rounded-lg text-foreground font-medium hover:bg-muted transition-colors"
          >
            Cancel Payment
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
