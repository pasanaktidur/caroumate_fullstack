# Setup API Key

## Untuk Development

Tambahkan Gemini API Key Anda ke file `.env.local`:

```bash
VITE_CLERK_PUBLISHABLE_KEY=pk_test_Z2VudGxlLWNyYW5lLTkzLmNsZXJrLmFjY291bnRzLmRldiQ
VITE_GEMINI_API_KEY=YOUR_ACTUAL_GEMINI_API_KEY_HERE
```

### Cara Mendapatkan API Key:

1. Buka https://aistudio.google.com/
2. Sign in dengan Google account
3. Klik "Get API Key" (bottom left)
4. Klik "Create API key in new project"
5. Copy API key yang dihasilkan
6. Paste ke `.env.local` di baris `VITE_GEMINI_API_KEY`

### Restart Dev Server

Setelah menambahkan API key:
```bash
npm run dev
```

## Untuk Production

Set environment variable `VITE_GEMINI_API_KEY` di platform hosting Anda (Vercel, Netlify, dll).

## User Experience

✅ **User tidak perlu input API key sendiri**
- API key di-handle secara terpusat dari environment variable
- Lebih aman dan user-friendly
- Settings masih bisa diakses untuk advanced users yang ingin pakai custom API key

## Fallback Mechanism

System akan menggunakan API key dengan priority:
1. User's custom API key (if set in Settings)
2. Environment variable (VITE_GEMINI_API_KEY)
3. Error jika tidak ada keduanya
