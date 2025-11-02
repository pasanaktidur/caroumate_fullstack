import * as React from 'react';
import type { TFunction } from '../../App';

interface StorageWarningModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearOldCarousels: () => void;
  onDownloadAndClear: () => void;
  carouselCount: number;
  t: TFunction;
}

export const StorageWarningModal: React.FC<StorageWarningModalProps> = ({
  isOpen,
  onClose,
  onClearOldCarousels,
  onDownloadAndClear,
  carouselCount,
  t,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-lg w-full p-6 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {t('storageWarningTitle')}
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {t('storageWarningDescription')}
            </p>
          </div>
        </div>

        {/* Info */}
        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-300">
              {t('storageInfo')}
            </h3>
          </div>
          <ul className="space-y-1 text-xs text-blue-800 dark:text-blue-400">
            <li>• {t('storageInfoCarousels', { count: carouselCount })}</li>
            <li>• {t('storageInfoImages')}</li>
            <li>• {t('storageInfoLimit')}</li>
          </ul>
        </div>

        {/* Solutions */}
        <div className="space-y-3 mb-6">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
            {t('storageSolutions')}
          </h3>
          
          {/* Option 1: Clear Old Carousels */}
          <button
            onClick={onClearOldCarousels}
            className="w-full p-4 text-left bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors border border-gray-200 dark:border-gray-600"
          >
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-gray-600 dark:text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {t('storageClearOld')}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {t('storageClearOldDesc')}
                </p>
              </div>
            </div>
          </button>

          {/* Option 2: Download & Clear */}
          <button
            onClick={onDownloadAndClear}
            className="w-full p-4 text-left bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors border border-blue-200 dark:border-blue-800"
          >
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              <div>
                <p className="text-sm font-medium text-gray-900 dark:text-white">
                  {t('storageDownloadAndClear')}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {t('storageDownloadAndClearDesc')}
                </p>
              </div>
            </div>
          </button>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            {t('cancel')}
          </button>
        </div>
      </div>
    </div>
  );
};
