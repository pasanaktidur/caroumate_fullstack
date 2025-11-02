import * as React from 'react';
import { useUser } from '@clerk/clerk-react';
import type { AppView, UserProfile, Carousel, SlideData, DesignPreferences, AppSettings } from './types';
import { AIModel, CreditOperationType } from './types';
import html2canvas from 'html2canvas';
import JSZip from 'jszip';
import { 
    generateCarouselContent, getAiAssistance, generateCaption, generateImage, 
    regenerateSlideContent, generateThreadFromCarousel, generateVideo, editImage, getDesignSuggestion 
} from './src/services/geminiService';

import { translations } from './src/lib/translations';
import { SETTINGS_STORAGE_KEY, USER_STORAGE_KEY, HISTORY_STORAGE_KEY, DOWNLOADS_STORAGE_KEY, defaultSettings, DEFAULT_STARTING_CREDITS } from './src/lib/constants';
import { creditManager } from './src/services/creditManager';
import { supabaseService } from './src/services/supabaseService';

import { Header } from './src/components/Header';
import { MobileFooter } from './src/components/MobileFooter';
import { Footer } from './src/components/Footer';
import { LoginScreen } from './src/components/LoginScreen';
import { ProfileSetupModal } from './src/components/ProfileSetupModal';
import { Dashboard } from './src/components/Dashboard';
import { Generator } from './src/components/Generator';
import { SettingsModal } from './src/components/SettingsModal';
import { TutorialScreen } from './src/components/TutorialScreen';
import { AiAssistantModal } from './src/components/AiAssistantModal';
import { CaptionModal } from './src/components/CaptionModal';
import { ThreadModal } from './src/components/ThreadModal';
import { Loader } from './src/components/Loader';
import { CreditTopUpModal } from './src/components/CreditTopUpModal';
import { InsufficientCreditsModal } from './src/components/InsufficientCreditsModal';
import { VoucherModal } from './src/components/VoucherModal';
import { StorageWarningModal } from './src/components/StorageWarningModal';
import { CreditHistoryModal } from './src/components/CreditHistoryModal';
import { TestModal } from './src/components/TestModal';

export type TFunction = (key: string, params?: { [key: string]: any }) => string;

export default function App() {
    const { isSignedIn, user: clerkUser, isLoaded } = useUser();
    
    const [theme, setTheme] = React.useState<'light' | 'dark'>(() => {
        if (typeof window !== 'undefined' && localStorage.getItem('theme')) {
            return localStorage.getItem('theme') as 'light' | 'dark';
        }
        if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        return 'light';
    });
    
    React.useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);
    
    const toggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const [language, setLanguage] = React.useState<keyof typeof translations>('id');
    
    // --- State Initialization ---
    const [user, setUser] = React.useState<UserProfile | null>(null);
    const [view, setView] = React.useState<AppView>('LOGIN');

    const [previousView, setPreviousView] = React.useState<AppView>('DASHBOARD');
    
    const [carouselHistory, setCarouselHistory] = React.useState<Carousel[]>(() => {
        try {
            const savedHistory = localStorage.getItem(HISTORY_STORAGE_KEY);
            return savedHistory ? JSON.parse(savedHistory) : [];
        } catch { return []; }
    });
    
    const [downloadCount, setDownloadCount] = React.useState<number>(() => {
        try {
            const savedCount = localStorage.getItem(DOWNLOADS_STORAGE_KEY);
            return savedCount ? JSON.parse(savedCount) : 0;
        } catch { return 0; }
    });

    const [currentCarousel, setCurrentCarousel] = React.useState<Carousel | null>(null);
    const [selectedSlideId, setSelectedSlideId] = React.useState<string | null>(null);
    const [isGenerating, setIsGenerating] = React.useState(false);
    const [isGeneratingImageForSlide, setIsGeneratingImageForSlide] = React.useState<string | null>(null);
    const [isGeneratingVideoForSlide, setIsGeneratingVideoForSlide] = React.useState<string | null>(null);
    const [isDownloading, setIsDownloading] = React.useState(false);
    const [generationMessage, setGenerationMessage] = React.useState('');
    const [error, setError] = React.useState<string | null>(null);
    const [isAssistantOpen, setIsAssistantOpen] = React.useState(false);
    const [isSettingsOpen, setIsSettingsOpen] = React.useState(false);
    const [isCaptionModalOpen, setIsCaptionModalOpen] = React.useState(false);
    const [isGeneratingCaption, setIsGeneratingCaption] = React.useState(false);
    const [generatedCaption, setGeneratedCaption] = React.useState<string>('');
    const [currentTopic, setCurrentTopic] = React.useState('');
    const [regeneratingPart, setRegeneratingPart] = React.useState<{ slideId: string; part: 'headline' | 'body' } | null>(null);
    const [isThreadModalOpen, setIsThreadModalOpen] = React.useState(false);
    const [isGeneratingThread, setIsGeneratingThread] = React.useState(false);
    const [generatedThread, setGeneratedThread] = React.useState('');
    const [isSuggestingDesign, setIsSuggestingDesign] = React.useState(false);
    
    const [authModal, setAuthModal] = React.useState<'signup' | 'signin' | null>(null);
    const [authError, setAuthError] = React.useState<string | null>(null);
    const [postLoginError, setPostLoginError] = React.useState<string | null>(null);

    // Credit system states
    const [isCreditTopUpOpen, setIsCreditTopUpOpen] = React.useState(false);
    const [isInsufficientCreditsOpen, setIsInsufficientCreditsOpen] = React.useState(false);
    const [insufficientCreditsData, setInsufficientCreditsData] = React.useState<{
        required: number;
        current: number;
        operationType: CreditOperationType;
    } | null>(null);
    const [isVoucherModalOpen, setIsVoucherModalOpen] = React.useState(false);
    const [isCreditHistoryModalOpen, setIsCreditHistoryModalOpen] = React.useState(false);
    const [isStorageWarningOpen, setIsStorageWarningOpen] = React.useState(false);


    const openAuthModal = (modal: 'signup' | 'signin') => {
        setAuthError(null);
        setPostLoginError(null);
        setAuthModal(modal);
    };

    const closeAuthModal = () => {
        setAuthError(null);
        setAuthModal(null);
    };

    // Credit system helper functions
    const checkCredits = (operationType: CreditOperationType, multiplier: number = 1): boolean => {
        if (!clerkUser) return false;
        const hasEnough = creditManager.hasEnoughCredits(clerkUser.id, operationType, multiplier);
        if (!hasEnough) {
            const required = creditManager.getCost(operationType, multiplier);
            const current = creditManager.getBalanceSync(clerkUser.id);
            setInsufficientCreditsData({ required, current, operationType });
            setIsInsufficientCreditsOpen(true);
        }
        return hasEnough;
    };

    const deductCredits = async (operationType: CreditOperationType, description: string, multiplier: number = 1): Promise<boolean> => {
        if (!clerkUser) return false;
        const result = await creditManager.deductCredits(clerkUser.id, operationType, description, multiplier);
        if (result.success && user) {
            setUser({ ...user, credits: result.newBalance });
        }
        return result.success;
    };

    const refundCredits = async (operationType: CreditOperationType, description: string, multiplier: number = 1): Promise<void> => {
        if (!clerkUser) return;
        const cost = creditManager.getCost(operationType, multiplier);
        const result = await creditManager.addCredits(clerkUser.id, cost, CreditOperationType.REFUND, description);
        if (result.success && user) {
            setUser({ ...user, credits: result.newBalance });
        }
    };

    const handlePurchaseCredits = async (amount: number, price: number) => {
        if (!clerkUser) return;
        
        // In real implementation, integrate with payment gateway here
        // For now, just add credits directly
        const result = await creditManager.addCredits(
            clerkUser.id,
            amount,
            CreditOperationType.TOP_UP,
            `Purchased ${amount} credits for $${price}`
        );
        
        if (result.success && user) {
            setUser({ ...user, credits: result.newBalance });
            setIsCreditTopUpOpen(false);
            alert(`Successfully purchased ${amount} credits!`);
        }
    };

    const handleRedeemVoucher = async (code: string): Promise<{ success: boolean; message: string; credits?: number }> => {
        if (!clerkUser || !user) {
            return { success: false, message: 'User not authenticated' };
        }

        // Try Supabase first for voucher redemption
        if (supabaseService.isAvailable()) {
            try {
                const result = await supabaseService.redeemVoucher(clerkUser.id, code);
                if (result.success && result.credits) {
                    // Update local state
                    const newBalance = user.credits + result.credits;
                    setUser({ ...user, credits: newBalance });
                    // Update localStorage cache
                    creditManager.setBalance(clerkUser.id, newBalance);
                }
                return result;
            } catch (error) {
                console.error('Supabase voucher redemption failed:', error);
            }
        }

        // Fallback to local voucher validation
        const validVouchers: Record<string, number> = {
            'WELCOME100': 100,
            'BONUS50': 50,
            'PROMO25': 25,
            'TEST10': 10,
        };

        const upperCode = code.toUpperCase();
        const credits = validVouchers[upperCode];

        if (!credits) {
            return { 
                success: false, 
                message: t('voucherRedeemFailed')
            };
        }

        // Check if voucher already redeemed
        const history = creditManager.getHistory(clerkUser.id);
        const alreadyRedeemed = history.some(
            tx => tx.description.includes(`Voucher: ${upperCode}`)
        );

        if (alreadyRedeemed) {
            return {
                success: false,
                message: 'This voucher has already been redeemed'
            };
        }

        // Add credits
        const result = await creditManager.addCredits(
            clerkUser.id,
            credits,
            CreditOperationType.TOP_UP,
            `Voucher: ${upperCode}`
        );

        if (result.success) {
            setUser({ ...user, credits: result.newBalance });
            return {
                success: true,
                message: t('voucherRedeemSuccess', { credits }),
                credits
            };
        }

        return {
            success: false,
            message: t('voucherRedeemError')
        };
    };

    const [settings, setSettings] = React.useState<AppSettings>(() => {
        try {
            const savedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);
            const parsedSettings = savedSettings ? JSON.parse(savedSettings) : {};
            // Deep merge to ensure brandKit and its nested properties are not lost if not present in saved settings
            return {
                ...defaultSettings,
                ...parsedSettings,
                brandKit: {
                    ...defaultSettings.brandKit,
                    ...(parsedSettings.brandKit || {}),
                    colors: { ...defaultSettings.brandKit!.colors, ...(parsedSettings.brandKit?.colors || {}) },
                    fonts: { ...defaultSettings.brandKit!.fonts, ...(parsedSettings.brandKit?.fonts || {}) },
                    brandingStyle: { ...defaultSettings.brandKit!.brandingStyle, ...(parsedSettings.brandKit?.brandingStyle || {}) },
                }
            };
        } catch (error) {
            console.error("Could not load settings:", error);
            return defaultSettings;
        }
    });

    const handleLanguageChange = () => {
        setLanguage(lang => lang === 'en' ? 'id' : 'en');
    };
    
    const t: TFunction = React.useCallback((key: string, params?: { [key: string]: any }) => {
        let text = (translations[language] as any)[key] || key;
        if (params) {
            Object.keys(params).forEach(pKey => {
                const regex = new RegExp(`{{${pKey}}}`, 'g');
                text = text.replace(regex, String(params[pKey]));
            });
        }
        return text;
    }, [language]);

    // --- Clerk Auth Listener ---
    React.useEffect(() => {
        if (!isLoaded) return;
        
        if (isSignedIn && clerkUser) {
            const initializeUser = async () => {
                // Initialize credits for new user (localStorage)
                creditManager.initializeCredits(clerkUser.id, DEFAULT_STARTING_CREDITS);
                
                // Try to get or create user in Supabase
                if (supabaseService.isAvailable()) {
                    try {
                        await supabaseService.getOrCreateUser(clerkUser.id, {
                            email: clerkUser.primaryEmailAddress?.emailAddress || '',
                            name: clerkUser.fullName || clerkUser.primaryEmailAddress?.emailAddress || 'User',
                            picture: clerkUser.imageUrl || '',
                            niche: [],
                            profileComplete: false,
                        });
                    } catch (error) {
                        console.warn('Failed to create user in Supabase:', error);
                    }
                }
                
                // Get credits balance (async)
                const credits = await creditManager.getBalance(clerkUser.id);
                
                const userProfile: UserProfile = {
                    name: clerkUser.fullName || clerkUser.primaryEmailAddress?.emailAddress || 'User',
                    email: clerkUser.primaryEmailAddress?.emailAddress || '',
                    picture: clerkUser.imageUrl || '',
                    niche: [],
                    profileComplete: false,
                    credits: credits,
                    creditHistory: creditManager.getHistory(clerkUser.id),
                };
                
                // Check if user has completed profile setup
                const savedUserData = localStorage.getItem(USER_STORAGE_KEY + '_' + clerkUser.id);
                if (savedUserData) {
                    const parsedUser = JSON.parse(savedUserData);
                    userProfile.niche = parsedUser.niche || [];
                    userProfile.profileComplete = parsedUser.profileComplete || false;
                }
                
                setUser(userProfile);
                setView(userProfile.profileComplete && userProfile.niche.length > 0 ? 'DASHBOARD' : 'PROFILE_SETUP');
            };
            
            initializeUser();
        } else {
            setUser(null);
            setView('LOGIN');
        }
    }, [isSignedIn, clerkUser, isLoaded]);

    // Update user credits in real-time whenever creditManager changes
    // Note: This effect is intentionally simplified to avoid infinite loops
    // Credit updates are handled directly in deductCredits and addCredits functions

    // --- Data Persistence Effects ---
    React.useEffect(() => {
        const saveHistoryWithAutoTrim = (historyToSave: Carousel[]) => {
            if (historyToSave.length === 0) {
                try {
                    localStorage.setItem(HISTORY_STORAGE_KEY, '[]');
                } catch (e) { console.error("Could not clear carousel history:", e); }
                return;
            }

            // Sanitize history to remove large base64 data before saving.
            const sanitizedHistory = historyToSave.map(carousel => ({
                ...carousel,
                slides: carousel.slides.map(slide => {
                    const newSlide = { ...slide };
                    // Remove video data (always too large)
                    if (newSlide.backgroundImage && newSlide.backgroundImage.startsWith('data:video')) {
                        delete newSlide.backgroundImage;
                    }
                    // Compress large images to thumbnails for history
                    if (newSlide.backgroundImage && newSlide.backgroundImage.startsWith('data:image')) {
                        // Keep full resolution for current carousel only, thumbnail for history
                        if (carousel.id !== currentCarousel?.id) {
                            // Store reference only, not full image
                            newSlide.backgroundImage = 'compressed'; // Placeholder
                        }
                    }
                    return newSlide;
                })
            }));

            try {
                localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(sanitizedHistory));
            } catch (error: any) {
                if (
                    error.name === 'QuotaExceededError' ||
                    (error.code && (error.code === 22 || error.code === 1014)) ||
                    (error.message && error.message.toLowerCase().includes('quota'))
                ) {
                    console.warn(
                        `LocalStorage quota exceeded even after sanitization. History has ${historyToSave.length} items. ` +
                        `Removing the oldest carousel and retrying...`
                    );
                    if (historyToSave.length > 1) {
                        saveHistoryWithAutoTrim(historyToSave.slice(0, -1)); 
                    } else {
                        console.error(
                            "Could not save carousel history: The single most recent carousel is too large to fit in localStorage.",
                            error
                        );
                        // Try to save only the most recent without images
                        try {
                            const minimalHistory = historyToSave.slice(0, 1).map(carousel => ({
                                ...carousel,
                                slides: carousel.slides.map(slide => ({
                                    ...slide,
                                    backgroundImage: undefined // Remove all images
                                }))
                            }));
                            localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(minimalHistory));
                            console.warn('Saved carousel history without images due to size constraints');
                        } catch (e) {
                            setError(t('errorHistoryTooLarge'));
                            setIsStorageWarningOpen(true);
                        }
                    }
                } else {
                    console.error("Could not save carousel history due to an unknown error:", error);
                }
            }
        };

        saveHistoryWithAutoTrim(carouselHistory);
    }, [carouselHistory, t]);
    
    const parseAndDisplayError = React.useCallback((error: any): string => {
        let errorMessage = error.message || t('errorUnknown');

        // Case 1: The error from Gemini API is a JSON string
        if (errorMessage.startsWith('{') && errorMessage.endsWith('}')) {
            try {
                const errorObj = JSON.parse(errorMessage);
                if (errorObj.error) {
                    const { code, message, status, details } = errorObj.error;

                    if (code === 429 || status === "RESOURCE_EXHAUSTED") {
                        const helpLinkDetails = details?.find((d: any) => d['@type'] === 'type.googleapis.com/google.rpc.Help');
                        const helpLink = helpLinkDetails?.links?.[0]?.url;
                        return t('errorQuotaExceeded', {
                            link: helpLink || 'https://ai.google.dev/gemini-api/docs/rate-limits'
                        });
                    }
                    
                    const lowerMessage = message?.toLowerCase() || '';
                    if (code === 400 && (lowerMessage.includes('api key not valid') || lowerMessage.includes('permission denied'))) {
                         return t('errorInvalidApiKey');
                    }
                    
                    return message || errorMessage;
                }
            } catch (e) {
                // Not a valid JSON, fall through to general checks.
            }
        }
        
        // Case 2: For other errors (not JSON), check for common substrings.
        const lowerCaseMessage = errorMessage.toLowerCase();
        
        if (lowerCaseMessage.includes('api key not valid') || lowerCaseMessage.includes('permission denied')) {
            return t('errorInvalidApiKey');
        }

        if (lowerCaseMessage.includes('api key is not configured')) {
            return t('errorApiKeyNotConfigured');
        }
        
        if (errorMessage.includes("AI did not return an image from your prompt.")) {
            return t('errorImageGen');
        }

        return errorMessage;
    }, [t]);

    const handleSaveSettings = (newSettings: AppSettings) => {
        setSettings(newSettings);
        try {
            localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(newSettings));
        } catch (error) {
            console.error("Could not save settings:", error);
        }
        setIsSettingsOpen(false);
    };

    const handleLogout = async () => {
        setCarouselHistory([]);
        setDownloadCount(0);
        setCurrentCarousel(null);
        localStorage.removeItem(HISTORY_STORAGE_KEY);
        localStorage.removeItem(DOWNLOADS_STORAGE_KEY);
    };

    const handleProfileSetup = async (profile: Omit<UserProfile, 'profileComplete'>) => {
        if (!clerkUser) {
            console.error("No active user found for profile setup.");
            return;
        }

        const cleanedProfile = {
            ...profile,
            niche: profile.niche.filter(n => n.trim() !== ''),
        };

        const userProfile: UserProfile = {
            ...cleanedProfile,
            profileComplete: true,
        };

        try {
            localStorage.setItem(
                USER_STORAGE_KEY + '_' + clerkUser.id,
                JSON.stringify(userProfile)
            );
            setUser(userProfile);
            setView('DASHBOARD');
        } catch (error) {
            console.error("Error saving profile:", error);
        }
    };
    
    const goToDashboard = () => {
        if (view === 'LOGIN' || view === 'PROFILE_SETUP') return;
        if (currentCarousel) {
            // Save the latest changes to history before switching views
            setCarouselHistory(prev => {
                const index = prev.findIndex(c => c.id === currentCarousel.id);
                if (index !== -1) {
                    const newHistory = [...prev];
                    newHistory[index] = currentCarousel;
                    return newHistory;
                }
                return prev;
            });
        }
        setCurrentCarousel(null);
        setView('DASHBOARD');
    }

    const startNewCarousel = () => {
        setCurrentCarousel(null);
        setSelectedSlideId(null);
        setView('GENERATOR');
    };

    const handleEditCarousel = (carouselId: string) => {
        const carouselToEdit = carouselHistory.find(c => c.id === carouselId);
        if (carouselToEdit) {
            setCurrentCarousel(carouselToEdit);
            setCurrentTopic(carouselToEdit.title);
            setSelectedSlideId(carouselToEdit.slides[0]?.id || null);
            setView('GENERATOR');
        }
    };
    
    const handleDeleteCarousel = (carouselId: string) => {
        if (window.confirm(t('deleteCarouselConfirm'))) {
            setCarouselHistory(prev => prev.filter(c => c.id !== carouselId));
        }
    };

    const handleClearHistory = () => {
        if (window.confirm(t('clearHistoryConfirm'))) {
            setCarouselHistory([]);
        }
    };
    
    const executeImageGenerationForAllSlides = async (carousel: Carousel, settings: AppSettings, shouldDeductCredits: boolean = false): Promise<Carousel> => {
        let updatedCarousel = carousel;
        const slideCount = carousel.slides.length;
        let creditsDeducted = false;

        try {
            // Deduct credits if needed (for Magic Create)
            if (shouldDeductCredits && clerkUser) {
                // Check credits first
                if (!checkCredits(CreditOperationType.GENERATE_ALL_IMAGES, slideCount)) {
                    throw new Error('Insufficient credits for image generation');
                }
                
                // Deduct credits
                if (!await deductCredits(CreditOperationType.GENERATE_ALL_IMAGES, `Generated ${slideCount} images for: ${carousel.title}`, slideCount)) {
                    throw new Error('Failed to deduct credits');
                }
                creditsDeducted = true;
            }

            for (let i = 0; i < carousel.slides.length; i++) {
                const slide = carousel.slides[i];
                setGenerationMessage(t('generatingImageMessage', { current: i + 1, total: carousel.slides.length }));
                setIsGeneratingImageForSlide(slide.id);
                try {
                    const imageUrl = await generateImage(slide.visual_prompt, carousel.preferences.aspectRatio, settings);
                    // Create new slides array with the new image
                    const newSlides = updatedCarousel.slides.map(s => s.id === slide.id ? { ...s, backgroundImage: imageUrl } : s);
                    // Update the local carousel variable for the next iteration
                    updatedCarousel = { ...updatedCarousel, slides: newSlides };
                    // Update the state to reflect changes in the UI
                    setCurrentCarousel(updatedCarousel);
                } catch (imageErr) {
                    console.error(`Failed to generate image for slide ${i + 1}:`, imageErr);
                    // If any image fails and we deducted credits, refund them
                    if (shouldDeductCredits && creditsDeducted && clerkUser) {
                        await refundCredits(CreditOperationType.GENERATE_ALL_IMAGES, `Refund for failed image ${i + 1}`, slideCount);
                        creditsDeducted = false; // Prevent double refund
                    }
                    throw imageErr; // Re-throw to stop the process
                }
            }
        } catch (error) {
            // If we deducted credits and something failed, refund
            if (shouldDeductCredits && creditsDeducted && clerkUser) {
                await refundCredits(CreditOperationType.GENERATE_ALL_IMAGES, `Refund for failed bulk image generation`, slideCount);
            }
            throw error;
        }
        
        return updatedCarousel;
    };


    const handleGenerateCarousel = React.useCallback(async (topic: string, niche: string, preferences: DesignPreferences, magicCreate: boolean) => {
        if (!user || !clerkUser) return;

        // Check credits before proceeding
        if (!checkCredits(CreditOperationType.GENERATE_CAROUSEL)) {
            return;
        }

        setIsGenerating(true);
        setError(null);
        setCurrentCarousel(null);
        setCurrentTopic(topic);
        
        let newCarousel: Carousel | null = null;
        let creditsDeducted = false;

        try {
            setGenerationMessage(t('generatingContentMessage'));
            const nicheToUse = niche || (user.niche.length > 0 ? user.niche[0] : 'General');
            
            // Deduct credits for carousel generation
            if (!await deductCredits(CreditOperationType.GENERATE_CAROUSEL, `Generated carousel: ${topic}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const slidesContent = await generateCarouselContent(topic, nicheToUse, preferences, settings);

            const initialSlides: SlideData[] = slidesContent.map(s => ({ ...s, id: crypto.randomUUID() }));
            
            newCarousel = {
                id: crypto.randomUUID(),
                title: topic,
                createdAt: new Date().toISOString(),
                slides: initialSlides,
                category: nicheToUse,
                preferences,
            };
            
            setCurrentCarousel(newCarousel);
            setSelectedSlideId(initialSlides[0]?.id ?? null);

            if (magicCreate) {
                const finalCarousel = await executeImageGenerationForAllSlides(newCarousel, settings, true);
                setCarouselHistory(prev => [finalCarousel, ...prev]);
            } else {
                 setCarouselHistory(prev => [newCarousel!, ...prev]);
            }

        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.GENERATE_CAROUSEL, `Refund for failed carousel: ${topic}`);
            }
        } finally {
            setIsGenerating(false);
            setGenerationMessage('');
            setIsGeneratingImageForSlide(null);
        }
    }, [user, clerkUser, settings, t, parseAndDisplayError, checkCredits, deductCredits, refundCredits]);

    const handleGenerateImageForSlide = async (slideId: string) => {
        if (!currentCarousel || !clerkUser) return;
        const slide = currentCarousel.slides.find(s => s.id === slideId);
        if (!slide) return;

        // Check credits
        if (!checkCredits(CreditOperationType.GENERATE_IMAGE)) {
            return;
        }
    
        setIsGeneratingImageForSlide(slideId);
        setError(null);
        let creditsDeducted = false;
    
        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.GENERATE_IMAGE, `Generated image for slide in: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const imageUrl = await generateImage(slide.visual_prompt, currentCarousel.preferences.aspectRatio, settings);
            handleUpdateSlide(slideId, { backgroundImage: imageUrl });
        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.GENERATE_IMAGE, `Refund for failed image generation`);
            }
        } finally {
            setIsGeneratingImageForSlide(null);
        }
    };
    
    const handleGenerateAllImages = async () => {
        if (!currentCarousel || !clerkUser) return;

        const slideCount = currentCarousel.slides.length;
        // Check credits (bulk discount rate)
        if (!checkCredits(CreditOperationType.GENERATE_ALL_IMAGES, slideCount)) {
            return;
        }

        setIsGenerating(true);
        setError(null);
        let creditsDeducted = false;

        try {
            // Deduct credits for all images
            if (!await deductCredits(CreditOperationType.GENERATE_ALL_IMAGES, `Generated ${slideCount} images for: ${currentCarousel.title}`, slideCount)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const finalCarousel = await executeImageGenerationForAllSlides(currentCarousel, settings);
            // Update history with the newly generated images
            setCarouselHistory(prev => {
                const index = prev.findIndex(c => c.id === finalCarousel.id);
                if (index > -1) {
                    const newHistory = [...prev];
                    newHistory[index] = finalCarousel;
                    return newHistory;
                }
                return prev;
            });
        } catch(err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.GENERATE_ALL_IMAGES, `Refund for failed bulk image generation`, slideCount);
            }
        } finally {
            setIsGenerating(false);
            setGenerationMessage('');
            setIsGeneratingImageForSlide(null);
        }
    };

    const handleRegenerateContent = async (slideId: string, part: 'headline' | 'body') => {
        if (!currentCarousel || regeneratingPart || !clerkUser) return;
    
        const slide = currentCarousel.slides.find(s => s.id === slideId);
        if (!slide) return;

        // Check credits
        if (!checkCredits(CreditOperationType.REGENERATE_CONTENT)) {
            return;
        }
    
        setRegeneratingPart({ slideId, part });
        setError(null);
        let creditsDeducted = false;
    
        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.REGENERATE_CONTENT, `Regenerated ${part} in: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const newText = await regenerateSlideContent(currentCarousel.title, slide, part, settings);
            handleUpdateSlide(slideId, { [part]: newText });
        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.REGENERATE_CONTENT, `Refund for failed regeneration`);
            }
        } finally {
            setRegeneratingPart(null);
        }
    };

    const handleGenerateCaption = async () => {
        if (!currentCarousel || !clerkUser) return;

        // Check credits before opening modal
        if (!checkCredits(CreditOperationType.GENERATE_CAPTION)) {
            return;
        }

        setIsCaptionModalOpen(true);
        setIsGeneratingCaption(true);
        setGeneratedCaption('');
        setError(null);
        let creditsDeducted = false;

        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.GENERATE_CAPTION, `Generated caption for: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const caption = await generateCaption(currentCarousel, settings);
            setGeneratedCaption(caption);
        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.GENERATE_CAPTION, `Refund for failed caption generation`);
            }
        } finally {
            setIsGeneratingCaption(false);
        }
    };

    const handleGenerateThread = async () => {
        if (!currentCarousel || !clerkUser) return;

        // Check credits before opening modal
        if (!checkCredits(CreditOperationType.GENERATE_THREAD)) {
            return;
        }

        setIsThreadModalOpen(true);
        setIsGeneratingThread(true);
        setGeneratedThread('');
        setError(null);
        let creditsDeducted = false;

        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.GENERATE_THREAD, `Generated thread for: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const thread = await generateThreadFromCarousel(currentCarousel, settings);
            setGeneratedThread(thread);
        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.GENERATE_THREAD, `Refund for failed thread generation`);
            }
        } finally {
            setIsGeneratingThread(false);
        }
    };

    const handleGenerateVideoForSlide = async (slideId: string) => {
        if (!currentCarousel || !clerkUser) return;
        const slide = currentCarousel.slides.find(s => s.id === slideId);
        if (!slide) return;

        // Check credits
        if (!checkCredits(CreditOperationType.GENERATE_VIDEO)) {
            return;
        }

        try {
            const hasKey = await (window as any).aistudio?.hasSelectedApiKey();
            if (!hasKey) {
                await (window as any).aistudio?.openSelectKey();
            }
        } catch (e) {
            console.error("AI Studio helper not available.", e);
        }
    
        setIsGeneratingVideoForSlide(slideId);
        setGenerationMessage(t('generatingVideoMessage'));
        setError(null);
        let creditsDeducted = false;
    
        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.GENERATE_VIDEO, `Generated video for slide in: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const videoUrl = await generateVideo(slide.visual_prompt, currentCarousel.preferences.aspectRatio, settings);
            handleUpdateSlide(slideId, { backgroundImage: videoUrl });
        } catch (err: any) {
             const parsedError = parseAndDisplayError(err);
            if (parsedError.includes("Requested entity was not found.")) {
                setError(t('errorVeoKeyNotFound'));
            } else {
                setError(parsedError);
            }
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.GENERATE_VIDEO, `Refund for failed video generation`);
            }
        } finally {
            setIsGeneratingVideoForSlide(null);
            setGenerationMessage('');
        }
    };

    const handleEditImageForSlide = async (slideId: string, editPrompt: string) => {
        if (!currentCarousel || !editPrompt || !clerkUser) return;
        const slide = currentCarousel.slides.find(s => s.id === slideId);
        if (!slide?.backgroundImage || !slide.backgroundImage.startsWith('data:image')) return;

        // Check credits
        if (!checkCredits(CreditOperationType.EDIT_IMAGE)) {
            return;
        }

        setIsGeneratingImageForSlide(slideId);
        setError(null);
        let creditsDeducted = false;
        
        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.EDIT_IMAGE, `Edited image for slide in: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const [meta, base64Data] = slide.backgroundImage.split(',');
            const mimeType = meta.match(/:(.*?);/)?.[1] || 'image/png';
            const newImageUrl = await editImage(base64Data, mimeType, editPrompt, settings);
            handleUpdateSlide(slideId, { backgroundImage: newImageUrl });
        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.EDIT_IMAGE, `Refund for failed image edit`);
            }
        } finally {
            setIsGeneratingImageForSlide(null);
        }
    };
    
    const handleGetDesignSuggestion = async () => {
        if (!currentCarousel || !clerkUser) return;

        // Check credits
        if (!checkCredits(CreditOperationType.DESIGN_SUGGESTION)) {
            return;
        }
        
        setIsSuggestingDesign(true);
        setError(null);
        let creditsDeducted = false;
        
        try {
            // Deduct credits
            if (!await deductCredits(CreditOperationType.DESIGN_SUGGESTION, `Design suggestion for: ${currentCarousel.title}`)) {
                setError('Failed to deduct credits');
                return;
            }
            creditsDeducted = true;

            const suggestion = await getDesignSuggestion(currentCarousel.title, currentCarousel.category, settings);
            handleUpdateCarouselPreferences({ ...suggestion }, currentTopic);
        } catch (err: any) {
            setError(parseAndDisplayError(err));
            // Refund credits if operation failed
            if (creditsDeducted) {
                await refundCredits(CreditOperationType.DESIGN_SUGGESTION, `Refund for failed design suggestion`);
            }
        } finally {
            setIsSuggestingDesign(false);
        }
    };

    const handleDownloadCarousel = async () => {
        if (!currentCarousel) return;
        setIsDownloading(true);
        setError(null);
        try {
            const zip = new JSZip();
            const slideElements = document.querySelectorAll('[data-carousel-slide]');
            
            const slideOrderMap = new Map(currentCarousel.slides.map((slide, index) => [slide.id, index]));
            const orderedElements = Array.from(slideElements).sort((a, b) => {
                const idA = a.getAttribute('data-carousel-slide') || '';
                const idB = b.getAttribute('data-carousel-slide') || '';
                return Number(slideOrderMap.get(idA) ?? 99) - Number(slideOrderMap.get(idB) ?? 99);
            });

            for (let i = 0; i < orderedElements.length; i++) {
                const element = orderedElements[i] as HTMLElement;
                const slideId = element.getAttribute('data-carousel-slide');
                const slide = currentCarousel.slides.find(s => s.id === slideId);
                if (!slide) continue;

                const visualUrl = slide.backgroundImage ?? currentCarousel.preferences.backgroundImage;
                const isVideo = visualUrl?.startsWith('data:video');
                
                if (isVideo) {
                    // Handle video slide
                    const videoResponse = await fetch(visualUrl);
                    const videoBlob = await videoResponse.blob();
                    const extension = videoBlob.type.split('/')[1] || 'mp4';
                    zip.file(`slide-${i + 1}.${extension}`, videoBlob);

                    const videoElement = element.querySelector('video');
                    if (videoElement) videoElement.style.visibility = 'hidden';

                    const overlayCanvas = await html2canvas(element, {
                        allowTaint: true,
                        useCORS: true,
                        backgroundColor: null,
                        scale: 2,
                    });
                    const overlayBlob = await new Promise<Blob | null>(resolve => overlayCanvas.toBlob(resolve, 'image/png'));
                    if (overlayBlob) {
                        zip.file(`slide-${i + 1}_overlay.png`, overlayBlob);
                    }

                    if (videoElement) videoElement.style.visibility = 'visible';
                } else {
                    // Handle image slide
                    const finalBgColor = slide?.backgroundColor ?? currentCarousel.preferences.backgroundColor;
                    const canvas = await html2canvas(element, {
                        allowTaint: true,
                        useCORS: true,
                        backgroundColor: visualUrl ? null : finalBgColor,
                        scale: 2,
                    });
                    const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
                    if (blob) {
                        zip.file(`slide-${i + 1}.png`, blob);
                    }
                }
            }

            const zipBlob = await zip.generateAsync({ type: "blob" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(zipBlob);
            const safeTitle = currentCarousel.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
            link.download = `${safeTitle || 'carousel'}.zip`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(link.href);

            const newCount = downloadCount + 1;
            setDownloadCount(newCount);
            localStorage.setItem(DOWNLOADS_STORAGE_KEY, JSON.stringify(newCount));

        } catch (error) {
            console.error("Failed to download carousel:", error);
            setError(t('errorDownload'));
        } finally {
            setIsDownloading(false);
        }
    };

    const handleUpdateSlide = (slideId: string, updates: Partial<SlideData>) => {
        setCurrentCarousel(prev => {
            if (!prev) return null;
            const updatedSlides = prev.slides.map(s => s.id === slideId ? { ...s, ...updates } : s);
            const newCarousel = { ...prev, slides: updatedSlides };

            setCarouselHistory(prevHistory => {
                const index = prevHistory.findIndex(c => c.id === newCarousel.id);
                if (index !== -1) {
                    const newHistory = [...prevHistory];
                    newHistory[index] = newCarousel;
                    return newHistory;
                }
                return prevHistory;
            });

            return newCarousel;
        });
    };
    
    const handleUploadVisualForSlide = (e: React.ChangeEvent<HTMLInputElement>, slideId: string) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const visualUrl = reader.result as string;
                handleUpdateSlide(slideId, { backgroundImage: visualUrl });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveVisualForSlide = (slideId: string) => {
        handleUpdateSlide(slideId, { backgroundImage: undefined });
    };

    const handleUpdateCarouselPreferences = (updates: Partial<DesignPreferences>, topicValue: string) => {
        setCurrentCarousel(prev => {
            if (prev) {
                const newCarousel = { ...prev, preferences: { ...prev.preferences, ...updates } };
                 setCarouselHistory(prevHistory => {
                    const index = prevHistory.findIndex(c => c.id === newCarousel.id);
                    if (index !== -1) {
                        const newHistory = [...prevHistory];
                        newHistory[index] = newCarousel;
                        return newHistory;
                    }
                    return prevHistory;
                });
                return newCarousel;
            }
            return {
                id: 'temp-' + crypto.randomUUID(),
                title: topicValue,
                createdAt: new Date().toISOString(),
                slides: [],
                category: user?.niche[0] || 'General',
                preferences: {
                    ...defaultSettings.brandKit!,
                    ...{
                        backgroundColor: '#FFFFFF',
                        fontColor: '#111827',
                        backgroundOpacity: 1,
                        style: 'Minimalist' as any,
                        font: 'Inter' as any,
                        aspectRatio: '1:1' as any,
                        backgroundImage: undefined,
                        brandingText: '',
                        brandingStyle: { color: '#111827', opacity: 0.75, position: 'bottom-right', fontSize: 0.7 },
                        headlineStyle: { fontSize: 1.4, fontWeight: 'bold', textAlign: 'center', textStroke: { color: '#000000', width: 0 } },
                        bodyStyle: { fontSize: 0.8, textAlign: 'center', textStroke: { color: '#000000', width: 0 } },
                        slideNumberStyle: { show: false, color: '#FFFFFF', opacity: 0.8, position: 'top-right', fontSize: 0.7 },
                    },
                    ...updates,
                },
            };
        });
    };
    
    const handleClearSlideOverrides = (property: keyof SlideData) => {
        setCurrentCarousel(prev => {
            if (!prev) return null;
            const updatedSlides = prev.slides.map(slide => {
                const newSlide = { ...slide };
                delete newSlide[property];
                return newSlide;
            });
            return { ...prev, slides: updatedSlides };
        });
    };

    const handleApplyBrandKit = () => {
        if (!settings.brandKit) return;
    
        const { colors, fonts, brandingText, brandingStyle } = settings.brandKit;
    
        const mainFont = fonts.body || 'Inter' as any;
    
        handleUpdateCarouselPreferences({
            backgroundColor: colors.primary,
            fontColor: colors.text,
            font: mainFont,
            brandingText: brandingText,
            brandingStyle: brandingStyle,
            headlineStyle: {
                ...currentCarousel?.preferences.headlineStyle,
            },
            bodyStyle: {
                ...currentCarousel?.preferences.bodyStyle,
            }
        }, currentTopic);
        
        handleClearSlideOverrides('backgroundColor');
        handleClearSlideOverrides('fontColor');
    };

    const handleMoveSlide = (slideId: string, direction: 'left' | 'right') => {
        if (!currentCarousel) return;
        const slides = [...currentCarousel.slides];
        const index = slides.findIndex(s => s.id === slideId);
        if (index === -1) return;

        const newIndex = direction === 'left' ? index - 1 : index + 1;
        if (newIndex < 0 || newIndex >= slides.length) return;
        
        [slides[index], slides[newIndex]] = [slides[newIndex], slides[index]];
        setCurrentCarousel({ ...currentCarousel, slides });
    };

    const handleApplyAssistantSuggestion = (suggestion: string, type: 'hook' | 'cta') => {
        if (!selectedSlideId) {
            console.warn("No slide selected to apply suggestion.");
            return;
        }

        const fieldToUpdate = type === 'hook' ? 'headline' : 'body';
        handleUpdateSlide(selectedSlideId, { [fieldToUpdate]: suggestion });
        setIsAssistantOpen(false); // Close modal after applying.
    };

    const selectedSlide = React.useMemo(() => {
        return currentCarousel?.slides.find(s => s.id === selectedSlideId);
    }, [currentCarousel, selectedSlideId]);
    
    const mostUsedCategory = React.useMemo(() => {
        if (carouselHistory.length === 0) return 'N/A';
        const categoryCounts = carouselHistory.reduce((acc, carousel) => {
            acc[carousel.category] = (acc[carousel.category] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);

        return Object.entries(categoryCounts).reduce((a, b) => a[1] > b[1] ? a : b)[0];
    }, [carouselHistory]);

    const renderContent = () => {
        switch (view) {
            case 'LOGIN': return <LoginScreen t={t} />;
            case 'PROFILE_SETUP': return user ? <ProfileSetupModal user={user} onSetupComplete={handleProfileSetup} t={t} /> : <div className="flex-grow flex items-center justify-center"><Loader text={t('initializingProfile')} /></div>;
            case 'DASHBOARD': return (
                <Dashboard
                    onNewCarousel={startNewCarousel}
                    onShowTutorial={() => setView('TUTORIAL')}
                    onShowCreditHistory={() => setIsCreditHistoryModalOpen(true)}
                    history={carouselHistory}
                    onEdit={handleEditCarousel}
                    onDelete={handleDeleteCarousel}
                    onClearHistory={handleClearHistory}
                    t={t}
                    downloadCount={downloadCount}
                    mostUsedCategory={mostUsedCategory}
                />
            );
            case 'GENERATOR': return (
                <Generator
                    user={user!}
                    isGenerating={isGenerating}
                    generationMessage={generationMessage}
                    error={error}
                    onErrorDismiss={() => setError(null)}
                    onGenerate={handleGenerateCarousel}
                    currentCarousel={currentCarousel}
                    setCurrentCarousel={setCurrentCarousel}
                    selectedSlide={selectedSlide}
                    onSelectSlide={setSelectedSlideId}
                    onUpdateSlide={handleUpdateSlide}
                    onUpdateCarouselPreferences={handleUpdateCarouselPreferences}
                    onClearSlideOverrides={handleClearSlideOverrides}
                    onMoveSlide={handleMoveSlide}
                    onOpenAssistant={() => setIsAssistantOpen(true)}
                    onOpenCaption={handleGenerateCaption}
                    onOpenThread={handleGenerateThread}
                    onDownload={handleDownloadCarousel}
                    isDownloading={isDownloading}
                    isGeneratingImageForSlide={isGeneratingImageForSlide}
                    isGeneratingVideoForSlide={isGeneratingVideoForSlide}
                    onGenerateImageForSlide={handleGenerateImageForSlide}
                    onGenerateVideoForSlide={handleGenerateVideoForSlide}
                    onEditImageForSlide={handleEditImageForSlide}
                    onGenerateAllImages={handleGenerateAllImages}
                    onGetDesignSuggestion={handleGetDesignSuggestion}
                    isSuggestingDesign={isSuggestingDesign}
                    onRegenerateContent={handleRegenerateContent}
                    onUploadVisualForSlide={handleUploadVisualForSlide}
                    onRemoveVisualForSlide={handleRemoveVisualForSlide}
                    onApplyBrandKit={handleApplyBrandKit}
                    brandKitConfigured={!!settings.brandKit}
                    t={t}
                    regeneratingPart={regeneratingPart}
                />
            );
            case 'SETTINGS': return (
                <SettingsModal
                    currentSettings={settings}
                    onSave={(newSettings) => {
                        handleSaveSettings(newSettings);
                        setView(previousView);
                    }}
                    onClose={() => setView(previousView)}
                    t={t}
                    onShowTutorial={() => setView('TUTORIAL')}
                />
            );
            case 'TUTORIAL': return (
                <TutorialScreen
                    onBack={() => setView('DASHBOARD')}
                    content={translations[language].tutorial}
                />
            );
            default: return <LoginScreen t={t} />;
        }
    };

    return (
        <div className="h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
            { user && view !== 'LOGIN' && (
                <Header
                    user={user}
                    onLogout={handleLogout}
                    onDashboard={goToDashboard}
                    onOpenSettings={() => setIsSettingsOpen(true)}
                    onOpenCredits={() => setIsCreditTopUpOpen(true)}
                    onOpenVoucher={() => setIsVoucherModalOpen(true)}
                    language={language}
                    onLanguageChange={handleLanguageChange}
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    t={t}
                />
            )}
            <main className="flex-grow flex flex-col pb-16 md:pb-0 lg:overflow-y-auto">
                {renderContent()}
            </main>
            { user && view !== 'LOGIN' && <Footer /> }
            {isAssistantOpen && (
                <AiAssistantModal 
                    topic={currentTopic}
                    onClose={() => setIsAssistantOpen(false)}
                    settings={settings}
                    t={t}
                    parseError={parseAndDisplayError}
                    onApplySuggestion={handleApplyAssistantSuggestion}
                    selectedSlideId={selectedSlideId}
                />
            )}
            {isCaptionModalOpen && (
                <CaptionModal
                    topic={currentTopic}
                    onClose={() => setIsCaptionModalOpen(false)}
                    isLoading={isGeneratingCaption}
                    caption={generatedCaption}
                    error={error}
                    t={t}
                />
            )}
            {isThreadModalOpen && (
                <ThreadModal
                    onClose={() => {
                        setIsThreadModalOpen(false);
                        setError(null);
                    }}
                    isLoading={isGeneratingThread}
                    threadContent={generatedThread}
                    error={error}
                    t={t}
                />
            )}
            {isSettingsOpen && (
                <SettingsModal
                    currentSettings={settings}
                    onClose={() => setIsSettingsOpen(false)}
                    onSave={handleSaveSettings}
                    t={t}
                    onShowTutorial={() => {
                        setIsSettingsOpen(false);
                        setView('TUTORIAL');
                    }}
                />
            )}
            {user && user.profileComplete && (
                <MobileFooter
                    currentView={view}
                    onNavigate={(targetView) => {
                        if (targetView === 'DASHBOARD') {
                            goToDashboard();
                        } else if (targetView === 'SETTINGS') {
                            setPreviousView(view);
                            setView('SETTINGS');
                        } else {
                            setView(targetView);
                        }
                    }}
                    t={t}
                />
            )}
            {isCreditTopUpOpen && user && (
                <CreditTopUpModal
                    isOpen={isCreditTopUpOpen}
                    onClose={() => setIsCreditTopUpOpen(false)}
                    onPurchase={handlePurchaseCredits}
                    currentBalance={user.credits}
                    t={t}
                />
            )}
            {isInsufficientCreditsOpen && insufficientCreditsData && (
                <InsufficientCreditsModal
                    isOpen={isInsufficientCreditsOpen}
                    onClose={() => {
                        setIsInsufficientCreditsOpen(false);
                        setInsufficientCreditsData(null);
                    }}
                    onTopUp={() => {
                        setIsInsufficientCreditsOpen(false);
                        setIsCreditTopUpOpen(true);
                    }}
                    requiredCredits={insufficientCreditsData.required}
                    currentCredits={insufficientCreditsData.current}
                    operationType={insufficientCreditsData.operationType}
                    t={t}
                />
            )}
            {isVoucherModalOpen && (
                <VoucherModal
                    isOpen={isVoucherModalOpen}
                    onClose={() => setIsVoucherModalOpen(false)}
                    onRedeem={handleRedeemVoucher}
                    t={t}
                />
            )}
            {isStorageWarningOpen && (
                <StorageWarningModal
                    isOpen={isStorageWarningOpen}
                    onClose={() => setIsStorageWarningOpen(false)}
                    onClearOldCarousels={() => {
                        // Keep only 5 most recent
                        setCarouselHistory(prev => prev.slice(0, 5));
                        setIsStorageWarningOpen(false);
                    }}
                    onDownloadAndClear={async () => {
                        // Download current carousel first
                        if (currentCarousel) {
                            await handleDownloadCarousel();
                        }
                        // Clear all history
                        setCarouselHistory([]);
                        setIsStorageWarningOpen(false);
                    }}
                    carouselCount={carouselHistory.length}
                    t={t}
                />
            )}
            {isCreditHistoryModalOpen && user && clerkUser && (
                <CreditHistoryModal
                    userId={clerkUser.id}
                    transactions={creditManager.getHistory(clerkUser.id)}
                    currentBalance={user.credits || 0}
                    onClose={() => setIsCreditHistoryModalOpen(false)}
                    t={t}
                />
            )}
        </div>
    );
}