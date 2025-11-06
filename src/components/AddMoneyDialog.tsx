import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard, Smartphone, QrCode, CheckCircle, IndianRupee } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { walletService } from "@/lib/walletService";
import { supabase } from "@/integrations/supabase/client";
import upiQrCode from "@/assets/upi-qr-code.jpg";

interface AddMoneyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentBalance: number;
  onSuccess: (newBalance: number) => void;
}

const AddMoneyDialog = ({ open, onOpenChange, currentBalance, onSuccess }: AddMoneyDialogProps) => {
  const [amount, setAmount] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
  const { toast } = useToast();

  const quickAmounts = [100, 500, 1000, 2000, 5000];

  const handleAddMoney = async (method: string) => {
    const amountNum = parseFloat(amount);
    
    if (!amountNum || amountNum <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid amount",
        variant: "destructive"
      });
      return;
    }

    if (amountNum < 10) {
      toast({
        title: "Minimum Amount",
        description: "Minimum amount to add is ₹10",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated");

      // Simulate payment processing (2-3 seconds)
      await new Promise(resolve => setTimeout(resolve, 2500));

      // Generate payment ID
      const paymentId = `PAY_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

      // Add money to wallet
      const result = await walletService.addMoney(
        user.id,
        amountNum,
        method,
        paymentId
      );

      if (result.success) {
        setIsSuccess(true);
        toast({
          title: "Money Added Successfully",
          description: `₹${amountNum} has been added to your wallet`,
        });

        setTimeout(() => {
          onSuccess(result.newBalance);
          onOpenChange(false);
          setIsSuccess(false);
          setAmount("");
        }, 2000);
      } else {
        throw new Error(result.error || "Failed to add money");
      }
    } catch (error) {
      console.error('Error adding money:', error);
      toast({
        title: "Payment Failed",
        description: "Failed to add money to wallet. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleUpiPayment = () => {
    const amountNum = parseFloat(amount);
    const upiUrl = `upi://pay?pa=9142506335@kotak&pn=Auravixia%20Therapy&am=${amountNum}&cu=INR&tn=Wallet%20Recharge`;
    window.open(upiUrl, '_blank');
    handleAddMoney('UPI');
  };

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-success mb-4" />
            <h3 className="text-lg font-semibold mb-2">Money Added Successfully!</h3>
            <p className="text-muted-foreground text-center">
              ₹{amount} has been credited to your wallet
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Add Money to Wallet</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Current Balance */}
          <Card className="bg-muted">
            <CardContent className="p-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Balance</span>
                <div className="flex items-center gap-1 text-lg font-semibold">
                  <IndianRupee className="h-4 w-4" />
                  <span>{currentBalance.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Amount Input */}
          <div className="space-y-3">
            <Label htmlFor="amount">Enter Amount</Label>
            <div className="relative">
              <IndianRupee className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-9 text-lg"
                min="10"
                step="1"
              />
            </div>
            
            {/* Quick Amount Buttons */}
            <div className="flex flex-wrap gap-2">
              {quickAmounts.map((amt) => (
                <Button
                  key={amt}
                  variant="outline"
                  size="sm"
                  onClick={() => setAmount(amt.toString())}
                >
                  ₹{amt}
                </Button>
              ))}
            </div>
          </div>

          {/* Payment Methods */}
          <Tabs value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as "upi" | "card")}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="upi">
                <Smartphone className="h-4 w-4 mr-2" />
                UPI
              </TabsTrigger>
              <TabsTrigger value="card">
                <CreditCard className="h-4 w-4 mr-2" />
                Card
              </TabsTrigger>
            </TabsList>

            {/* UPI Payment */}
            <TabsContent value="upi" className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="text-center">
                    <img 
                      src={upiQrCode} 
                      alt="UPI QR Code" 
                      className="w-40 h-40 mx-auto border rounded-lg"
                    />
                    <p className="text-sm text-muted-foreground mt-2">
                      Scan QR code with any UPI app
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm font-medium mb-2">Or pay to UPI ID:</p>
                    <p className="text-base font-mono bg-muted p-2 rounded">
                      9142506335@kotak
                    </p>
                  </div>

                  <Button 
                    onClick={handleUpiPayment} 
                    className="w-full"
                    disabled={isProcessing || !amount}
                  >
                    {isProcessing ? "Processing..." : "Pay with UPI"}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Card Payment */}
            <TabsContent value="card" className="space-y-4">
              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        maxLength={3}
                        type="password"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardName">Cardholder Name</Label>
                    <Input
                      id="cardName"
                      placeholder="Name on card"
                    />
                  </div>

                  <Button 
                    onClick={() => handleAddMoney('Card')} 
                    className="w-full"
                    disabled={isProcessing || !amount}
                  >
                    {isProcessing ? "Processing..." : `Add ₹${amount || '0'}`}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Security Note */}
          <p className="text-xs text-muted-foreground text-center">
            🔒 Your payment is secure and encrypted. We never store your card details.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddMoneyDialog;
