# UploadThing Cloud Storage Setup Guide

## 🎯 Overview

UploadThing akan digunakan untuk menyimpan generated images/videos di cloud storage, menggantikan base64 data URLs yang memenuhi localStorage.

### **Benefits:**

| Feature | Base64 (Before) | UploadThing (After) |
|---------|----------------|---------------------|
| **Storage Size** | ~2-3 MB per image | ~50 bytes (URL only) |
| **localStorage Usage** | High (5-10 MB limit) | Minimal |
| **Cross-Device** | ❌ No | ✅ Yes |
| **Performance** | Slow (large data) | Fast (CDN) |
| **Persistence** | Temporary | Permanent |

---

## 📦 Installation

Packages sudah terinstall:
- ✅ `uploadthing` - Core library
- ✅ `@uploadthing/react` - React hooks

---

## 🔑 Setup UploadThing Account

### Step 1: Create Account

1. Visit [https://uploadthing.com](https://uploadthing.com)
2. Sign up with GitHub or email
3. Verify your email

### Step 2: Create App

1. Click **"New App"** in dashboard
2. App Name: **CarouMate** (or your choice)
3. Select plan: **Free** (50 GB/month)
4. Click **"Create"**

### Step 3: Get API Token

1. Go to **"API Keys"** tab
2. Click **"Create API Key"**
3. Name: `CarouMate Production`
4. Copy the **Secret Token** (starts with `sk_live_...`)

### Step 4: Add Token to .env.local

```env
VITE_UPLOADTHING_TOKEN=sk_live_your_token_here
```

⚠️ **Important:** 
- Restart dev server after adding token
- Never commit `.env.local` to git
- Keep token secret!

---

## 🔧 How It Works

### **Automatic Cloud Upload Flow:**

```
User generates image
        ↓
Gemini AI returns base64
        ↓
Check if UploadThing configured
        ├─ Yes → Upload to cloud
        │   ├─ Success → Return cloud URL ✅
        │   └─ Fail → Return base64 (fallback)
        └─ No → Return base64 (fallback)
```

### **Storage Comparison:**

**Before (Base64):**
```typescript
backgroundImage: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..." 
// Size: ~2,500,000 characters
```

**After (Cloud URL):**
```typescript
backgroundImage: "https://utfs.io/f/abc123xyz.png"
// Size: ~40 characters
```

**Savings: 99.998% smaller!** 🎉

---

## 🚀 Usage

### **Option A: Automatic (Recommended)**

Already integrated in `geminiService.ts`:

```typescript
// When generating images
const imageUrl = await generateImage(prompt, aspectRatio, settings);
// Returns cloud URL if UploadThing configured
// Falls back to base64 if not configured or upload fails
```

**No code changes needed!** Just add token to `.env.local`

### **Option B: Manual Upload**

```typescript
import { uploadToCloud } from './services/uploadthingService';

// Upload existing base64 image
const base64Data = "data:image/png;base64,...";
const result = await uploadToCloud(base64Data, 'my-image.png');

if (result.success) {
  console.log('Uploaded:', result.url);
  // Use result.url as backgroundImage
} else {
  console.error('Upload failed:', result.error);
  // Keep using base64
}
```

### **Option C: Batch Upload**

```typescript
import { uploadBatchToCloud } from './services/uploadthingService';

// Upload multiple images at once
const base64Array = [
  "data:image/png;base64,...",
  "data:image/png;base64,...",
  "data:image/png;base64,...",
];

const results = await uploadBatchToCloud(base64Array);
results.forEach((result, index) => {
  if (result.success) {
    console.log(`Image ${index} uploaded:`, result.url);
  }
});
```

---

## 🎨 Integration Points

### **1. Image Generation (Auto)**
✅ Already integrated in:
- `generateImage()` - Single image generation
- Magic Create - All slides images

### **2. Video Generation (Manual - TODO)**
```typescript
// In generateVideo() function
const videoUrl = await generateVideo(prompt, aspectRatio, settings);
// After getting base64, upload to cloud
const uploadResult = await uploadToCloud(videoUrl);
if (uploadResult.success) {
  return uploadResult.url;
}
```

### **3. User Upload (Manual - TODO)**
```typescript
// When user uploads their own image
const handleFileUpload = async (file: File) => {
  const reader = new FileReader();
  reader.onload = async () => {
    const base64 = reader.result as string;
    const result = await uploadToCloud(base64, file.name);
    if (result.success) {
      updateSlideBackground(result.url);
    }
  };
  reader.readAsDataURL(file);
};
```

---

## 📊 File Size Limits

| File Type | Max Size (Free Plan) |
|-----------|---------------------|
| Images | 4 MB per file |
| Videos | 16 MB per file |
| Total Storage | 50 GB/month |
| Total Uploads | 1000 files/month |

**Current Gemini Output:**
- Images: ~500 KB - 2 MB ✅
- Videos: ~5-15 MB ✅

---

## 🔒 Security & Best Practices

### **1. Environment Variables**
```env
# ✅ Good
VITE_UPLOADTHING_TOKEN=sk_live_abc123

# ❌ Bad - Don't commit!
# Hardcoded token in code
```

### **2. Error Handling**
```typescript
// ✅ Good - Always have fallback
const result = await uploadToCloud(base64);
const imageUrl = result.success ? result.url : base64;

// ❌ Bad - No fallback
const imageUrl = await uploadToCloud(base64);
// What if it fails?
```

### **3. Rate Limiting**
```typescript
// ✅ Good - Batch with delays
const results = await uploadBatchToCloud(images);

// ❌ Bad - Upload 50 images at once
await Promise.all(images.map(uploadToCloud));
```

---

## 🐛 Troubleshooting

### **Error: "UploadThing not configured"**

**Cause:** Token not set or invalid

**Solution:**
1. Check `.env.local` has `VITE_UPLOADTHING_TOKEN`
2. Token should start with `sk_live_` or `sk_test_`
3. Restart dev server after adding token

```bash
# Stop server (Ctrl+C)
npm run dev
```

### **Error: "Upload failed: 401 Unauthorized"**

**Cause:** Invalid API token

**Solution:**
1. Go to UploadThing dashboard
2. Regenerate API key
3. Update `.env.local`
4. Restart server

### **Error: "File too large"**

**Cause:** Image/video exceeds size limit

**Solution:**
1. Check file size before upload
2. Compress images if needed
3. For videos, use lower quality settings

### **Images Still Base64 (Not Uploading)**

**Cause:** Token not configured or upload silently failing

**Solution:**
1. Check browser console for errors
2. Verify `isUploadThingConfigured()` returns `true`
3. Add debug logs:

```typescript
console.log('UploadThing configured:', isUploadThingConfigured());
const result = await uploadToCloud(base64);
console.log('Upload result:', result);
```

---

## 📈 Monitoring Usage

### **Check Usage in Dashboard**

1. Go to [https://uploadthing.com/dashboard](https://uploadthing.com/dashboard)
2. View:
   - Total uploads (count)
   - Storage used (GB)
   - Bandwidth used
   - Files list

### **Programmatic Check**

```typescript
import { calculateStorageSavings } from './services/uploadthingService';

const base64Image = "data:image/png;base64,...";
const savings = calculateStorageSavings(base64Image);
console.log(`Storage savings: ${(savings / 1024 / 1024).toFixed(2)} MB`);
```

---

## 🔄 Migration Strategy

### **Phase 1: New Images Only** ✅ (Current)
- New generated images → Upload to cloud
- Existing base64 → Keep as is
- **No breaking changes**

### **Phase 2: Migrate Existing** (Optional - Future)
```typescript
// Migrate old carousels to cloud
const migrateCarousel = async (carousel: Carousel) => {
  for (const slide of carousel.slides) {
    if (slide.backgroundImage?.startsWith('data:')) {
      const result = await uploadToCloud(slide.backgroundImage);
      if (result.success) {
        slide.backgroundImage = result.url;
      }
    }
  }
  return carousel;
};
```

### **Phase 3: Optimize Storage** (Future)
- Automatic cleanup of old uploads
- Image compression before upload
- CDN optimization

---

## 💰 Cost Estimation

### **Free Tier:**
- ✅ 50 GB storage/month
- ✅ 1000 files/month
- ✅ Sufficient for ~500 carousels with images

### **When to Upgrade:**

**Paid Plan ($20/month):**
- 500 GB storage
- Unlimited files
- Better bandwidth
- **Recommended when:** 
  - More than 100 users/month
  - Heavy video usage
  - Need faster CDN

---

## 🎯 Next Steps

1. **✅ Setup UploadThing account**
2. **✅ Add token to `.env.local`**
3. **✅ Restart dev server**
4. **✅ Test image generation**
5. **✅ Verify cloud URLs in console**
6. **Optional: Integrate video upload**
7. **Optional: Add user file upload**

---

## 📚 Resources

- [UploadThing Docs](https://docs.uploadthing.com)
- [API Reference](https://docs.uploadthing.com/api-reference)
- [React Integration](https://docs.uploadthing.com/getting-started/appdir)
- [Pricing](https://uploadthing.com/pricing)

---

## ✅ Checklist

Before deploying to production:

- [ ] UploadThing account created
- [ ] API token generated
- [ ] Token added to `.env.local`
- [ ] Token added to production env vars
- [ ] Tested image generation with cloud upload
- [ ] Verified cloud URLs in browser
- [ ] Checked UploadThing dashboard
- [ ] Set up usage alerts (optional)
- [ ] Added error monitoring (optional)

---

**Happy Cloud Storage! ☁️🚀**

Need help? Check the troubleshooting section or contact UploadThing support.
