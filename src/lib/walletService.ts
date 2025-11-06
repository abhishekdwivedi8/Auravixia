// Wallet Service - Manages user wallet balance and transactions
import { supabase } from "@/integrations/supabase/client";

export interface WalletTransaction {
  id: string;
  user_id: string;
  type: 'credit' | 'debit';
  amount: number;
  balance_after: number;
  description: string;
  payment_method?: string;
  payment_id?: string;
  therapy_type?: string;
  status: 'pending' | 'completed' | 'failed';
  created_at: string;
}

export interface WalletBalance {
  user_id: string;
  balance: number;
  currency: string;
  last_updated: string;
}

class WalletService {
  // Get current wallet balance
  async getBalance(userId: string): Promise<number> {
    try {
      const { data, error } = await supabase
        .from('wallet_balance')
        .select('balance')
        .eq('user_id', userId)
        .single();

      if (error) {
        // If wallet doesn't exist, create it
        if (error.code === 'PGRST116') {
          await this.createWallet(userId);
          return 0;
        }
        throw error;
      }

      return data?.balance || 0;
    } catch (error) {
      console.error('Error getting wallet balance:', error);
      return 0;
    }
  }

  // Create new wallet for user
  async createWallet(userId: string): Promise<void> {
    try {
      await supabase
        .from('wallet_balance')
        .insert({
          user_id: userId,
          balance: 0,
          currency: 'INR'
        });
    } catch (error) {
      console.error('Error creating wallet:', error);
    }
  }

  // Add money to wallet
  async addMoney(
    userId: string,
    amount: number,
    paymentMethod: string,
    paymentId: string
  ): Promise<{ success: boolean; newBalance: number; error?: string }> {
    try {
      // Get current balance
      const currentBalance = await this.getBalance(userId);
      const newBalance = currentBalance + amount;

      // Update wallet balance
      const { error: updateError } = await supabase
        .from('wallet_balance')
        .update({ 
          balance: newBalance,
          last_updated: new Date().toISOString()
        })
        .eq('user_id', userId);

      if (updateError) throw updateError;

      // Record transaction
      await supabase
        .from('wallet_transactions')
        .insert({
          user_id: userId,
          type: 'credit',
          amount: amount,
          balance_after: newBalance,
          description: `Added money via ${paymentMethod}`,
          payment_method: paymentMethod,
          payment_id: paymentId,
          status: 'completed'
        });

      return { success: true, newBalance };
    } catch (error) {
      console.error('Error adding money to wallet:', error);
      return { 
        success: false, 
        newBalance: 0, 
        error: 'Failed to add money to wallet' 
      };
    }
  }

  // Deduct money for therapy session
  async deductForTherapy(
    userId: string,
    amount: number,
    therapyType: string
  ): Promise<{ success: boolean; newBalance: number; error?: string }> {
    try {
      // Get current balance
      const currentBalance = await this.getBalance(userId);

      // Check if sufficient balance
      if (currentBalance < amount) {
        return { 
          success: false, 
          newBalance: currentBalance, 
          error: 'Insufficient wallet balance' 
        };
      }

      const newBalance = currentBalance - amount;

      // Update wallet balance
      const { error: updateError } = await supabase
        .from('wallet_balance')
        .update({ 
          balance: newBalance,
          last_updated: new Date().toISOString()
        })
        .eq('user_id', userId);

      if (updateError) throw updateError;

      // Record transaction
      await supabase
        .from('wallet_transactions')
        .insert({
          user_id: userId,
          type: 'debit',
          amount: amount,
          balance_after: newBalance,
          description: `Payment for ${therapyType}`,
          therapy_type: therapyType,
          status: 'completed'
        });

      return { success: true, newBalance };
    } catch (error) {
      console.error('Error deducting from wallet:', error);
      return { 
        success: false, 
        newBalance: 0, 
        error: 'Failed to process payment' 
      };
    }
  }

  // Get transaction history
  async getTransactions(userId: string, limit: number = 50): Promise<WalletTransaction[]> {
    try {
      const { data, error } = await supabase
        .from('wallet_transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error getting transactions:', error);
      return [];
    }
  }

  // Refund money to wallet
  async refund(
    userId: string,
    amount: number,
    reason: string
  ): Promise<{ success: boolean; newBalance: number }> {
    try {
      const currentBalance = await this.getBalance(userId);
      const newBalance = currentBalance + amount;

      await supabase
        .from('wallet_balance')
        .update({ 
          balance: newBalance,
          last_updated: new Date().toISOString()
        })
        .eq('user_id', userId);

      await supabase
        .from('wallet_transactions')
        .insert({
          user_id: userId,
          type: 'credit',
          amount: amount,
          balance_after: newBalance,
          description: `Refund: ${reason}`,
          status: 'completed'
        });

      return { success: true, newBalance };
    } catch (error) {
      console.error('Error processing refund:', error);
      return { success: false, newBalance: 0 };
    }
  }
}

export const walletService = new WalletService();
