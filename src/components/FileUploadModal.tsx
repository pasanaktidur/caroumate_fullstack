import * as React from 'react';
import { UploadButton } from './UploadButton';
import { UploadDropzone } from './UploadDropzone';

interface FileUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFileUploaded: (url: string) => void;
  endpoint: 'imageUploader' | 'videoUploader' | 'mediaUploader' | 'carouselAssets';
  title?: string;
  description?: string;
}

export function FileUploadModal({
  isOpen,
  onClose,
  onFileUploaded,
  endpoint,
  title = 'Upload File',
  description = 'Upload your file to use in carousel',
}: FileUploadModalProps) {
  const [uploadedFiles, setUploadedFiles] = React.useState<{ url: string; name: string }[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  if (!isOpen) return null;

  const handleUploadComplete = (files: { url: string; name: string }[]) => {
    setUploadedFiles(files);
    setError(null);
    if (files.length > 0) {
      onFileUploaded(files[0].url);
      setTimeout(() => {
        onClose();
        setUploadedFiles([]);
      }, 1500);
    }
  };

  const handleUploadError = (error: Error) => {
    setError(error.message);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h2>
            {description && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{description}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          >
            <svg
              className="w-6 h-6 text-gray-500 dark:text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* Upload Dropzone */}
          <UploadDropzone
            endpoint={endpoint}
            onUploadComplete={handleUploadComplete}
            onUploadError={handleUploadError}
            multiple={false}
            maxFiles={1}
          />

          {/* Error Message */}
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Success Message */}
          {uploadedFiles.length > 0 && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <p className="text-sm font-medium text-green-600 dark:text-green-400 mb-2">
                ✓ File uploaded successfully!
              </p>
              {uploadedFiles.map((file, index) => (
                <div key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                  <span className="font-mono truncate">{file.name}</span>
                </div>
              ))}
            </div>
          )}

          {/* Alternative: Upload Button */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
            <span className="text-xs text-gray-500 dark:text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700" />
          </div>

          <UploadButton
            endpoint={endpoint}
            onUploadComplete={handleUploadComplete}
            onUploadError={handleUploadError}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Browse Files
          </UploadButton>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
            <svg
              className="w-4 h-4 mt-0.5 flex-shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <div>
              <p className="font-medium mb-1">Supported formats:</p>
              <p>
                {endpoint === 'imageUploader' && 'Images up to 4MB (PNG, JPG, GIF, WebP)'}
                {endpoint === 'videoUploader' && 'Videos up to 16MB (MP4, WebM, MOV)'}
                {endpoint === 'mediaUploader' && 'Images (4MB) and Videos (16MB)'}
                {endpoint === 'carouselAssets' && 'Images (8MB) and Videos (32MB)'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
