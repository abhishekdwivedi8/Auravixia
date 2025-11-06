-- Wallet System Database Tables
-- Run this SQL in your Supabase SQL Editor to create wallet functionality

-- 1. Wallet Balance Table
CREATE TABLE IF NOT EXISTS wallet_balance (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  balance DECIMAL(10, 2) DEFAULT 0.00 NOT NULL CHECK (balance >= 0),
  currency VARCHAR(3) DEFAULT 'INR' NOT NULL,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id)
);

-- 2. Wallet Transactions Table
CREATE TABLE IF NOT EXISTS wallet_transactions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type VARCHAR(10) NOT NULL CHECK (type IN ('credit', 'debit')),
  amount DECIMAL(10, 2) NOT NULL CHECK (amount > 0),
  balance_after DECIMAL(10, 2) NOT NULL,
  description TEXT NOT NULL,
  payment_method VARCHAR(50),
  payment_id VARCHAR(100),
  therapy_type VARCHAR(100),
  status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('pending', 'completed', 'failed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_wallet_balance_user_id ON wallet_balance(user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_user_id ON wallet_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_created_at ON wallet_transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_transactions_type ON wallet_transactions(type);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE wallet_balance ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallet_transactions ENABLE ROW LEVEL SECURITY;

-- 5. Create RLS Policies for wallet_balance
-- Users can only view their own wallet balance
CREATE POLICY "Users can view own wallet balance"
  ON wallet_balance FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own wallet (auto-created)
CREATE POLICY "Users can create own wallet"
  ON wallet_balance FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can update their own wallet balance
CREATE POLICY "Users can update own wallet"
  ON wallet_balance FOR UPDATE
  USING (auth.uid() = user_id);

-- 6. Create RLS Policies for wallet_transactions
-- Users can only view their own transactions
CREATE POLICY "Users can view own transactions"
  ON wallet_transactions FOR SELECT
  USING (auth.uid() = user_id);

-- Users can insert their own transactions
CREATE POLICY "Users can create own transactions"
  ON wallet_transactions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 7. Create function to automatically create wallet for new users
CREATE OR REPLACE FUNCTION create_wallet_for_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO wallet_balance (user_id, balance, currency)
  VALUES (NEW.id, 0.00, 'INR')
  ON CONFLICT (user_id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 8. Create trigger to auto-create wallet on user signup
DROP TRIGGER IF EXISTS on_auth_user_created_create_wallet ON auth.users;
CREATE TRIGGER on_auth_user_created_create_wallet
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION create_wallet_for_new_user();

-- 9. Grant necessary permissions
GRANT USAGE ON SCHEMA public TO authenticated;
GRANT ALL ON wallet_balance TO authenticated;
GRANT ALL ON wallet_transactions TO authenticated;

-- 10. Create view for transaction summary
CREATE OR REPLACE VIEW wallet_transaction_summary AS
SELECT 
  user_id,
  COUNT(*) as total_transactions,
  SUM(CASE WHEN type = 'credit' THEN amount ELSE 0 END) as total_credited,
  SUM(CASE WHEN type = 'debit' THEN amount ELSE 0 END) as total_debited,
  MAX(created_at) as last_transaction_date
FROM wallet_transactions
GROUP BY user_id;

-- Grant access to the view
GRANT SELECT ON wallet_transaction_summary TO authenticated;

-- Success message
DO $$
BEGIN
  RAISE NOTICE 'Wallet system tables created successfully!';
  RAISE NOTICE 'Tables created: wallet_balance, wallet_transactions';
  RAISE NOTICE 'Indexes, RLS policies, and triggers configured';
END $$;
