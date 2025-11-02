import { supabase, isSupabaseConfigured } from '../lib/supabase';
import type { UserProfile, CreditTransaction, CreditOperationType } from '../../types';
import { CreditOperationType as CreditOp } from '../../types';

// Database Types
export interface DBUser {
  id: string;
  clerk_user_id: string;
  email: string;
  name: string;
  picture?: string;
  niche: string[];
  profile_complete: boolean;
  credits: number;
  created_at: string;
  updated_at: string;
}

export interface DBCreditTransaction {
  id: string;
  user_id: string;
  clerk_user_id: string;
  type: string;
  amount: number;
  description: string;
  balance_after: number;
  created_at: string;
}

export interface DBVoucher {
  id: string;
  code: string;
  credits: number;
  max_uses: number;
  current_uses: number;
  expires_at?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DBVoucherRedemption {
  id: string;
  voucher_id: string;
  user_id: string;
  clerk_user_id: string;
  credits_awarded: number;
  redeemed_at: string;
}

export class SupabaseService {
  private static instance: SupabaseService;

  private constructor() {}

  static getInstance(): SupabaseService {
    if (!SupabaseService.instance) {
      SupabaseService.instance = new SupabaseService();
    }
    return SupabaseService.instance;
  }

  // Check if Supabase is available
  isAvailable(): boolean {
    return isSupabaseConfigured;
  }

  // ==================== USER OPERATIONS ====================

  async getOrCreateUser(clerkUserId: string, userProfile: Partial<UserProfile>): Promise<DBUser | null> {
    if (!supabase) return null;

    try {
      // Try to get existing user
      const { data: existingUser, error: fetchError } = await supabase
        .from('users')
        .select('*')
        .eq('clerk_user_id', clerkUserId)
        .single();

      if (existingUser) {
        return existingUser;
      }

      // Create new user if doesn't exist
      const { data: newUser, error: createError } = await supabase
        .from('users')
        .insert([
          {
            clerk_user_id: clerkUserId,
            email: userProfile.email || '',
            name: userProfile.name || 'User',
            picture: userProfile.picture,
            niche: userProfile.niche || [],
            profile_complete: userProfile.profileComplete || false,
            credits: 100, // Welcome bonus
          },
        ])
        .select()
        .single();

      if (createError) {
        console.error('Error creating user:', createError);
        return null;
      }

      return newUser;
    } catch (error) {
      console.error('Error in getOrCreateUser:', error);
      return null;
    }
  }

  async updateUser(clerkUserId: string, updates: Partial<DBUser>): Promise<boolean> {
    if (!supabase) return false;

    try {
      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('clerk_user_id', clerkUserId);

      if (error) {
        console.error('Error updating user:', error);
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error in updateUser:', error);
      return false;
    }
  }

  async getUserCredits(clerkUserId: string): Promise<number> {
    if (!supabase) return 0;

    try {
      const { data, error } = await supabase
        .from('users')
        .select('credits')
        .eq('clerk_user_id', clerkUserId)
        .single();

      if (error || !data) {
        console.error('Error getting user credits:', error);
        return 0;
      }

      return data.credits || 0;
    } catch (error) {
      console.error('Error in getUserCredits:', error);
      return 0;
    }
  }

  // ==================== CREDIT OPERATIONS ====================

  async deductCredits(
    clerkUserId: string,
    amount: number,
    operationType: CreditOperationType,
    description: string
  ): Promise<{ success: boolean; newBalance: number }> {
    if (!supabase) return { success: false, newBalance: 0 };

    try {
      // Get current balance
      const { data: userData, error: fetchError } = await supabase
        .from('users')
        .select('credits, id')
        .eq('clerk_user_id', clerkUserId)
        .single();

      if (fetchError || !userData) {
        console.error('Error fetching user:', fetchError);
        return { success: false, newBalance: 0 };
      }

      const currentBalance = userData.credits || 0;
      
      if (currentBalance < amount) {
        return { success: false, newBalance: currentBalance };
      }

      const newBalance = currentBalance - amount;

      // Update balance
      const { error: updateError } = await supabase
        .from('users')
        .update({ credits: newBalance })
        .eq('clerk_user_id', clerkUserId);

      if (updateError) {
        console.error('Error updating credits:', updateError);
        return { success: false, newBalance: currentBalance };
      }

      // Record transaction
      await supabase.from('credit_transactions').insert([
        {
          user_id: userData.id,
          clerk_user_id: clerkUserId,
          type: operationType,
          amount: -amount,
          description,
          balance_after: newBalance,
        },
      ]);

      return { success: true, newBalance };
    } catch (error) {
      console.error('Error in deductCredits:', error);
      return { success: false, newBalance: 0 };
    }
  }

  async addCredits(
    clerkUserId: string,
    amount: number,
    operationType: CreditOperationType,
    description: string
  ): Promise<{ success: boolean; newBalance: number }> {
    if (!supabase) return { success: false, newBalance: 0 };

    try {
      // Get current balance
      const { data: userData, error: fetchError } = await supabase
        .from('users')
        .select('credits, id')
        .eq('clerk_user_id', clerkUserId)
        .single();

      if (fetchError || !userData) {
        console.error('Error fetching user:', fetchError);
        return { success: false, newBalance: 0 };
      }

      const currentBalance = userData.credits || 0;
      const newBalance = currentBalance + amount;

      // Update balance
      const { error: updateError } = await supabase
        .from('users')
        .update({ credits: newBalance })
        .eq('clerk_user_id', clerkUserId);

      if (updateError) {
        console.error('Error updating credits:', updateError);
        return { success: false, newBalance: currentBalance };
      }

      // Record transaction
      await supabase.from('credit_transactions').insert([
        {
          user_id: userData.id,
          clerk_user_id: clerkUserId,
          type: operationType,
          amount,
          description,
          balance_after: newBalance,
        },
      ]);

      return { success: true, newBalance };
    } catch (error) {
      console.error('Error in addCredits:', error);
      return { success: false, newBalance: 0 };
    }
  }

  async getCreditHistory(clerkUserId: string, limit: number = 100): Promise<CreditTransaction[]> {
    if (!supabase) return [];

    try {
      const { data, error } = await supabase
        .from('credit_transactions')
        .select('*')
        .eq('clerk_user_id', clerkUserId)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error || !data) {
        console.error('Error getting credit history:', error);
        return [];
      }

      return data.map((tx: DBCreditTransaction) => ({
        id: tx.id,
        type: tx.type as CreditOperationType,
        amount: tx.amount,
        timestamp: tx.created_at,
        description: tx.description,
        balanceAfter: tx.balance_after,
      }));
    } catch (error) {
      console.error('Error in getCreditHistory:', error);
      return [];
    }
  }

  // ==================== VOUCHER OPERATIONS ====================

  async validateVoucher(code: string): Promise<{ valid: boolean; voucher?: DBVoucher; message?: string }> {
    if (!supabase) return { valid: false, message: 'Database not configured' };

    try {
      const { data: voucher, error } = await supabase
        .from('vouchers')
        .select('*')
        .eq('code', code.toUpperCase())
        .single();

      if (error || !voucher) {
        return { valid: false, message: 'Voucher not found' };
      }

      // Check if active
      if (!voucher.is_active) {
        return { valid: false, message: 'Voucher is not active' };
      }

      // Check if expired
      if (voucher.expires_at && new Date(voucher.expires_at) < new Date()) {
        return { valid: false, message: 'Voucher has expired' };
      }

      // Check if max uses reached
      if (voucher.current_uses >= voucher.max_uses) {
        return { valid: false, message: 'Voucher has reached maximum redemptions' };
      }

      return { valid: true, voucher };
    } catch (error) {
      console.error('Error in validateVoucher:', error);
      return { valid: false, message: 'Error validating voucher' };
    }
  }

  async redeemVoucher(
    clerkUserId: string,
    code: string
  ): Promise<{ success: boolean; message: string; credits?: number }> {
    if (!supabase) return { success: false, message: 'Database not configured' };

    try {
      // Get user data
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('id, credits')
        .eq('clerk_user_id', clerkUserId)
        .single();

      if (userError || !userData) {
        return { success: false, message: 'User not found' };
      }

      // Check if already redeemed
      const { data: existingRedemption } = await supabase
        .from('voucher_redemptions')
        .select('id')
        .eq('clerk_user_id', clerkUserId)
        .eq('voucher_id', code)
        .single();

      // Validate voucher
      const validation = await this.validateVoucher(code);
      if (!validation.valid || !validation.voucher) {
        return { success: false, message: validation.message || 'Invalid voucher' };
      }

      const voucher = validation.voucher;

      // Check if user already redeemed (for single-use vouchers)
      if (voucher.max_uses === 1) {
        const { data: redemptions } = await supabase
          .from('voucher_redemptions')
          .select('id')
          .eq('voucher_id', voucher.id)
          .eq('clerk_user_id', clerkUserId);

        if (redemptions && redemptions.length > 0) {
          return { success: false, message: 'You have already redeemed this voucher' };
        }
      }

      // Add credits to user
      const newBalance = userData.credits + voucher.credits;
      const { error: updateError } = await supabase
        .from('users')
        .update({ credits: newBalance })
        .eq('clerk_user_id', clerkUserId);

      if (updateError) {
        console.error('Error updating user credits:', updateError);
        return { success: false, message: 'Failed to add credits' };
      }

      // Record transaction
      await supabase.from('credit_transactions').insert([
        {
          user_id: userData.id,
          clerk_user_id: clerkUserId,
          type: CreditOp.TOP_UP,
          amount: voucher.credits,
          description: `Voucher: ${code}`,
          balance_after: newBalance,
        },
      ]);

      // Record redemption
      await supabase.from('voucher_redemptions').insert([
        {
          voucher_id: voucher.id,
          user_id: userData.id,
          clerk_user_id: clerkUserId,
          credits_awarded: voucher.credits,
        },
      ]);

      // Increment voucher usage
      await supabase
        .from('vouchers')
        .update({ current_uses: voucher.current_uses + 1 })
        .eq('id', voucher.id);

      return {
        success: true,
        message: `Success! ${voucher.credits} credits added to your account`,
        credits: voucher.credits,
      };
    } catch (error) {
      console.error('Error in redeemVoucher:', error);
      return { success: false, message: 'An error occurred while redeeming voucher' };
    }
  }

  // ==================== UTILITY OPERATIONS ====================

  async syncLocalToSupabase(
    clerkUserId: string,
    localCredits: number,
    localHistory: CreditTransaction[]
  ): Promise<boolean> {
    if (!supabase) return false;

    try {
      // This would be called once to migrate local data to Supabase
      // For now, just update the credits if Supabase has less
      const dbCredits = await this.getUserCredits(clerkUserId);
      
      if (localCredits > dbCredits) {
        await this.updateUser(clerkUserId, { credits: localCredits });
      }

      return true;
    } catch (error) {
      console.error('Error syncing to Supabase:', error);
      return false;
    }
  }
}

export const supabaseService = SupabaseService.getInstance();
