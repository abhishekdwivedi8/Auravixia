import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { QrCode, CreditCard, Smartphone, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import upiQrCode from "@/assets/upi-qr-code.jpg";

interface PaymentDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  amount: number;
  therapyType: string;
  onPaymentSuccess: () => void;
}

const PaymentDialog = ({ open, onOpenChange, amount, therapyType, onPaymentSuccess }: PaymentDialogProps) => {
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card">("upi");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      toast({
        title: "Payment Successful",
        description: `₹${amount} paid successfully for ${therapyType}`,
      });

      setTimeout(() => {
        onPaymentSuccess();
        onOpenChange(false);
        setIsSuccess(false);
      }, 2000);
    }, 3000);
  };

  const handleUpiPayment = () => {
    const upiUrl = `upi://pay?pa=9142506335@kotak&pn=ALH%20System&am=${amount}&cu=INR&tn=${encodeURIComponent(therapyType + ' Therapy')}`;
    window.open(upiUrl, '_blank');
    handlePayment();
  };

  if (isSuccess) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-md">
          <div className="flex flex-col items-center justify-center py-8">
            <CheckCircle className="h-16 w-16 text-success mb-4" />
            <h3 className="text-lg font-semibold mb-2">Payment Successful!</h3>
            <p className="text-muted-foreground text-center">
              Your therapy session has been confirmed. You can now proceed with your treatment.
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
          <DialogTitle>Complete Payment</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Payment Summary */}
          <Card className="border-primary/20">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Payment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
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
                <span>Total Amount:</span>
                <span className="text-primary">₹{amount}</span>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <div className="space-y-4">
            <h3 className="font-medium">Choose Payment Method</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant={paymentMethod === "upi" ? "default" : "outline"}
                className="h-16 flex-col"
                onClick={() => setPaymentMethod("upi")}
              >
                <Smartphone className="h-6 w-6 mb-1" />
                <span>UPI</span>
              </Button>
              <Button
                variant={paymentMethod === "card" ? "default" : "outline"}
                className="h-16 flex-col"
                onClick={() => setPaymentMethod("card")}
              >
                <CreditCard className="h-6 w-6 mb-1" />
                <span>Card</span>
              </Button>
            </div>
          </div>

          {/* UPI Payment */}
          {paymentMethod === "upi" && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Pay with UPI
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <img 
                    src={upiQrCode} 
                    alt="UPI QR Code" 
                    className="w-48 h-48 mx-auto border rounded-lg"
                  />
                  <p className="text-sm text-muted-foreground mt-2">
                    Scan this QR code with any UPI app
                  </p>
                </div>
                
                <div className="text-center">
                  <p className="text-sm font-medium mb-2">Or pay directly to:</p>
                  <p className="text-lg font-mono bg-muted p-2 rounded">
                    9142506335@kotak
                  </p>
                </div>

                <Button 
                  onClick={handleUpiPayment} 
                  className="w-full"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Pay with UPI"}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Card Payment */}
          {paymentMethod === "card" && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Card Payment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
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
                    <Label htmlFor="expiry">Expiry Date</Label>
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
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="Enter name as on card"
                  />
                </div>

                <Button 
                  onClick={handlePayment} 
                  className="w-full"
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : `Pay ₹${amount}`}
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentDialog;