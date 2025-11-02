import type { UserProfile, CreditTransaction } from '../../types';
import { CreditOperationType } from '../../types';
import { CREDITS_STORAGE_KEY, CREDIT_PRICING } from '../lib/constants';
import { supabaseService } from './supabaseService';

export class CreditManager {
  private static instance: CreditManager;
  
  private constructor() {}
  
  static getInstance(): CreditManager {
    if (!CreditManager.instance) {
      CreditManager.instance = new CreditManager();
    }
    return CreditManager.instance;
  }

  /**
   * Get user's current credit balance
   * Prioritizes Supabase, falls back to localStorage
   */
  async getBalance(userId: string): Promise<number> {
    // Try Supabase first
    if (supabaseService.isAvailable()) {
      try {
        const balance = await supabaseService.getUserCredits(userId);
        if (balance !== undefined) {
          return balance;
        }
      } catch (error) {
        console.warn('Supabase unavailable, using localStorage:', error);
      }
    }

    // Fallback to localStorage
    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      const saved = localStorage.getItem(key);
      if (saved) {
        const data = JSON.parse(saved);
        return data.balance || 0;
      }
      return 0;
    } catch (error) {
      console.error('Error getting credit balance:', error);
      return 0;
    }
  }

  /**
   * Get balance synchronously from localStorage only (for UI updates)
   */
  getBalanceSync(userId: string): number {
    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      const saved = localStorage.getItem(key);
      if (saved) {
        const data = JSON.parse(saved);
        return data.balance || 0;
      }
      return 0;
    } catch (error) {
      console.error('Error getting credit balance:', error);
      return 0;
    }
  }

  /**
   * Set user's credit balance
   */
  setBalance(userId: string, amount: number): void {
    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      const history = this.getHistory(userId);
      localStorage.setItem(key, JSON.stringify({ balance: amount, history }));
    } catch (error) {
      console.error('Error setting credit balance:', error);
    }
  }

  /**
   * Get user's credit transaction history
   */
  getHistory(userId: string): CreditTransaction[] {
    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      const saved = localStorage.getItem(key);
      if (saved) {
        const data = JSON.parse(saved);
        return data.history || [];
      }
      return [];
    } catch (error) {
      console.error('Error getting credit history:', error);
      return [];
    }
  }

  /**
   * Check if user has enough credits for an operation
   * Uses sync localStorage check for immediate UI feedback
   */
  hasEnoughCredits(userId: string, operationType: CreditOperationType, multiplier: number = 1): boolean {
    const balance = this.getBalanceSync(userId);
    const cost = this.getCost(operationType, multiplier);
    return balance >= cost;
  }

  /**
   * Get cost for an operation
   */
  getCost(operationType: CreditOperationType, multiplier: number = 1): number {
    const baseCost = CREDIT_PRICING[operationType];
    if (baseCost === undefined) {
      console.warn(`No pricing found for operation: ${operationType}`);
      return 0;
    }
    return baseCost * multiplier;
  }

  /**
   * Deduct credits for an operation
   */
  async deductCredits(
    userId: string,
    operationType: CreditOperationType,
    description: string,
    multiplier: number = 1
  ): Promise<{ success: boolean; newBalance: number; transaction?: CreditTransaction }> {
    const cost = this.getCost(operationType, multiplier);

    // Try Supabase first
    if (supabaseService.isAvailable()) {
      try {
        const result = await supabaseService.deductCredits(userId, cost, operationType, description);
        if (result.success) {
          // Also update localStorage for offline cache
          this.setBalance(userId, result.newBalance);
          return {
            success: true,
            newBalance: result.newBalance,
            transaction: {
              id: crypto.randomUUID(),
              type: operationType,
              amount: -cost,
              timestamp: new Date().toISOString(),
              description,
              balanceAfter: result.newBalance,
            }
          };
        }
        return result;
      } catch (error) {
        console.warn('Supabase deduction failed, using localStorage:', error);
      }
    }

    // Fallback to localStorage
    const currentBalance = this.getBalanceSync(userId);

    if (currentBalance < cost) {
      return { success: false, newBalance: currentBalance };
    }

    const newBalance = currentBalance - cost;
    const transaction: CreditTransaction = {
      id: crypto.randomUUID(),
      type: operationType,
      amount: -cost,
      timestamp: new Date().toISOString(),
      description,
      balanceAfter: newBalance,
    };

    const history = this.getHistory(userId);
    history.unshift(transaction);

    // Keep only last 100 transactions
    if (history.length > 100) {
      history.splice(100);
    }

    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      localStorage.setItem(key, JSON.stringify({ balance: newBalance, history }));
      return { success: true, newBalance, transaction };
    } catch (error) {
      console.error('Error deducting credits:', error);
      return { success: false, newBalance: currentBalance };
    }
  }

  /**
   * Add credits (for top-up or refund)
   */
  async addCredits(
    userId: string,
    amount: number,
    operationType: CreditOperationType,
    description: string
  ): Promise<{ success: boolean; newBalance: number; transaction?: CreditTransaction }> {
    // Try Supabase first
    if (supabaseService.isAvailable()) {
      try {
        const result = await supabaseService.addCredits(userId, amount, operationType, description);
        if (result.success) {
          // Also update localStorage for offline cache
          this.setBalance(userId, result.newBalance);
          return {
            success: true,
            newBalance: result.newBalance,
            transaction: {
              id: crypto.randomUUID(),
              type: operationType,
              amount,
              timestamp: new Date().toISOString(),
              description,
              balanceAfter: result.newBalance,
            }
          };
        }
        return result;
      } catch (error) {
        console.warn('Supabase add credits failed, using localStorage:', error);
      }
    }

    // Fallback to localStorage
    const currentBalance = this.getBalanceSync(userId);
    const newBalance = currentBalance + amount;

    const transaction: CreditTransaction = {
      id: crypto.randomUUID(),
      type: operationType,
      amount,
      timestamp: new Date().toISOString(),
      description,
      balanceAfter: newBalance,
    };

    const history = this.getHistory(userId);
    history.unshift(transaction);

    if (history.length > 100) {
      history.splice(100);
    }

    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      localStorage.setItem(key, JSON.stringify({ balance: newBalance, history }));
      return { success: true, newBalance, transaction };
    } catch (error) {
      console.error('Error adding credits:', error);
      return { success: false, newBalance: currentBalance };
    }
  }

  /**
   * Initialize credits for a new user
   */
  initializeCredits(userId: string, startingAmount: number): void {
    const existing = this.getBalance(userId);
    if (existing === 0) {
      this.addCredits(
        userId,
        startingAmount,
        CreditOperationType.TOP_UP,
        'Welcome bonus - Starting credits'
      );
    }
  }

  /**
   * Clear all credit data for a user (for logout)
   */
  clearCredits(userId: string): void {
    try {
      const key = `${CREDITS_STORAGE_KEY}_${userId}`;
      localStorage.removeItem(key);
    } catch (error) {
      console.error('Error clearing credits:', error);
    }
  }
}

export const creditManager = CreditManager.getInstance();
