import * as React from 'react';
import { useClerk } from '@clerk/clerk-react';
import type { UserProfile, Language } from '../types';
import type { TFunction } from '../App';
import { SparklesIcon, MoonIcon, SunIcon } from './icons';
import { CreditDisplay } from './CreditDisplay';
import { ProfileDropdown } from './ProfileDropdown';

export const Header: React.FC<{
    user: UserProfile | null;
    onLogout: () => void;
    onDashboard: () => void;
    onOpenSettings: () => void;
    onOpenCredits: () => void;
    onOpenVoucher: () => void;
    language: Language;
    onLanguageChange: () => void;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    t: TFunction;
}> = ({ user, onLogout, onDashboard, onOpenSettings, onOpenCredits, onOpenVoucher, language, onLanguageChange, theme, onToggleTheme, t }) => {
    const { signOut } = useClerk();
    
    const handleSignOut = async () => {
        await signOut();
        onLogout();
    };
    
    return (
        <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-sm dark:shadow-gray-700/[.5] sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-2 cursor-pointer" onClick={onDashboard}>
                        <SparklesIcon className="w-6 h-6 sm:w-7 sm:h-7 text-primary-600" />
                        <h1 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-200">CarouMate</h1>
                    </div>
                    {user && (
                        <div className="flex items-center space-x-1 sm:space-x-4">
                            <CreditDisplay credits={user.credits || 0} onClick={onOpenCredits} t={t} />
                            <span className="text-gray-600 dark:text-gray-400 hidden md:block">{t('welcome', { name: user.name.split(' ')[0] })}</span>
                            <button
                                onClick={onLanguageChange}
                                className="p-2 w-10 text-center text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 transition-colors font-semibold"
                                aria-label={t('languageAriaLabel')}
                            >
                                {language === 'en' ? 'ID' : 'EN'}
                            </button>
                             <button
                                onClick={onToggleTheme}
                                className="p-2 text-gray-500 dark:text-gray-400 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary-500 transition-colors"
                                aria-label={t('toggleThemeAriaLabel')}
                            >
                                {theme === 'light' ? <MoonIcon className="w-5 h-5" /> : <SunIcon className="w-5 h-5" />}
                            </button>
                            <ProfileDropdown
                                user={user}
                                onSettings={onOpenSettings}
                                onTopUp={onOpenCredits}
                                onVoucher={onOpenVoucher}
                                onLogout={handleSignOut}
                                t={t}
                            />
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};