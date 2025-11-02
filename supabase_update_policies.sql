-- Update RLS Policies for Clerk Authentication
-- Run this script in Supabase SQL Editor to fix "User not found" errors

-- Drop old policies that use Supabase auth.jwt()
DROP POLICY IF EXISTS "Users can view own data" ON public.users;
DROP POLICY IF EXISTS "Users can update own data" ON public.users;
DROP POLICY IF EXISTS "Users can view own transactions" ON public.credit_transactions;
DROP POLICY IF EXISTS "Anyone can view active vouchers" ON public.vouchers;
DROP POLICY IF EXISTS "Users can view own redemptions" ON public.voucher_redemptions;

-- Create new policies that allow public access (Clerk handles auth at app level)
CREATE POLICY "Allow public access to users" ON public.users
  FOR ALL USING (true);

CREATE POLICY "Allow public access to credit_transactions" ON public.credit_transactions
  FOR ALL USING (true);

CREATE POLICY "Allow public read access to active vouchers" ON public.vouchers
  FOR SELECT USING (is_active = true);

CREATE POLICY "Allow public access to voucher_redemptions" ON public.voucher_redemptions
  FOR ALL USING (true);
