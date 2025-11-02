import * as React from 'react';
import type { TFunction } from '../../App';

interface CreditTopUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: (amount: number, price: number) => void;
  currentBalance: number;
  t: TFunction;
}

interface CreditPackage {
  credits: number;
  price: number;
  popular?: boolean;
  bonus?: number;
}

const CREDIT_PACKAGES: CreditPackage[] = [
  { credits: 50, price: 75000 },
  { credits: 100, price: 135000, bonus: 10 },
  { credits: 250, price: 300000, bonus: 50, popular: true },
  { credits: 500, price: 525000, bonus: 100 },
  { credits: 1000, price: 900000, bonus: 300 },
];

export const CreditTopUpModal: React.FC<CreditTopUpModalProps> = ({
  isOpen,
  onClose,
  onPurchase,
  currentBalance,
  t
}) => {
  const [selectedPackage, setSelectedPackage] = React.useState<CreditPackage | null>(null);

  if (!isOpen) return null;

  const handlePurchase = () => {
    if (selectedPackage) {
      const totalCredits = selectedPackage.credits + (selectedPackage.bonus || 0);
      onPurchase(totalCredits, selectedPackage.price);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full my-8 animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 p-6">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {t('topUpCredits')}
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {t('currentBalance')}: <span className="font-bold text-blue-600 dark:text-blue-400">{currentBalance}</span> {t('credits')}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Packages Grid */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            {CREDIT_PACKAGES.map((pkg) => {
              const totalCredits = pkg.credits + (pkg.bonus || 0);
              const isSelected = selectedPackage?.credits === pkg.credits;
              
              return (
                <button
                  key={pkg.credits}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`
                    relative p-5 rounded-xl border-2 transition-all duration-200
                    ${isSelected
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg scale-105'
                      : 'border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md'
                    }
                    ${pkg.popular ? 'ring-2 ring-yellow-400 dark:ring-yellow-600' : ''}
                  `}
                >
                  {pkg.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold rounded-full shadow-md">
                      {t('popular')}
                    </div>
                  )}
                  
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                      {totalCredits}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                      {t('credits')}
                    </div>
                    
                    {pkg.bonus && (
                      <div className="mb-2 px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-semibold rounded">
                        +{pkg.bonus} {t('bonus')}
                      </div>
                    )}
                    
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">
                      Rp {pkg.price.toLocaleString('id-ID')}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Rp {Math.round(pkg.price / totalCredits).toLocaleString('id-ID')}/{t('credit')}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Features */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-6 mb-6">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              {t('whatYouGet')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { icon: '✨', text: 'AI-powered carousel generation' },
                { icon: '🖼️', text: 'Image generation for slides' },
                { icon: '🎥', text: 'Video background creation' },
                { icon: '💬', text: 'Caption & thread generation' },
                { icon: '🎨', text: 'Design suggestions' },
                { icon: '♾️', text: 'No expiration - credits never expire' },
              ].map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              {t('cancel')}
            </button>
            <button
              onClick={handlePurchase}
              disabled={!selectedPackage}
              className={`
                flex-1 px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2
                ${selectedPackage
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-500 cursor-not-allowed'
                }
              `}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              {selectedPackage 
                ? `${t('purchase')} - Rp ${selectedPackage.price.toLocaleString('id-ID')}` 
                : t('selectPackage')
              }
            </button>
          </div>

          {/* Note */}
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-4">
            {t('creditNote')} {t('securePayment')}
          </p>
        </div>
      </div>
    </div>
  );
};
