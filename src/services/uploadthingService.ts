// UploadThing Service for image/video cloud storage
// This service handles uploading base64 data to UploadThing cloud storage

const UPLOADTHING_API_KEY = import.meta.env.VITE_UPLOADTHING_TOKEN;
const UPLOADTHING_APP_ID = 'caroumate'; // Change this to your app ID

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Check if UploadThing is configured
 */
export const isUploadThingConfigured = (): boolean => {
  return !!UPLOADTHING_API_KEY && UPLOADTHING_API_KEY !== 'your-uploadthing-token-here';
};

/**
 * Convert base64 data URL to Blob
 */
const base64ToBlob = (base64Data: string): Blob => {
  const [header, data] = base64Data.split(',');
  const mimeMatch = header.match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  
  const byteCharacters = atob(data);
  const byteNumbers = new Array(byteCharacters.length);
  
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mime });
};

/**
 * Upload base64 image/video to UploadThing
 * @param base64Data - Base64 data URL (data:image/png;base64,...)
 * @param filename - Optional filename
 * @returns Upload result with cloud URL
 */
export const uploadToCloud = async (
  base64Data: string,
  filename?: string
): Promise<UploadResult> => {
  if (!isUploadThingConfigured()) {
    console.warn('UploadThing not configured. Keeping base64 data.');
    return {
      success: false,
      error: 'UploadThing not configured',
    };
  }

  try {
    // Convert base64 to Blob
    const blob = base64ToBlob(base64Data);
    
    // Determine file type
    const isVideo = base64Data.startsWith('data:video');
    const extension = isVideo ? 'mp4' : 'png';
    const finalFilename = filename || `carousel-${Date.now()}.${extension}`;
    
    // Create File object
    const file = new File([blob], finalFilename, { type: blob.type });
    
    // Create FormData
    const formData = new FormData();
    formData.append('file', file);
    
    // Upload to UploadThing
    // Note: You'll need to set up an API endpoint for this
    // For now, we'll use the UTApi directly
    const response = await fetch('https://uploadthing.com/api/uploadFiles', {
      method: 'POST',
      headers: {
        'X-Uploadthing-Api-Key': UPLOADTHING_API_KEY,
        'X-Uploadthing-Version': '6.0.0',
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const result = await response.json();
    
    return {
      success: true,
      url: result.data.url,
    };
  } catch (error: any) {
    console.error('UploadThing upload error:', error);
    return {
      success: false,
      error: error.message || 'Upload failed',
    };
  }
};

/**
 * Batch upload multiple images to cloud
 * @param base64Array - Array of base64 data URLs
 * @returns Array of upload results
 */
export const uploadBatchToCloud = async (
  base64Array: string[]
): Promise<UploadResult[]> => {
  if (!isUploadThingConfigured()) {
    return base64Array.map(() => ({
      success: false,
      error: 'UploadThing not configured',
    }));
  }

  // Upload in parallel (max 3 at a time to avoid rate limits)
  const results: UploadResult[] = [];
  const chunkSize = 3;
  
  for (let i = 0; i < base64Array.length; i += chunkSize) {
    const chunk = base64Array.slice(i, i + chunkSize);
    const chunkResults = await Promise.all(
      chunk.map((base64, index) => 
        uploadToCloud(base64, `carousel-${Date.now()}-${i + index}.png`)
      )
    );
    results.push(...chunkResults);
  }
  
  return results;
};

/**
 * Check if a URL is a cloud URL (not base64)
 */
export const isCloudUrl = (url: string | undefined): boolean => {
  if (!url) return false;
  return url.startsWith('http://') || url.startsWith('https://');
};

/**
 * Get storage savings by using cloud URLs
 * @param base64Data - Base64 data URL
 * @returns Size in bytes
 */
export const calculateStorageSavings = (base64Data: string): number => {
  // Base64 size
  const base64Size = base64Data.length;
  
  // Cloud URL size (typical UploadThing URL)
  const cloudUrlSize = 'https://uploadthing.com/f/abc123.png'.length;
  
  // Savings
  return base64Size - cloudUrlSize;
};

export default {
  isUploadThingConfigured,
  uploadToCloud,
  uploadBatchToCloud,
  isCloudUrl,
  calculateStorageSavings,
};
