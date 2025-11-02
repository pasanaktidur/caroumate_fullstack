import * as React from 'react';
import type { TFunction } from '../../App';
import { CreditOperationType } from '../../types';
import { CREDIT_PRICING } from '../lib/constants';

interface InsufficientCreditsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTopUp: () => void;
  requiredCredits: number;
  currentCredits: number;
  operationType: CreditOperationType;
  t: TFunction;
}

export const InsufficientCreditsModal: React.FC<InsufficientCreditsModalProps> = ({
  isOpen,
  onClose,
  onTopUp,
  requiredCredits,
  currentCredits,
  operationType,
  t
}) => {
  if (!isOpen) return null;

  const deficit = requiredCredits - currentCredits;

  const getOperationName = (type: CreditOperationType): string => {
    const names: Record<CreditOperationType, string> = {
      generate_carousel: 'Generate Carousel',
      generate_image: 'Generate Image',
      generate_video: 'Generate Video',
      generate_all_images: 'Generate All Images',
      regenerate_content: 'Regenerate Content',
      generate_caption: 'Generate Caption',
      generate_thread: 'Generate Thread',
      edit_image: 'Edit Image',
      design_suggestion: 'Design Suggestion',
      top_up: 'Top Up',
      refund: 'Refund'
    };
    return names[type] || type;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-200">
        {/* Warning Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center">
            <svg 
              className="w-8 h-8 text-red-600 dark:text-red-400" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path 
                fillRule="evenodd" 
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" 
                clipRule="evenodd" 
              />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-2">
          {t('insufficientCredits')}
        </h2>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 text-center mb-6">
          {t('insufficientCreditsDesc')}
        </p>

        {/* Credit Info */}
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4 mb-6 space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">{t('operation')}:</span>
            <span className="font-semibold text-gray-900 dark:text-white">
              {getOperationName(operationType)}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">{t('required')}:</span>
            <span className="font-bold text-red-600 dark:text-red-400">
              {requiredCredits} {t('credits')}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600 dark:text-gray-400">{t('yourBalance')}:</span>
            <span className="font-bold text-gray-900 dark:text-white">
              {currentCredits} {t('credits')}
            </span>
          </div>
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('needed')}:</span>
            <span className="font-bold text-lg text-blue-600 dark:text-blue-400">
              +{deficit} {t('credits')}
            </span>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            {t('cancel')}
          </button>
          <button
            onClick={onTopUp}
            className="flex-1 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            {t('topUpCredits')}
          </button>
        </div>
      </div>
    </div>
  );
};
