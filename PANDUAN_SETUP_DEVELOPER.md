# 🛠️ Panduan Setup Developer - CarouMate

## Daftar Isi

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Environment Setup](#environment-setup)
4. [Database Setup](#database-setup)
5. [Running Development](#running-development)
6. [Project Structure](#project-structure)
7. [Tech Stack](#tech-stack)
8. [API Integration](#api-integration)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

```bash
✅ Node.js >= 18.0.0
✅ npm >= 9.0.0
✅ Git
✅ Modern browser (Chrome/Firefox/Edge)
```

### Check Versions

```bash
node --version   # v18.x.x or higher
npm --version    # 9.x.x or higher
git --version    # Any recent version
```

### Recommended Tools

- **VS Code** - Code editor
- **Postman** - API testing
- **Git GUI** - GitKraken/SourceTree
- **Chrome DevTools** - Debugging

---

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/your-org/caroumate.git
cd caroumate
```

### 2. Install Dependencies

```bash
npm install
```

**Packages Installed:**
- `react` - UI framework
- `vite` - Build tool
- `@clerk/clerk-react` - Authentication
- `@google/generative-ai` - Gemini AI
- `@supabase/supabase-js` - Database
- `uploadthing` - Cloud storage
- `tailwindcss` - Styling
- `html2canvas` - Screenshot
- `jszip` - File compression

### 3. Verify Installation

```bash
npm run dev
```

Should see:
```
VITE v6.4.1  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: http://192.168.1.x:3000/
```

---

## Environment Setup

### 1. Create Environment File

```bash
cp .env.example .env.local
```

### 2. Configure Environment Variables

Edit `.env.local`:

```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx

# Google Gemini AI
VITE_GEMINI_API_KEY=AIzaSyxxxxxxxxxxxxxxx

# Supabase Database
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxxxx

# UploadThing Cloud Storage (Optional)
VITE_UPLOADTHING_TOKEN=sk_live_xxxxx
```

### 3. Get API Keys

#### Clerk (Authentication)

1. Go to [https://clerk.com](https://clerk.com)
2. Create account → New Application
3. Copy **Publishable Key**
4. Paste to `VITE_CLERK_PUBLISHABLE_KEY`

**Configuration:**
- Enable: Email/Password, Google, GitHub
- Customize sign-up flow
- Set redirect URLs

#### Google Gemini AI

1. Go to [https://aistudio.google.com](https://aistudio.google.com)
2. Get API Key
3. Copy key
4. Paste to `VITE_GEMINI_API_KEY`

**Models Used:**
- `gemini-1.5-flash` - Text generation
- `imagen-3.0-generate-001` - Image generation
- `veo-001` - Video generation

#### Supabase (Database)

1. Go to [https://supabase.com](https://supabase.com)
2. Create New Project
3. Get:
   - Project URL
   - Anon/Public Key
4. Paste to `.env.local`

**Setup:**
- Run SQL schema (see below)
- Enable RLS policies
- Configure auth settings

#### UploadThing (Optional - Cloud Storage)

1. Go to [https://uploadthing.com](https://uploadthing.com)
2. Create App
3. Get Secret Token
4. Paste to `VITE_UPLOADTHING_TOKEN`

**Benefits:**
- 99.998% localStorage savings
- Permanent image storage
- Cross-device access
- CDN delivery

---

## Database Setup

### 1. Access Supabase Dashboard

1. Login to Supabase
2. Select your project
3. Go to **SQL Editor**

### 2. Run Schema Script

Copy and paste `supabase_schema.sql` content:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_user_id TEXT UNIQUE NOT NULL,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  picture TEXT,
  niche TEXT[] DEFAULT '{}',
  profile_complete BOOLEAN DEFAULT FALSE,
  credits INTEGER DEFAULT 100,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Credit transactions table
CREATE TABLE IF NOT EXISTS public.credit_transactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  clerk_user_id TEXT NOT NULL,
  type TEXT NOT NULL,
  amount INTEGER NOT NULL,
  description TEXT NOT NULL,
  balance_after INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vouchers table
CREATE TABLE IF NOT EXISTS public.vouchers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  credits INTEGER NOT NULL,
  max_uses INTEGER DEFAULT 1,
  current_uses INTEGER DEFAULT 0,
  expires_at TIMESTAMP WITH TIME ZONE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Voucher redemptions table
CREATE TABLE IF NOT EXISTS public.voucher_redemptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  voucher_id UUID REFERENCES public.vouchers(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  clerk_user_id TEXT NOT NULL,
  credits_awarded INTEGER NOT NULL,
  redeemed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- [... rest of schema ...]
```

Click **Run** (or Ctrl+Enter)

### 3. Verify Tables Created

Go to **Table Editor** and verify:
- ✅ `users`
- ✅ `credit_transactions`
- ✅ `vouchers`
- ✅ `voucher_redemptions`

### 4. Update RLS Policies (Important!)

If using Clerk Auth (not Supabase Auth), run `supabase_update_policies.sql`:

```sql
-- Drop old policies
DROP POLICY IF EXISTS "Users can view own data" ON public.users;
-- [... etc ...]

-- Create new policies (Clerk-compatible)
CREATE POLICY "Allow public access to users" ON public.users
  FOR ALL USING (true);
-- [... etc ...]
```

**Why?**
- Default RLS uses `auth.jwt()` (Supabase Auth)
- We use Clerk Auth
- Need to allow public access (Clerk handles auth)

### 5. Insert Demo Data

```sql
-- Demo vouchers
INSERT INTO public.vouchers (code, credits, max_uses, is_active) VALUES
  ('WELCOME100', 100, 1, true),
  ('BONUS50', 50, 100, true),
  ('PROMO25', 25, 1000, true),
  ('TEST10', 10, 999999, true)
ON CONFLICT (code) DO NOTHING;
```

---

## Running Development

### Start Dev Server

```bash
npm run dev
```

**Output:**
```
VITE v6.4.1  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Network: http://192.168.1.6:3000/
```

### Open in Browser

Visit: `http://localhost:3000`

### Hot Reload

✅ Auto-reload on file changes  
✅ Fast HMR (Hot Module Replacement)  
✅ TypeScript type checking  

### Development Workflow

```bash
# Terminal 1: Dev server
npm run dev

# Terminal 2: Type checking (optional)
npm run type-check

# Terminal 3: Linting (optional)
npm run lint
```

---

## Project Structure

```
caroumate/
├── public/                    # Static assets
│   └── logo.svg
├── src/
│   ├── components/           # React components
│   │   ├── Header.tsx
│   │   ├── Generator.tsx
│   │   ├── Dashboard.tsx
│   │   ├── CreditDisplay.tsx
│   │   ├── ProfileDropdown.tsx
│   │   ├── VoucherModal.tsx
│   │   └── ...
│   ├── services/             # Business logic
│   │   ├── geminiService.ts
│   │   ├── creditManager.ts
│   │   ├── supabaseService.ts
│   │   └── uploadthingService.ts
│   ├── lib/                  # Utilities
│   │   ├── constants.ts
│   │   ├── translations.ts
│   │   ├── supabase.ts
│   │   └── uploadthing.ts
│   └── styles/               # Global styles
│       └── globals.css
├── types.ts                  # TypeScript types
├── App.tsx                   # Main app component
├── index.tsx                 # Entry point
├── .env.local               # Environment variables (gitignored)
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind CSS config
└── package.json             # Dependencies

Documentation/
├── PANDUAN_PENGGUNA.md
├── PANDUAN_SETUP_DEVELOPER.md
├── SUPABASE_SETUP.md
├── UPLOADTHING_SETUP.md
├── CREDIT_SYSTEM_IMPLEMENTATION.md
└── TESTING_GUIDE.md
```

### Key Files

| File | Purpose |
|------|---------|
| `App.tsx` | Main app logic, routing, state management |
| `types.ts` | TypeScript type definitions |
| `geminiService.ts` | Gemini AI integration |
| `creditManager.ts` | Credit system logic |
| `supabaseService.ts` | Database operations |
| `uploadthingService.ts` | Cloud storage uploads |

---

## Tech Stack

### Frontend

| Tech | Version | Purpose |
|------|---------|---------|
| **React** | 18.3+ | UI framework |
| **TypeScript** | 5.x | Type safety |
| **Vite** | 6.x | Build tool |
| **Tailwind CSS** | 3.x | Styling |

### Authentication

| Service | Purpose |
|---------|---------|
| **Clerk** | User auth, session management |

### AI Services

| Service | Model | Purpose |
|---------|-------|---------|
| **Google Gemini** | gemini-1.5-flash | Text generation |
| **Imagen** | imagen-3.0-generate-001 | Image generation |
| **Veo** | veo-001 | Video generation |

### Database & Storage

| Service | Purpose |
|---------|---------|
| **Supabase** | PostgreSQL database |
| **UploadThing** | Cloud file storage |
| **localStorage** | Client-side cache |

### Utilities

| Library | Purpose |
|---------|---------|
| **html2canvas** | Screenshot slides |
| **JSZip** | Create ZIP downloads |
| **Lucide Icons** | Icon library |

---

## API Integration

### Gemini AI Service

**File:** `src/services/geminiService.ts`

```typescript
// Generate carousel content
export async function generateCarouselContent(
  topic: string,
  niche: string,
  preferences: DesignPreferences,
  settings: AppSettings
): Promise<SlideContent[]>

// Generate image from prompt
export async function generateImage(
  prompt: string,
  aspectRatio: string,
  settings: AppSettings
): Promise<string>

// Generate video from prompt
export async function generateVideo(
  prompt: string,
  aspectRatio: string,
  settings: AppSettings
): Promise<string>
```

**Error Handling:**
- Quota exceeded → User-friendly message
- Invalid API key → Prompt to check settings
- Network error → Retry mechanism

### Credit Manager

**File:** `src/services/creditManager.ts`

```typescript
// Check if user has enough credits
hasEnoughCredits(userId, operationType, multiplier): boolean

// Deduct credits for operation
async deductCredits(userId, operationType, description, multiplier): Promise<Result>

// Add credits (top-up/refund)
async addCredits(userId, amount, operationType, description): Promise<Result>

// Get credit balance
async getBalance(userId): Promise<number>

// Get transaction history
getHistory(userId): CreditTransaction[]
```

**Features:**
- Automatic refund on failure
- Transaction logging
- Supabase + localStorage hybrid
- Type-safe operations

### Supabase Service

**File:** `src/services/supabaseService.ts`

```typescript
// User operations
async getOrCreateUser(clerkUserId, userProfile): Promise<DBUser>
async updateUser(clerkUserId, updates): Promise<boolean>
async getUserCredits(clerkUserId): Promise<number>

// Credit operations
async deductCredits(clerkUserId, amount, operationType, description): Promise<Result>
async addCredits(clerkUserId, amount, operationType, description): Promise<Result>
async getCreditHistory(clerkUserId, limit): Promise<CreditTransaction[]>

// Voucher operations
async validateVoucher(code): Promise<ValidationResult>
async redeemVoucher(clerkUserId, code): Promise<RedemptionResult>
```

**Features:**
- Row Level Security
- Automatic timestamps
- Transaction tracking
- Voucher validation

---

## Deployment

### Build for Production

```bash
npm run build
```

**Output:**
```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── ...
└── index.html
```

### Environment Variables

**Production `.env`:**
```env
VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxxxx
VITE_GEMINI_API_KEY=AIzaSyxxxxxxx
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
VITE_UPLOADTHING_TOKEN=sk_live_xxxxx
```

⚠️ **Important:**
- Use `pk_live_` for Clerk (not `pk_test_`)
- Use `sk_live_` for UploadThing
- Different Supabase project for production

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

**Vercel Config:**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

**Add Environment Variables:**
- Dashboard → Settings → Environment Variables
- Add all `VITE_*` variables
- Redeploy

### Deploy to Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

**Netlify Config (`netlify.toml`):**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Post-Deployment Checklist

- [ ] Environment variables set correctly
- [ ] Database connected
- [ ] Authentication working
- [ ] AI generation working
- [ ] Credit system working
- [ ] Payment gateway configured
- [ ] Domain configured
- [ ] SSL certificate active
- [ ] Error monitoring setup (Sentry)
- [ ] Analytics setup (GA4)

---

## Troubleshooting

### Common Issues

#### 1. "Module not found" Error

**Problem:** Missing dependencies

**Solution:**
```bash
rm -rf node_modules package-lock.json
npm install
```

#### 2. "API Key not valid" Error

**Problem:** Invalid or missing Gemini API key

**Solution:**
- Check `.env.local` has `VITE_GEMINI_API_KEY`
- Verify key is correct
- Restart dev server

#### 3. "User not found" in Supabase

**Problem:** RLS policies blocking Clerk users

**Solution:**
- Run `supabase_update_policies.sql`
- Update RLS to allow public access
- Restart app

#### 4. localStorage Quota Exceeded

**Problem:** Too many images in localStorage

**Solution:**
- Setup UploadThing for cloud storage
- Clear old carousels
- Use StorageWarningModal

#### 5. Build Fails

**Problem:** TypeScript errors or missing types

**Solution:**
```bash
# Check types
npm run type-check

# Fix imports
# Fix any TypeScript errors shown
```

### Debug Mode

**Enable verbose logging:**

```typescript
// In App.tsx or service files
console.log('Debug:', {
  user,
  credits,
  settings,
  // ... etc
});
```

**Check browser console:**
- F12 → Console tab
- Look for errors
- Check network tab for failed requests

### Performance Issues

**Slow image generation:**
- Gemini API throttling
- Check quota limits
- Use smaller aspect ratios

**Slow page load:**
- Too many base64 images
- Enable UploadThing
- Optimize image sizes

### Getting Help

📧 **Email:** dev@caroumate.app  
💬 **Discord:** [Developer Channel](https://discord.gg/caroumate-dev)  
🐛 **Issues:** [GitHub Issues](https://github.com/caroumate/issues)  
📚 **Docs:** [docs.caroumate.app](https://docs.caroumate.app)  

---

## Development Best Practices

### Code Style

✅ Use TypeScript for type safety  
✅ Follow React best practices  
✅ Use Tailwind utility classes  
✅ Component naming: PascalCase  
✅ File naming: camelCase.tsx  

### Git Workflow

```bash
# Create feature branch
git checkout -b feature/new-feature

# Make changes
git add .
git commit -m "feat: add new feature"

# Push
git push origin feature/new-feature

# Create PR on GitHub
```

**Commit Convention:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code restructure
- `test:` - Add tests
- `chore:` - Maintenance

### Testing

```bash
# Run tests (if configured)
npm test

# Type check
npm run type-check

# Lint
npm run lint
```

### Security

⚠️ **Never commit:**
- `.env.local` file
- API keys
- Secret tokens
- Credentials

✅ **Always:**
- Use environment variables
- Add `.env.local` to `.gitignore`
- Rotate keys regularly
- Use different keys for dev/prod

---

**Happy Coding! 🚀**

© 2025 CarouMate Development Team
