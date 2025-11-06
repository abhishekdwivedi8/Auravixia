import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Wallet, CreditCard, QrCode, CheckCircle, AlertCircle, IndianRupee, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { walletService } from "@/lib/walletService";
import { supabase } from "@/integrations/supabase/client";
import AddMoneyDialog from "./AddMoneyDialog";

interface TherapyPaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  therapyType: string;
  onPaymentSuccess: () => void;
}

const TherapyPaymentDialog = ({ 
  open, 
  onOpenChange, 
  amount, 
  therapyType, 
  onPaymentSuccess 
}: TherapyPaymentDialogProps) => {
  const [balance, setBalance] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"wallet" | "card" | "qr">("wallet");
  const { toast } = useToast();

  // Card payment state
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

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
        
        // Auto-select wallet if sufficient balance, otherwise show all options
        if (currentBalance >= amount) {
          setSelectedPaymentMethod("wallet");
        }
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
        description: "Please add money to your wallet or use another payment method",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated");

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

  const handleCardPayment = async () => {
    if (!cardNumber || !cardName || !expiryDate || !cvv) {
      toast({
        title: "Incomplete Details",
        description: "Please fill in all card details",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    // Simulate card payment processing
    setTimeout(() => {
      setIsSuccess(true);
      toast({
        title: "Payment Successful",
        description: `₹${amount} paid via card for ${therapyType}`,
      });

      setTimeout(() => {
        onPaymentSuccess();
        onOpenChange(false);
        setIsSuccess(false);
      }, 2000);
      
      setIsProcessing(false);
    }, 2000);
  };

  const handleQRPayment = async () => {
    setIsProcessing(true);

    // Simulate QR payment processing
    setTimeout(() => {
      setIsSuccess(true);
      toast({
        title: "Payment Successful",
        description: `₹${amount} paid via UPI for ${therapyType}`,
      });

      setTimeout(() => {
        onPaymentSuccess();
        onOpenChange(false);
        setIsSuccess(false);
      }, 2000);
      
      setIsProcessing(false);
    }, 2000);
  };

  const handleAddMoneySuccess = (newBalance: number) => {
    setBalance(newBalance);
    setShowAddMoney(false);
    setSelectedPaymentMethod("wallet");
    toast({
      title: "Money Added",
      description: "You can now proceed with wallet payment",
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
        <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Payment for {therapyType}</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Payment Summary */}
            <Card>
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount to Pay:</span>
                  <div className="flex items-center gap-1 text-lg font-semibold text-primary">
                    <IndianRupee className="h-4 w-4" />
                    <span>{amount}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            {hasSufficientBalance ? (
              // Show only wallet option if sufficient balance
              <div className="space-y-4">
                <Card className="bg-gradient-to-br from-primary to-primary/80 text-white">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/80 text-sm mb-1">Wallet Balance</p>
                        <div className="flex items-center gap-1 text-2xl font-bold">
                          <IndianRupee className="h-5 w-5" />
                          <span>{balance.toFixed(2)}</span>
                        </div>
                      </div>
                      <Wallet className="h-10 w-10 text-white/80" />
                    </div>
                  </CardContent>
                </Card>

                <Button 
                  onClick={handlePayFromWallet} 
                  className="w-full"
                  size="lg"
                  disabled={isProcessing}
                >
                  <Wallet className="h-4 w-4 mr-2" />
                  {isProcessing ? "Processing..." : `Pay ₹${amount} from Wallet`}
                </Button>
              </div>
            ) : (
              // Show all payment options if insufficient balance
              <Tabs value={selectedPaymentMethod} onValueChange={(v) => setSelectedPaymentMethod(v as any)} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="wallet">
                    <Wallet className="h-4 w-4 mr-2" />
                    Wallet
                  </TabsTrigger>
                  <TabsTrigger value="card">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Card
                  </TabsTrigger>
                  <TabsTrigger value="qr">
                    <QrCode className="h-4 w-4 mr-2" />
                    UPI/QR
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="wallet" className="space-y-4">
                  <Card className="bg-gradient-to-br from-primary to-primary/80 text-white">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white/80 text-sm mb-1">Wallet Balance</p>
                          <div className="flex items-center gap-1 text-2xl font-bold">
                            <IndianRupee className="h-5 w-5" />
                            <span>{balance.toFixed(2)}</span>
                          </div>
                        </div>
                        <Wallet className="h-10 w-10 text-white/80" />
                      </div>
                    </CardContent>
                  </Card>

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

                  <Button 
                    onClick={() => setShowAddMoney(true)} 
                    className="w-full"
                    size="lg"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Money to Wallet
                  </Button>
                </TabsContent>

                <TabsContent value="card" className="space-y-4">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        maxLength={19}
                      />
                    </div>
                    <div>
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(e.target.value)}
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          type="password"
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value)}
                          maxLength={3}
                        />
                      </div>
                    </div>
                  </div>

                  <Button 
                    onClick={handleCardPayment} 
                    className="w-full"
                    size="lg"
                    disabled={isProcessing}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    {isProcessing ? "Processing..." : `Pay ₹${amount} with Card`}
                  </Button>
                </TabsContent>

                <TabsContent value="qr" className="space-y-4">
                  <div className="flex flex-col items-center justify-center py-6">
                    <div className="bg-white p-4 rounded-lg border-2 border-primary mb-4">
                      <QrCode className="h-48 w-48 text-primary" />
                    </div>
                    <p className="text-center text-sm text-muted-foreground mb-2">
                      Scan this QR code with any UPI app
                    </p>
                    <p className="text-center font-medium">
                      Amount: ₹{amount}
                    </p>
                  </div>

                  <Button 
                    onClick={handleQRPayment} 
                    className="w-full"
                    size="lg"
                    disabled={isProcessing}
                  >
                    {isProcessing ? "Waiting for payment..." : "I have completed the payment"}
                  </Button>
                </TabsContent>
              </Tabs>
            )}

            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
              className="w-full"
            >
              Cancel
            </Button>

            <p className="text-xs text-muted-foreground text-center">
              🔒 Secure payment powered by Auravixia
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

export default TherapyPaymentDialog;
