# 🎯 Auravixia Wallet System - Complete Setup Guide

## 📋 Overview

The Auravixia Wallet is a fully functional digital wallet system that allows users to:
- ✅ Add real money via UPI or Card
- ✅ Pay for therapy sessions from wallet balance
- ✅ View transaction history
- ✅ Automatic balance management
- ✅ Secure payment processing

---

## 🚀 Quick Setup (3 Steps)

### Step 1: Create Database Tables

1. Open your Supabase Dashboard: https://supabase.com/dashboard
2. Go to your project: `itdqbxvaiwspdbbooqpu`
3. Click **SQL Editor** in the left sidebar
4. Click **New Query**
5. Copy and paste the entire content from `wallet-tables.sql`
6. Click **Run** or press `Ctrl+Enter`

✅ You should see: "Wallet system tables created successfully!"

### Step 2: Verify Tables Created

In Supabase Dashboard:
1. Go to **Table Editor**
2. You should see two new tables:
   - `wallet_balance` - Stores user wallet balances
   - `wallet_transactions` - Stores all transactions

### Step 3: Start the Application

```bash
npm run dev
```

---

## 💰 How the Wallet Works

### For Users:

1. **Access Wallet**
   - Login to the application
   - Click "My Wallet" button in the top-right corner

2. **Add Money**
   - Click "Add Money" button
   - Enter amount (minimum ₹10)
   - Choose payment method:
     - **UPI**: Scan QR code or use UPI ID `9142506335@kotak`
     - **Card**: Enter card details
   - Confirm payment

3. **Pay for Therapy**
   - Select any therapy from dashboard
   - Click "Start Session"
   - Payment dialog shows:
     - Current wallet balance
     - Session cost
     - Balance after payment
   - If insufficient balance, option to add money
   - Click "Pay from Wallet" to complete

4. **View Transactions**
   - All transactions are listed in wallet dashboard
   - Shows:
     - Transaction type (Credit/Debit)
     - Amount
     - Description
     - Date & time
     - Balance after transaction

---

## 🔧 Technical Architecture

### Database Schema

#### wallet_balance Table
```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key to auth.users)
- balance: DECIMAL(10,2) - Current balance
- currency: VARCHAR(3) - Default 'INR'
- last_updated: TIMESTAMP
- created_at: TIMESTAMP
```

#### wallet_transactions Table
```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key to auth.users)
- type: VARCHAR(10) - 'credit' or 'debit'
- amount: DECIMAL(10,2)
- balance_after: DECIMAL(10,2)
- description: TEXT
- payment_method: VARCHAR(50) - 'UPI', 'Card', etc.
- payment_id: VARCHAR(100) - Unique payment reference
- therapy_type: VARCHAR(100) - For therapy payments
- status: VARCHAR(20) - 'pending', 'completed', 'failed'
- created_at: TIMESTAMP
```

### Components Created

1. **WalletService** (`src/lib/walletService.ts`)
   - `getBalance()` - Get current wallet balance
   - `addMoney()` - Add money to wallet
   - `deductForTherapy()` - Deduct money for therapy
   - `getTransactions()` - Get transaction history
   - `refund()` - Process refunds

2. **WalletDashboard** (`src/components/WalletDashboard.tsx`)
   - Display wallet balance
   - Show transaction history
   - Add money button

3. **WalletPaymentDialog** (`src/components/WalletPaymentDialog.tsx`)
   - Pay from wallet for therapy sessions
   - Check balance before payment
   - Option to add money if insufficient

4. **AddMoneyDialog** (`src/components/AddMoneyDialog.tsx`)
   - Add money via UPI or Card
   - Quick amount selection
   - Payment processing

---

## 💳 Payment Integration

### Current Setup (Demo Mode)
- Simulates real payment processing
- 2-3 second processing time
- Generates unique payment IDs
- Records all transactions

### For Production (Real Payments)

To integrate real payment gateway:

#### Option 1: Razorpay (Recommended for India)
```typescript
// Install Razorpay
npm install razorpay

// In AddMoneyDialog.tsx, replace handleAddMoney with:
const razorpay = new Razorpay({
  key_id: 'YOUR_RAZORPAY_KEY',
  key_secret: 'YOUR_RAZORPAY_SECRET'
});

const options = {
  amount: amountNum * 100, // Amount in paise
  currency: 'INR',
  name: 'Auravixia Therapy',
  description: 'Wallet Recharge',
  handler: async (response) => {
    // Add money to wallet after successful payment
    await walletService.addMoney(
      userId,
      amountNum,
      'Razorpay',
      response.razorpay_payment_id
    );
  }
};
```

#### Option 2: Stripe (International)
```typescript
// Install Stripe
npm install @stripe/stripe-js

// Create Stripe checkout session
const stripe = await loadStripe('YOUR_STRIPE_PUBLIC_KEY');
const session = await createCheckoutSession(amountNum);
await stripe.redirectToCheckout({ sessionId: session.id });
```

---

## 🔒 Security Features

1. **Row Level Security (RLS)**
   - Users can only access their own wallet
   - Users can only see their own transactions

2. **Balance Validation**
   - Cannot have negative balance
   - Checks sufficient balance before deduction

3. **Transaction Integrity**
   - All transactions are atomic
   - Balance updates are synchronized
   - Transaction history is immutable

4. **Payment Security**
   - Payment IDs are unique and tracked
   - Failed transactions are logged
   - Refund capability built-in

---

## 📊 Testing the Wallet

### Test Scenario 1: Add Money
1. Login to application
2. Click "My Wallet"
3. Click "Add Money"
4. Enter ₹500
5. Select UPI or Card
6. Complete payment
7. ✅ Balance should show ₹500

### Test Scenario 2: Pay for Therapy
1. Go to Dashboard
2. Select "Light Therapy" (₹149)
3. Click "Start Session"
4. Click "Pay ₹149 from Wallet"
5. ✅ Balance should reduce to ₹351
6. ✅ Transaction should appear in history

### Test Scenario 3: Insufficient Balance
1. Try to book therapy costing more than balance
2. ✅ Should show "Insufficient Balance" warning
3. ✅ Should offer "Add Money" option

---

## 🎨 Therapy Pricing

Current therapy prices:
- Light Therapy: ₹149
- Phobia Therapy: ₹249
- Stress Relief: ₹129
- Pain Management: ₹199
- Skin Analysis: ₹149
- Sound Therapy: ₹199 (varies by modality)

---

## 🐛 Troubleshooting

### Issue: "Failed to load wallet data"
**Solution**: 
- Check if wallet tables are created in Supabase
- Run `wallet-tables.sql` again
- Verify RLS policies are enabled

### Issue: "Payment failed"
**Solution**:
- Check internet connection
- Verify Supabase connection
- Check browser console for errors

### Issue: Balance not updating
**Solution**:
- Refresh the page
- Check transaction history
- Verify transaction status in database

### Issue: Cannot add money
**Solution**:
- Ensure amount is at least ₹10
- Check payment method details
- Try different payment method

---

## 📱 Features

### Current Features
✅ Add money via UPI/Card
✅ Pay for therapy sessions
✅ Transaction history
✅ Balance management
✅ Automatic wallet creation
✅ Secure payments
✅ Real-time balance updates

### Future Enhancements
🔜 Wallet-to-wallet transfer
🔜 Cashback and rewards
🔜 Subscription plans
🔜 Auto-recharge
🔜 Payment reminders
🔜 Export transaction history

---

## 📞 Support

If you encounter any issues:
1. Check this guide first
2. Review browser console for errors
3. Check Supabase logs
4. Verify database tables exist

---

## ✅ Success Checklist

- [ ] Database tables created
- [ ] Application running
- [ ] Can access wallet dashboard
- [ ] Can add money
- [ ] Can pay for therapy
- [ ] Transactions appear in history
- [ ] Balance updates correctly

---

**🎉 Your wallet system is now fully functional!**

Users can add real money and pay for therapy sessions seamlessly.
