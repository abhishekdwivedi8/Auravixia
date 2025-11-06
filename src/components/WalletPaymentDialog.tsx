import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Wallet, Plus, CheckCircle, AlertCircle, IndianRupee } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { walletService } from "@/lib/walletService";
import { supabase } from "@/integrations/supabase/client";
import AddMoneyDialog from "./AddMoneyDialog";

interface WalletPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  therapyType: string;
  onPaymentSuccess: () => void;
}

const WalletPaymentDialog = ({ 
  open, 
  onOpenChange, 
  amount, 
  therapyType, 
  onPaymentSuccess 
}: WalletPaymentDialogProps) => {
  const [balance, setBalance] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (open) {
      loadBalance();
    }
  }, [open]);

  const loadBalance = async () => {
    setLoading(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const currentBalance = await walletService.getBalance(user.id);
        setBalance(currentBalance);
      }
    } catch (error) {
      console.error('Error loading balance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePayFromWallet = async () => {
    if (balance < amount) {
      toast({
        title: "Insufficient Balance",
        description: "Please add money to your wallet",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated");

      // Deduct from wallet
      const result = await walletService.deductForTherapy(
        user.id,
        amount,
        therapyType
      );

      if (result.success) {
        setIsSuccess(true);
        toast({
          title: "Payment Successful",
          description: `₹${amount} deducted from wallet for ${therapyType}`,
        });

        setTimeout(() => {
          onPaymentSuccess();
          onOpenChange(false);
          setIsSuccess(false);
        }, 2000);
      } else {
        throw new Error(result.error || "Payment failed");
      }
    } catch (error) {
      console.error('Error processing payment:', error);
      toast({
        title: "Payment Failed",
        description: "Failed to process payment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAddMoneySuccess = (newBalance: number) => {
    setBalance(newBalance);
    setShowAddMoney(false);
    toast({
      title: "Money Added",
      description: "You can now proceed with payment",
    });
  };

  const hasSufficientBalance = balance >= amount;

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-success mb-4" />
            <h3 className="text-lg font-semibold mb-2">Payment Successful!</h3>
            <p className="text-muted-foreground text-center">
              Your therapy session has been confirmed
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Pay with Wallet</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Wallet Balance Card */}
            <Card className="bg-gradient-to-br from-primary to-primary/80 text-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm mb-1">Wallet Balance</p>
                    <div className="flex items-center gap-1 text-2xl font-bold">
                      <IndianRupee className="h-5 w-5" />
                      <span>{loading ? "..." : balance.toFixed(2)}</span>
                    </div>
                  </div>
                  <Wallet className="h-10 w-10 text-white/80" />
                </div>
              </CardContent>
            </Card>

            {/* Payment Summary */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Therapy Type:</span>
                  <span className="font-medium">{therapyType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Session Duration:</span>
                  <span className="font-medium">60 minutes</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Amount to Pay:</span>
                  <div className="flex items-center gap-1 text-primary">
                    <IndianRupee className="h-4 w-4" />
                    <span>{amount}</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Balance After Payment:</span>
                  <div className="flex items-center gap-1 font-medium">
                    <IndianRupee className="h-3 w-3" />
                    <span>{(balance - amount).toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Insufficient Balance Warning */}
            {!hasSufficientBalance && (
              <Card className="border-destructive/50 bg-destructive/5">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-sm text-destructive mb-1">
                        Insufficient Balance
                      </p>
                      <p className="text-sm text-muted-foreground">
                        You need ₹{(amount - balance).toFixed(2)} more to complete this payment
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-3">
              {hasSufficientBalance ? (
                <Button 
                  onClick={handlePayFromWallet} 
                  className="w-full"
                  size="lg"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : `Pay ₹${amount} from Wallet`}
                </Button>
              ) : (
                <Button 
                  onClick={() => setShowAddMoney(true)} 
                  className="w-full"
                  size="lg"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Money to Wallet
                </Button>
              )}
              
              <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)}
                className="w-full"
              >
                Cancel
              </Button>
            </div>

            {/* Security Note */}
            <p className="text-xs text-muted-foreground text-center">
              🔒 Secure payment powered by Auravixia Wallet
            </p>
          </div>
        </DialogContent>
      </Dialog>

      <AddMoneyDialog
        open={showAddMoney}
        onOpenChange={setShowAddMoney}
        currentBalance={balance}
        onSuccess={handleAddMoneySuccess}
      />
    </>
  );
};

export default WalletPaymentDialog;
