import * as React from 'react';
import { SignInButton, SignUpButton, SignOutButton, useUser } from '@clerk/clerk-react';
import type { TFunction } from '../App';

export const ClerkSignUpButton: React.FC<{ t: TFunction }> = ({ t }) => {
    return (
        <SignUpButton mode="modal">
            <button className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg transition-all shadow-md hover:shadow-lg">
                {t('signUp')}
            </button>
        </SignUpButton>
    );
};

export const ClerkSignInButton: React.FC<{ t: TFunction }> = ({ t }) => {
    return (
        <SignInButton mode="modal">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                {t('signIn')}
            </button>
        </SignInButton>
    );
};

export const ClerkSignUpHeroButton: React.FC<{ t: TFunction }> = ({ t }) => {
    return (
        <SignUpButton mode="modal">
            <button className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 dark:ring-offset-gray-950 focus:ring-cyan-500 shadow-lg shadow-cyan-600/40 hover:shadow-xl hover:shadow-cyan-500/40 transform hover:-translate-y-1 transition-all duration-300">
                {t('loginButton')}
            </button>
        </SignUpButton>
    );
};

export const ClerkSignOutButton: React.FC<{ onSignOut: () => void }> = ({ onSignOut }) => {
    return (
        <SignOutButton>
            <button
                onClick={onSignOut}
                className="block w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
            >
                Sign Out
            </button>
        </SignOutButton>
    );
};
