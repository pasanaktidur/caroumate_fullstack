# Supabase Setup Guide for Caroumate

This guide will help you set up Supabase database for the credit system and voucher management in Caroumate.

## Prerequisites

1. A Supabase account (free tier is sufficient)
2. Access to your Supabase project dashboard

## Step 1: Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in or create a new account
3. Click "New Project"
4. Fill in the project details:
   - **Name**: Caroumate (or your preferred name)
   - **Database Password**: Choose a strong password (save this!)
   - **Region**: Choose the closest region to your users
5. Click "Create new project" and wait for setup to complete

## Step 2: Get Your Supabase Credentials

1. Once your project is created, go to **Project Settings** (gear icon in sidebar)
2. Click on **API** in the settings menu
3. You'll see two important values:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (a long string starting with `eyJ...`)

## Step 3: Update Your .env.local File

1. Open `.env.local` in your project root
2. Replace the placeholder values with your actual credentials:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

⚠️ **Important**: Make sure `.env.local` is in your `.gitignore` to keep your credentials secure!

## Step 4: Run the Database Schema

### Option A: Fresh Install (New Project)

1. In your Supabase dashboard, click on **SQL Editor** in the sidebar
2. Click **New query**
3. Open the `supabase_schema.sql` file from your project root
4. Copy ALL the SQL code from that file
5. Paste it into the Supabase SQL Editor
6. Click **Run** (or press Ctrl+Enter)
7. You should see "Success. No rows returned" message

### Option B: Update Existing Database (Fix RLS Policies)

If you already ran the schema and getting "User not found" errors:

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New query**
3. Open `supabase_update_policies.sql` from your project root
4. Copy and paste the SQL code
5. Click **Run**
6. This will update RLS policies to work with Clerk authentication

This creates/updates:
- ✅ `users` table (for user profiles and credits)
- ✅ `credit_transactions` table (for transaction history)
- ✅ `vouchers` table (for voucher codes)
- ✅ `voucher_redemptions` table (for tracking redemptions)
- ✅ Row Level Security (RLS) policies **compatible with Clerk Auth**
- ✅ Demo voucher codes

## Step 5: Verify Database Setup

1. In Supabase dashboard, click **Table Editor**
2. You should see 4 tables: `users`, `credit_transactions`, `vouchers`, `voucher_redemptions`
3. Click on `vouchers` table
4. You should see 4 demo voucher codes:
   - `WELCOME100` - 100 credits (1 use per user)
   - `BONUS50` - 50 credits (100 total uses)
   - `PROMO25` - 25 credits (1000 total uses)
   - `TEST10` - 10 credits (unlimited uses)

## Step 6: Restart Your Development Server

After updating `.env.local`, restart your dev server:

```bash
npm run dev
```

## Testing the Integration

### Test 1: User Creation
1. Sign in with Clerk
2. Check Supabase `users` table - you should see a new row with your user data

### Test 2: Credit Operations
1. Generate a carousel (this costs credits)
2. Check Supabase `credit_transactions` table - you should see the deduction
3. Check `users` table - your credit balance should be updated

### Test 3: Voucher Redemption
1. Click your profile picture → "Redeem Voucher"
2. Enter code: `WELCOME100`
3. Click "Redeem"
4. Check:
   - Your credits increased by 100
   - `voucher_redemptions` table has a new row
   - `vouchers` table shows `current_uses` incremented

## Troubleshooting

### "Database not configured" warning
- Make sure `.env.local` has valid credentials
- Restart dev server after updating `.env.local`
- Check browser console for detailed error messages

### "Row Level Security policy violation" or "User not found"
- This happens when RLS policies expect Supabase Auth but we use Clerk Auth
- **Solution**: Run `supabase_update_policies.sql` to update policies
- The updated policies allow public access (security handled by Clerk)
- After running the update script, restart your dev server

### Credits not syncing to database
- Check browser console for Supabase errors
- Verify your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are correct
- The app will fall back to localStorage if Supabase is unavailable

### Voucher redemption fails
- Check that the voucher code exists in the `vouchers` table
- Verify `is_active` is `true`
- Check `expires_at` is null or in the future
- Check `current_uses` < `max_uses`

## Database Schema Overview

### users
- Stores user profiles and credit balances
- Links to Clerk user ID
- Tracks profile completion status

### credit_transactions
- Complete audit log of all credit changes
- Shows type, amount, description, and balance after each transaction
- Used for transaction history UI

### vouchers
- Master list of voucher codes
- Controls redemption limits and expiration
- Tracks current usage count

### voucher_redemptions
- Prevents duplicate redemptions
- Links users to vouchers they've redeemed
- Audit trail for support

## Adding Custom Vouchers

To create new voucher codes:

1. Go to Supabase **Table Editor**
2. Select `vouchers` table
3. Click **Insert row**
4. Fill in:
   - `code`: Unique voucher code (uppercase)
   - `credits`: Number of credits to award
   - `max_uses`: Maximum total redemptions (1 for single-use)
   - `is_active`: true
   - `expires_at`: Optional expiration date
5. Click **Save**

## Security Notes

- ✅ RLS policies are enabled but allow public access
- ✅ **Authentication handled by Clerk** (not Supabase Auth)
- ✅ Clerk verifies user identity before any database operations
- ✅ Vouchers are publicly readable (for validation)
- ✅ Anon key is safe for client-side use
- ⚠️ Never expose your **service_role** key in client code
- ⚠️ Keep `.env.local` out of version control
- ⚠️ In production, consider implementing server-side API routes for additional security

## Support

If you encounter issues:
1. Check Supabase dashboard for error logs
2. Check browser console for client-side errors
3. Verify all environment variables are set correctly
4. Make sure the SQL schema was run completely

## What's Next?

- Integrate payment gateway for credit top-ups
- Add admin dashboard for voucher management
- Implement credit usage analytics
- Add email notifications for low credits
