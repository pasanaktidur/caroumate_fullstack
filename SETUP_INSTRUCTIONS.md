# 🚀 Setup Instructions - UploadThing Integration

## ✅ Yang Sudah Dikonfigurasi

### Frontend (React + Vite)
- ✅ Package `uploadthing` dan `@uploadthing/react` sudah terinstall
- ✅ Helper functions di `src/lib/uploadthing.ts`
- ✅ Component `UploadButton` di `src/components/UploadButton.tsx`
- ✅ Component `UploadDropzone` di `src/components/UploadDropzone.tsx`
- ✅ Component `FileUploadModal` di `src/components/FileUploadModal.tsx`
- ✅ Integrasi ke Generator component sudah selesai

### Backend (Express Server)
- ✅ File `src/server/uploadthing.js` dengan 4 endpoints
- ✅ Route handler sudah ditambahkan di `src/server/index.js`
- ✅ File `.env` template sudah dibuat

## 📋 Langkah Setup yang Harus Dilakukan

### 1. Install UploadThing Package di Backend

Buka terminal dan jalankan:

```bash
cd src/server
npm install uploadthing
```

### 2. Dapatkan UploadThing API Key

1. Kunjungi [https://uploadthing.com/dashboard](https://uploadthing.com/dashboard)
2. Buat akun baru atau login
3. Klik **"Create Application"** atau pilih aplikasi yang sudah ada
4. Pergi ke tab **"API Keys"**
5. Copy **Token** yang tersedia

### 3. Update Environment Variables

Edit file `.env` di root project:

```env
# Gemini API Key (sudah ada)
GEMINI_API_KEY=your-gemini-api-key-here

# UploadThing Token (tambahkan ini)
UPLOADTHING_TOKEN=paste_your_token_here
```

⚠️ **PENTING**: Ganti `paste_your_token_here` dengan token asli dari dashboard UploadThing!

### 4. Restart Backend Server

Setelah menambahkan token, restart server:

```bash
cd src/server
npm start
```

Server harus menampilkan log:
```
CarouMate backend server listening on http://localhost:3001
```

### 5. Restart Frontend Development Server

Di terminal lain, restart frontend jika sudah berjalan:

```bash
# Di root project
npm run dev
```

## 🎯 Cara Menggunakan Upload Storage

### Di Halaman Generator

Setelah setup selesai, Anda akan melihat tombol **"Storage"** di:

1. **Background Upload Section** (Step 2: Design)
   - Klik tombol "Storage" untuk upload background carousel
   - Mendukung gambar (max 8MB) dan video (max 32MB)

2. **Slide Visual Section** (Step 3: Edit Content)
   - Klik tombol "Storage" kedua (dengan icon upload)
   - Upload asset khusus untuk slide yang sedang dipilih

### Upload Endpoints yang Tersedia

Backend sudah dikonfigurasi dengan 4 endpoints:

| Endpoint | File Types | Max Size | Max Files |
|----------|-----------|----------|-----------|
| `imageUploader` | Images | 4MB | 1 |
| `videoUploader` | Videos | 16MB | 1 |
| `mediaUploader` | Images + Videos | 4MB / 16MB | 5 images + 2 videos |
| `carouselAssets` | Images + Videos | 8MB / 32MB | 10 images + 5 videos |

Generator menggunakan `carouselAssets` endpoint secara default.

## 🔍 Troubleshooting

### Error: "Token is required"

**Penyebab**: Token UploadThing belum diset atau salah
**Solusi**:
1. Pastikan `.env` file ada di root project
2. Pastikan `UPLOADTHING_TOKEN` sudah diisi dengan benar
3. Restart backend server (`cd src/server && npm start`)

### Error: "Failed to fetch" atau CORS Error

**Penyebab**: Backend server tidak berjalan atau CORS issue
**Solusi**:
1. Pastikan backend berjalan di `http://localhost:3001`
2. Cek console backend untuk error logs
3. Pastikan CORS enabled di `src/server/index.js` (sudah dikonfigurasi)

### Upload Gagal / File Rejected

**Penyebab**: File terlalu besar atau format tidak didukung
**Solusi**:
1. Cek ukuran file:
   - Gambar: max 8MB untuk carousel
   - Video: max 32MB untuk carousel
2. Format yang didukung:
   - Gambar: PNG, JPG, JPEG, GIF, WebP
   - Video: MP4, WebM, MOV

### Modal Upload Tidak Muncul

**Penyebab**: Import atau state management issue
**Solusi**:
1. Clear browser cache
2. Restart development server
3. Cek browser console untuk JavaScript errors

### Video Tidak Ter-upload

**Penyebab**: Ukuran video terlalu besar
**Solusi**:
1. Kompres video terlebih dahulu
2. Gunakan video dengan resolusi lebih rendah
3. Potong durasi video jika terlalu panjang

## 📚 Dokumentasi Lengkap

Lihat `README_UPLOADTHING.md` untuk:
- Dokumentasi API lengkap
- Contoh penggunaan advanced
- Kustomisasi backend endpoints
- Security best practices
- Tips & tricks

## 🎨 Fitur yang Bisa Dikembangkan

Dengan UploadThing sudah terintegrasi, Anda bisa:

1. ✅ Upload gambar custom untuk background carousel
2. ✅ Upload video untuk background slide
3. ✅ Simpan asset ke cloud storage (UploadThing CDN)
4. 🔄 Tambahkan gallery untuk manage uploaded files
5. 🔄 Implementasi image editing tools
6. 🔄 Batch upload multiple files
7. 🔄 Integration dengan user authentication untuk private uploads

## ⚡ Tips

1. **File Size**: Kompres gambar/video sebelum upload untuk performa lebih baik
2. **CDN**: File yang diupload otomatis tersedia via UploadThing CDN
3. **URLs**: File URLs yang dikembalikan bersifat permanent dan bisa disimpan di database
4. **Rate Limits**: Free tier UploadThing memiliki limit, upgrade jika perlu
5. **Testing**: Test upload dengan berbagai format file untuk memastikan kompatibilitas

## 💡 Next Steps

Setelah setup selesai:

1. ✅ Test upload gambar dari Generator page
2. ✅ Test upload video dari Generator page
3. ✅ Verifikasi file URLs di UploadThing dashboard
4. 🔄 (Optional) Implementasi gallery untuk manage uploaded assets
5. 🔄 (Optional) Tambahkan user authentication untuk upload security

---

**Need Help?** Refer to:
- [UploadThing Documentation](https://docs.uploadthing.com)
- `README_UPLOADTHING.md` untuk panduan lengkap
- Backend logs di `src/server` untuk debugging

**Happy Uploading! 🎉**
