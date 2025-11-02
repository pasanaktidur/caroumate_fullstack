# UploadThing Integration Guide

## 🎉 Setup Complete!

Integrasi UploadThing telah berhasil ditambahkan ke proyek CarouMate Anda!

## 📦 Yang Sudah Diinstall

### Frontend (Vite + React)
- `uploadthing` - Core library
- `@uploadthing/react` - React hooks dan helpers

### Backend (Express)
- `uploadthing` - Server-side package (perlu diinstall manual di `src/server`)

## 🔑 Konfigurasi

### 1. Dapatkan API Key dari UploadThing

1. Kunjungi [https://uploadthing.com/dashboard](https://uploadthing.com/dashboard)
2. Buat akun atau login
3. Buat aplikasi baru
4. Salin **Token** dari tab "API Keys"

### 2. Update Environment Variables

Edit file `.env` di root project dan tambahkan token Anda:

```env
UPLOADTHING_TOKEN=your-uploadthing-token-here
```

### 3. Install Dependencies di Backend

Jalankan di folder `src/server`:

```bash
cd src/server
npm install uploadthing
```

atau jika menggunakan yarn:

```bash
cd src/server
yarn add uploadthing
```

## 🚀 Cara Menggunakan

### Upload Endpoints yang Tersedia

Backend sudah dikonfigurasi dengan 4 endpoints:

1. **imageUploader** - Upload gambar (max 4MB, 1 file)
2. **videoUploader** - Upload video (max 16MB, 1 file)
3. **mediaUploader** - Upload gambar atau video (max 5 gambar + 2 video)
4. **carouselAssets** - Upload assets untuk carousel (max 10 gambar + 5 video)

### Contoh Penggunaan: UploadButton Component

```tsx
import { UploadButton } from './components/UploadButton';

function MyComponent() {
  const handleUploadComplete = (files) => {
    console.log('Files uploaded:', files);
    // files = [{ url: 'https://...', name: 'file.png' }]
  };

  return (
    <UploadButton
      endpoint="imageUploader"
      onUploadComplete={handleUploadComplete}
      onUploadError={(error) => console.error(error)}
      className="my-custom-class"
    >
      Upload Image
    </UploadButton>
  );
}
```

### Contoh Penggunaan: UploadDropzone Component

```tsx
import { UploadDropzone } from './components/UploadDropzone';

function MyComponent() {
  const handleUploadComplete = (files) => {
    console.log('Files uploaded:', files);
  };

  return (
    <UploadDropzone
      endpoint="carouselAssets"
      onUploadComplete={handleUploadComplete}
      onUploadError={(error) => console.error(error)}
      multiple={true}
      maxFiles={5}
    />
  );
}
```

### Contoh Penggunaan: FileUploadModal Component

```tsx
import { FileUploadModal } from './components/FileUploadModal';

function MyComponent() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleFileUploaded = (url) => {
    console.log('File URL:', url);
    // Gunakan URL untuk background slide, dll
  };

  return (
    <>
      <button onClick={() => setIsModalOpen(true)}>
        Open Upload Modal
      </button>

      <FileUploadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onFileUploaded={handleFileUploaded}
        endpoint="carouselAssets"
        title="Upload Carousel Asset"
        description="Upload image or video for your carousel background"
      />
    </>
  );
}
```

### Direct Upload dengan useUploadThing Hook

```tsx
import { useUploadThing } from './lib/uploadthing';

function MyComponent() {
  const { startUpload, isUploading } = useUploadThing('imageUploader', {
    onClientUploadComplete: (res) => {
      console.log('Upload complete:', res);
    },
    onUploadError: (error) => {
      console.error('Upload error:', error);
    },
  });

  const handleFileChange = async (e) => {
    const files = Array.from(e.target.files);
    await startUpload(files);
  };

  return (
    <input
      type="file"
      onChange={handleFileChange}
      disabled={isUploading}
    />
  );
}
```

## 🔧 Kustomisasi Backend Endpoints

Edit `src/server/uploadthing.js` untuk mengubah konfigurasi:

```javascript
const uploadRouter = {
  imageUploader: f({
    image: { 
      maxFileSize: "8MB",  // Ubah size limit
      maxFileCount: 5,      // Ubah jumlah file
    },
  })
  .middleware(async ({ req, res }) => {
    // Tambahkan authentication check di sini
    // const userId = await getAuthUser(req);
    // return { userId };
  })
  .onUploadComplete(async ({ metadata, file }) => {
    console.log("Upload complete:", file.url);
    // Simpan ke database jika perlu
    return { url: file.url };
  }),
};
```

## 📡 API Routes

Backend endpoint: `http://localhost:3001/api/uploadthing`

Frontend akan otomatis terhubung ke endpoint ini melalui konfigurasi di `src/lib/uploadthing.ts`.

## 🎨 Integrasi dengan Generator Component

Untuk mengintegrasikan upload ke Generator component Anda:

1. Import FileUploadModal di `Generator.tsx`
2. Tambahkan state untuk modal
3. Gunakan uploaded URL sebagai `backgroundImage` untuk slide

Contoh singkat:

```tsx
// Di Generator.tsx
import { FileUploadModal } from './FileUploadModal';

// Tambahkan state
const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

// Handler
const handleFileUploaded = (url: string) => {
  if (selectedSlideId) {
    onUpdateSlide(selectedSlideId, { backgroundImage: url });
  }
};

// Di JSX
<button onClick={() => setIsUploadModalOpen(true)}>
  Upload dari Storage
</button>

<FileUploadModal
  isOpen={isUploadModalOpen}
  onClose={() => setIsUploadModalOpen(false)}
  onFileUploaded={handleFileUploaded}
  endpoint="carouselAssets"
/>
```

## 🔒 Security Best Practices

1. **Authentication**: Tambahkan middleware untuk verifikasi user di `uploadRouter`
2. **File Validation**: Backend secara otomatis validasi file type dan size
3. **Rate Limiting**: Pertimbangkan menambahkan rate limiting di Express
4. **CORS**: Sudah dikonfigurasi, sesuaikan origin jika perlu

## 🐛 Troubleshooting

### Error: "Token is required"
- Pastikan `UPLOADTHING_TOKEN` sudah diset di `.env`
- Restart backend server setelah menambahkan token

### Error: "Failed to fetch"
- Pastikan backend server berjalan di port 3001
- Cek CORS configuration
- Verifikasi URL di `src/lib/uploadthing.ts`

### Upload Gagal
- Cek ukuran file tidak melebihi limit
- Verifikasi format file sesuai endpoint
- Lihat console log untuk error detail

## 📚 Resources

- [UploadThing Documentation](https://docs.uploadthing.com)
- [Express Adapter Guide](https://docs.uploadthing.com/backend-adapters/express)
- [React Hooks API](https://docs.uploadthing.com/api-reference/react)

## 💡 Tips

1. Gunakan `carouselAssets` endpoint untuk upload background carousel
2. Implementasikan loading states untuk UX yang lebih baik
3. Tambahkan preview image sebelum upload
4. Consider adding image compression di client-side untuk file besar
5. Backup files ke storage lain jika critical

---

**Happy Coding! 🎉**

Jika ada pertanyaan atau issue, silakan buat issue di repository atau hubungi tim development.
