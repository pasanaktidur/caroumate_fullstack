import * as React from 'react';
import { useUploadThing } from '../lib/uploadthing';

interface UploadButtonProps {
  endpoint: 'imageUploader' | 'videoUploader' | 'mediaUploader' | 'carouselAssets';
  onUploadComplete?: (files: { url: string; name: string }[]) => void;
  onUploadError?: (error: Error) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  className?: string;
  children?: React.ReactNode;
}

export function UploadButton({
  endpoint,
  onUploadComplete,
  onUploadError,
  accept,
  multiple = false,
  maxFiles = 1,
  className = '',
  children,
}: UploadButtonProps) {
  const [isUploading, setIsUploading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const { startUpload } = useUploadThing(endpoint, {
    onClientUploadComplete: (res) => {
      setIsUploading(false);
      if (res && onUploadComplete) {
        const files = res.map((file) => ({
          url: file.url,
          name: file.name,
        }));
        onUploadComplete(files);
      }
    },
    onUploadError: (error) => {
      setIsUploading(false);
      if (onUploadError) {
        onUploadError(error);
      }
    },
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileArray = Array.from(files);
    if (fileArray.length > maxFiles) {
      if (onUploadError) {
        onUploadError(new Error(`Maximum ${maxFiles} file(s) allowed`));
      }
      return;
    }

    setIsUploading(true);
    try {
      await startUpload(fileArray);
    } catch (error) {
      setIsUploading(false);
      if (onUploadError && error instanceof Error) {
        onUploadError(error);
      }
    }

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
        className="hidden"
        disabled={isUploading}
      />
      <button
        onClick={handleClick}
        disabled={isUploading}
        className={`${className} ${
          isUploading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        }`}
      >
        {isUploading ? 'Uploading...' : children || 'Upload File'}
      </button>
    </>
  );
}
