# 🎨 CarouMate - AI-Powered Instagram Carousel Generator

<div align="center">

![CarouMate Banner](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

**Buat carousel Instagram profesional dalam hitungan menit dengan AI**

[![React](https://img.shields.io/badge/React-18.3-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-purple.svg)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[Demo](https://caroumate.app) • [Dokumentasi](./PANDUAN_PENGGUNA.md) • [Developer Guide](./PANDUAN_SETUP_DEVELOPER.md)

</div>

---

## 📖 Tentang CarouMate

CarouMate adalah platform berbasis AI untuk membuat carousel Instagram profesional dengan cepat dan mudah. Powered by **Google Gemini AI**, CarouMate membantu content creator, marketer, dan business owner menghasilkan konten berkualitas tinggi dalam hitungan menit.

### 🎯 Mengapa CarouMate?

- ⚡ **80% Lebih Cepat** - Generate carousel dalam 30 detik
- 🤖 **AI-Powered** - Konten berkualitas dengan Gemini AI
- 💰 **Hemat Biaya** - Tidak perlu hire designer
- 🎨 **Professional** - Output berkualitas studio
- 📱 **Instagram-Ready** - Langsung upload ke Instagram

---

## ✨ Fitur Utama

### 🤖 AI Content Generation

| Fitur | Deskripsi | Kredit |
|-------|-----------|--------|
| **Generate Carousel** | Buat 5-10 slides otomatis dari topic | 5 |
| **Magic Create** ✨ | One-click: carousel + semua images | 5 + 2×slides |
| **AI Image Generator** | Generate gambar profesional | 3 |
| **AI Video Generator** | Generate video backgrounds | 10 |
| **Caption Writer** | Auto-generate captions engaging | 2 |
| **Thread Generator** | Convert ke Twitter/X thread | 3 |

### 💎 Credit System

- 🎁 **100 Kredit Gratis** saat sign up
- 💳 **Flexible Packages** - Mulai Rp 75.000
- ♾️ **No Expiration** - Kredit tidak expired
- 🔄 **Auto Refund** - Kredit kembali jika gagal
- 🎟️ **Voucher System** - Redeem code untuk bonus

### 🎨 Design & Customization

- **Multiple Aspect Ratios** - 1:1, 9:16, 16:9
- **Custom Colors** - Brand color palette
- **Font Selection** - Professional typography
- **Layout Options** - Flexible positioning
- **Brand Kit** - Consistent branding
- **Design Suggestions** - AI recommendations

### 💾 Cloud Storage & Sync

- **Supabase Integration** - Cross-device sync
- **UploadThing Support** - Cloud storage (99.998% savings!)
- **Automatic Backup** - Data aman di cloud
- **Transaction History** - Semua aktivitas tercatat

### 📱 Export & Share

- **High-Quality PNG** - 1080p resolution
- **ZIP Download** - All slides dalam satu file
- **Instagram Optimized** - Ready to upload
- **Caption Export** - Copy-paste caption
- **Thread Export** - Twitter/X format

---

## 🚀 Quick Start

### Untuk Pengguna

1. **Kunjungi** [https://caroumate.app](https://caroumate.app)
2. **Sign Up** dengan email atau Google/GitHub
3. **Dapatkan** 100 kredit gratis
4. **Mulai** buat carousel pertama Anda!

📖 **Panduan Lengkap:** [PANDUAN_PENGGUNA.md](./PANDUAN_PENGGUNA.md)

### Untuk Developer

```bash
# Clone repository
git clone https://github.com/your-org/caroumate.git
cd caroumate

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local
# Edit .env.local dengan API keys Anda

# Run development server
npm run dev
```

🛠️ **Setup Guide:** [PANDUAN_SETUP_DEVELOPER.md](./PANDUAN_SETUP_DEVELOPER.md)

---

## 💰 Pricing

### Paket Kredit

| Paket | Kredit | Bonus | Total | Harga | Hemat |
|-------|--------|-------|-------|-------|-------|
| **Starter** | 50 | - | 50 | Rp 75.000 | - |
| **Basic** | 100 | +10 | 110 | Rp 135.000 | 18% |
| **Popular** ⭐ | 250 | +50 | 300 | Rp 300.000 | 33% |
| **Pro** | 500 | +100 | 600 | Rp 525.000 | 42% |
| **Ultimate** | 1000 | +300 | 1300 | Rp 900.000 | 54% |

### Biaya per Operasi

```
📝 Generate Carousel       → 5 kredit
🖼️ Generate Image          → 3 kredit
🎥 Generate Video          → 10 kredit
💬 Generate Caption        → 2 kredit
🧵 Generate Thread         → 3 kredit
✏️ Edit Image              → 4 kredit
🔄 Regenerate Content      → 2 kredit
🎨 Design Suggestion       → 3 kredit
```

💡 **Contoh:** Magic Create (5 slides) = 5 + (2×5) = **15 kredit** = **Rp 15.000**

---

## 🛠️ Tech Stack

### Frontend
- **React** 18.3+ - UI framework
- **TypeScript** 5.x - Type safety
- **Vite** 6.x - Lightning fast build tool
- **Tailwind CSS** 3.x - Utility-first styling

### Backend & Services
- **Clerk** - Authentication & user management
- **Supabase** - PostgreSQL database
- **UploadThing** - Cloud file storage (50GB free)
- **Google Gemini AI** - AI generation engine
  - `gemini-1.5-flash` - Text generation
  - `imagen-3.0-generate-001` - Image generation
  - `veo-001` - Video generation

### Libraries & Tools
- **html2canvas** - Screenshot generation
- **JSZip** - File compression
- **Lucide React** - Beautiful icons

---

## 📂 Project Structure

```
caroumate/
├── public/                       # Static assets
├── src/
│   ├── components/              # React components
│   │   ├── Header.tsx           # Navigation & profile
│   │   ├── Generator.tsx        # Carousel generator
│   │   ├── Dashboard.tsx        # User dashboard
│   │   ├── CreditDisplay.tsx    # Credit balance
│   │   ├── ProfileDropdown.tsx  # User menu
│   │   ├── VoucherModal.tsx     # Voucher redemption
│   │   └── ...
│   ├── services/                # Business logic
│   │   ├── geminiService.ts     # AI generation
│   │   ├── creditManager.ts     # Credit system
│   │   ├── supabaseService.ts   # Database ops
│   │   └── uploadthingService.ts # Cloud storage
│   ├── lib/                     # Utilities
│   │   ├── constants.ts
│   │   ├── translations.ts
│   │   ├── supabase.ts
│   │   └── uploadthing.ts
│   └── styles/
│       └── globals.css
├── types.ts                     # TypeScript types
├── App.tsx                      # Main application
├── .env.local                   # Environment vars (gitignored)
└── package.json                 # Dependencies

Documentation/
├── PANDUAN_PENGGUNA.md          # User guide (ID)
├── PANDUAN_SETUP_DEVELOPER.md   # Developer guide
├── SUPABASE_SETUP.md           # Database setup
├── UPLOADTHING_SETUP.md        # Cloud storage
└── CREDIT_SYSTEM_IMPLEMENTATION.md
```

---

## 📖 Documentation

### 📱 User Documentation
- **[Panduan Pengguna Lengkap](./PANDUAN_PENGGUNA.md)** (Bahasa Indonesia)
  - Cara memulai & registrasi
  - Membuat carousel (regular & magic create)
  - Sistem kredit & top-up
  - Tips & trik optimization
  - FAQ lengkap (50+ questions)

### 🛠️ Developer Documentation
- **[Setup Developer Guide](./PANDUAN_SETUP_DEVELOPER.md)**
  - Installation & prerequisites
  - Environment configuration
  - Database setup (Supabase)
  - API integration
  - Deployment (Vercel/Netlify)
  - Troubleshooting

### 📚 Technical Guides
- **[Supabase Setup](./SUPABASE_SETUP.md)** - Database configuration & RLS policies
- **[UploadThing Setup](./UPLOADTHING_SETUP.md)** - Cloud storage integration
- **[Credit System](./CREDIT_SYSTEM_IMPLEMENTATION.md)** - Implementation details
- **[Testing Guide](./TESTING_GUIDE.md)** - QA procedures

---

## 🎯 Use Cases

### 👨‍💼 Content Creators
- Buat konten Instagram berkualitas tinggi
- Konsisten dengan brand identity
- Hemat waktu hingga 80%
- Fokus pada strategi, bukan eksekusi

### 📊 Social Media Managers
- Kelola multiple accounts efisien
- Content calendar planning
- Bulk content creation
- Performance tracking

### 💼 Digital Marketers
- Campaign content yang engaging
- A/B testing dengan variants
- Data-driven optimization
- ROI tracking

### 🏪 Small Business Owners
- Promosi produk/jasa visual
- Professional tanpa designer
- Budget-friendly solution
- Increase engagement

### 💻 Freelancers
- Layanan content untuk klien
- Scalable workflow
- Quality output konsisten
- Higher margins

---

## 🚀 Getting Started

### Installation

```bash
# Clone repository
git clone https://github.com/your-org/caroumate.git

# Navigate to directory
cd caroumate

# Install dependencies
npm install

# Copy environment file
cp .env.example .env.local

# Edit .env.local with your API keys
# See PANDUAN_SETUP_DEVELOPER.md for details
```

### Environment Variables

```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=pk_test_xxxxx

# Google Gemini AI
VITE_GEMINI_API_KEY=AIzaSyxxxxxxx

# Supabase Database
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...

# UploadThing (Optional)
VITE_UPLOADTHING_TOKEN=sk_live_xxxxx
```

### Running Development

```bash
# Start dev server
npm run dev

# Open browser
# Visit http://localhost:3000
```

### Building for Production

```bash
# Build
npm run build

# Preview build
npm run preview
```

---

## 🤝 Contributing

Kami welcome contributions dari community! 

### How to Contribute

1. Fork repository ini
2. Create feature branch: `git checkout -b feature/AmazingFeature`
3. Commit changes: `git commit -m 'feat: Add AmazingFeature'`
4. Push to branch: `git push origin feature/AmazingFeature`
5. Open Pull Request

### Commit Convention

```
feat: Add new feature
fix: Fix bug
docs: Update documentation
style: Format code
refactor: Refactor code
test: Add tests
chore: Update build/config
```

### Code Style

- Use TypeScript
- Follow React best practices
- Use Tailwind utility classes
- Write clear comments
- Add tests for new features

---

## 📝 Changelog

### v1.0.0 (January 2025) - Initial Release

**Features:**
- ✅ AI Carousel Generation (Gemini 1.5 Flash)
- ✅ AI Image Generation (Imagen 3.0)
- ✅ AI Video Generation (Veo)
- ✅ Credit System with Auto Refund
- ✅ Voucher System
- ✅ Supabase Database Integration
- ✅ UploadThing Cloud Storage
- ✅ Profile Management & Dropdown
- ✅ Storage Optimization
- ✅ Bilingual Support (EN/ID)
- ✅ Caption & Thread Generator
- ✅ Design Suggestions
- ✅ High-Quality Export (PNG/ZIP)

**Coming Soon:**
- 🔜 Payment Gateway (Midtrans/Xendit)
- 🔜 Template Library
- 🔜 Collaboration Features
- 🔜 Analytics Dashboard
- 🔜 Mobile App (iOS/Android)
- 🔜 API Access
- 🔜 White Label Solution

---

## 🐛 Support & Issues

### Bug Reports
- 🐛 [GitHub Issues](https://github.com/your-org/caroumate/issues)
- Sertakan screenshot & steps to reproduce

### Feature Requests
- 💡 [GitHub Discussions](https://github.com/your-org/caroumate/discussions)
- Vote fitur yang Anda inginkan

### Community
- 💬 [Discord Server](https://discord.gg/caroumate)
- Join untuk diskusi & bantuan

### Contact
- 📧 Email: support@caroumate.app
- 🐦 Twitter: [@caroumate](https://twitter.com/caroumate)
- 📷 Instagram: [@caroumate.app](https://instagram.com/caroumate.app)

---

## 📜 License

This project is licensed under the **MIT License** - see the [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

### Technology Partners
- **Google AI** - Gemini, Imagen, Veo
- **Clerk** - Authentication solution
- **Supabase** - Database infrastructure
- **UploadThing** - Cloud storage
- **Vercel** - Deployment platform

### Open Source
- React & TypeScript communities
- Tailwind CSS team
- Vite contributors
- All open source maintainers

### Community
- Beta testers
- Early adopters
- Contributors
- Users ❤️

---

## ⭐ Star History

[![Star History Chart](https://api.star-history.com/svg?repos=your-org/caroumate&type=Date)](https://star-history.com/#your-org/caroumate&Date)

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/your-org/caroumate?style=social)
![GitHub forks](https://img.shields.io/github/forks/your-org/caroumate?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/your-org/caroumate?style=social)

---

<div align="center">

**Made with ❤️ for content creators**

© 2025 CarouMate. All rights reserved.

[Website](https://caroumate.app) • [Documentation](./PANDUAN_PENGGUNA.md) • [Discord](https://discord.gg/caroumate) • [Twitter](https://twitter.com/caroumate)

</div>
