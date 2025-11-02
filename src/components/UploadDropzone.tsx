import * as React from 'react';
import { useUploadThing } from '../lib/uploadthing';

interface UploadDropzoneProps {
  endpoint: 'imageUploader' | 'videoUploader' | 'mediaUploader' | 'carouselAssets';
  onUploadComplete?: (files: { url: string; name: string }[]) => void;
  onUploadError?: (error: Error) => void;
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  className?: string;
}

export function UploadDropzone({
  endpoint,
  onUploadComplete,
  onUploadError,
  accept = 'image/*,video/*',
  multiple = false,
  maxFiles = 1,
  className = '',
}: UploadDropzoneProps) {
  const [isUploading, setIsUploading] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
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

  const handleFiles = async (files: FileList | null) => {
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

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  };

  return (
    <div
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      className={`
        ${className}
        relative flex flex-col items-center justify-center
        border-2 border-dashed rounded-xl p-8 cursor-pointer
        transition-all duration-200
        ${
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
            : 'border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600'
        }
        ${isUploading ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileChange}
        className="hidden"
        disabled={isUploading}
      />
      
      <div className="flex flex-col items-center gap-3 text-center">
        {isUploading ? (
          <>
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Uploading...
            </p>
          </>
        ) : (
          <>
            <svg
              className="w-12 h-12 text-gray-400 dark:text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <div>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Drop files here or click to browse
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                {multiple ? `Up to ${maxFiles} files` : 'Single file only'}
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
