import * as React from 'react';
import type { UserProfile, Carousel, SlideData, DesignPreferences, SlideNumberStyle } from '../../types';
import { DesignStyle, AspectRatio, FontChoice } from '../../types';
import type { TFunction } from '../../App';
import { 
    SparklesIcon, LoaderIcon, DownloadIcon, DocumentTextIcon, ThreadsIcon, UploadIcon,
    RefreshIcon, TrashIcon, LeftArrowIcon, RightArrowIcon
} from './icons';
import { aspectRatioDisplayMap } from '../lib/constants';
import { SlideCard } from './SlideCard';
import { Loader } from './Loader';
import { FontSelector, ApplyScopeControl, TextFormatToolbar, TextStrokeControl, ColorInput, PositionSelector } from './ui';

export const Generator: React.FC<{
    user: UserProfile;
    isGenerating: boolean;
    generationMessage: string;
    error: string | null;
    onErrorDismiss: () => void;
    onGenerate: (topic: string, niche: string, preferences: DesignPreferences, magicCreate: boolean) => void;
    currentCarousel: Carousel | null;
    setCurrentCarousel: React.Dispatch<React.SetStateAction<Carousel | null>>;
    selectedSlide: SlideData | undefined;
    onSelectSlide: (id: string) => void;
    onUpdateSlide: (id: string, updates: Partial<SlideData>) => void;
    onUpdateCarouselPreferences: (updates: Partial<DesignPreferences>, currentTopic: string) => void;
    onClearSlideOverrides: (property: keyof SlideData) => void;
    onMoveSlide: (id: string, direction: 'left' | 'right') => void;
    onOpenAssistant: () => void;
    onOpenCaption: () => void;
    onOpenThread: () => void;
    onDownload: () => void;
    isDownloading: boolean;
    isGeneratingImageForSlide: string | null;
    isGeneratingVideoForSlide: string | null;
    onGenerateImageForSlide: (slideId: string) => void;
    onGenerateVideoForSlide: (slideId: string) => void;
    onEditImageForSlide: (slideId: string, editPrompt: string) => void;
    onGenerateAllImages: () => void;
    onGetDesignSuggestion: () => void;
    isSuggestingDesign: boolean;
    onUploadVisualForSlide: (e: React.ChangeEvent<HTMLInputElement>, slideId: string) => void;
    onRemoveVisualForSlide: (slideId: string) => void;
    onApplyBrandKit: () => void;
    brandKitConfigured: boolean;
    regeneratingPart: { slideId: string; part: 'headline' | 'body' } | null;
    onRegenerateContent: (slideId: string, part: 'headline' | 'body') => void;
    t: TFunction;
}> = (props) => {
    const { 
        user, onGenerate, currentCarousel, selectedSlide, onUpdateSlide, onUpdateCarouselPreferences, 
        onClearSlideOverrides, onSelectSlide, onMoveSlide, onRegenerateContent, onOpenThread, 
        onErrorDismiss, ...rest 
    } = props;
    const { 
        isGenerating, generationMessage, error, onOpenAssistant, onOpenCaption, onDownload, 
        isDownloading, isGeneratingImageForSlide, isGeneratingVideoForSlide, onGenerateImageForSlide, 
        onGenerateVideoForSlide, onEditImageForSlide, onGenerateAllImages, onGetDesignSuggestion, 
        isSuggestingDesign, onUploadVisualForSlide, onRemoveVisualForSlide, onApplyBrandKit, 
        brandKitConfigured, t, regeneratingPart 
    } = rest;
    
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [topic, setTopic] = React.useState('');
    const [selectedNiche, setSelectedNiche] = React.useState<string>(user.niche?.[0] || '');
    const [isMagicCreateEnabled, setIsMagicCreateEnabled] = React.useState(false);
    const [editPrompt, setEditPrompt] = React.useState('');
    
    // Scopes for applying styles
    const [colorScope, setColorScope] = React.useState<'all' | 'selected'>('all');
    
    // --- Resizable Panel Logic ---
    const [sidebarWidth, setSidebarWidth] = React.useState(420);
    const [isResizing, setIsResizing] = React.useState(false);

    const handleMouseDown = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsResizing(true);
    };

    React.useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const newWidth = e.clientX;
            const minWidth = 360;
            const maxWidth = 800;
            if (newWidth >= minWidth && newWidth <= maxWidth) {
                setSidebarWidth(newWidth);
            }
        };

        const handleMouseUp = () => {
            setIsResizing(false);
            document.body.style.cursor = 'auto';
            document.body.style.userSelect = 'auto';
        };

        if (isResizing) {
            document.body.style.cursor = 'col-resize';
            document.body.style.userSelect = 'none';
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isResizing]);
    
    const preferences = currentCarousel?.preferences ?? {
        backgroundColor: '#FFFFFF',
        fontColor: '#111827',
        backgroundOpacity: 1,
        style: DesignStyle.MINIMALIST,
        font: FontChoice.MONO,
        aspectRatio: AspectRatio.SQUARE,
        backgroundImage: undefined,
        brandingText: '',
        brandingStyle: { color: '#111827', opacity: 0.75, position: 'bottom-right', fontSize: 0.7 },
        headlineStyle: { fontSize: 1.4, fontWeight: 'bold', textAlign: 'center', textStroke: { color: '#000000', width: 0 } },
        bodyStyle: { fontSize: 0.8, textAlign: 'center', textStroke: { color: '#000000', width: 0 } },
        slideNumberStyle: { show: false, color: '#FFFFFF', opacity: 0.8, position: 'top-right', fontSize: 0.7 },
    };

    React.useEffect(() => {
        if (currentCarousel) {
            setTopic(currentCarousel.title);
            setSelectedNiche(currentCarousel.category || user.niche?.[0] || '');
        }
    }, [currentCarousel?.id]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate(topic, selectedNiche, preferences, isMagicCreateEnabled);
    };
    
    const handleBgVisualUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const visualUrl = reader.result as string;
                if (colorScope === 'selected' && selectedSlide) {
                    onUpdateSlide(selectedSlide.id, { backgroundImage: visualUrl });
                } else {
                    onUpdateCarouselPreferences({ backgroundImage: visualUrl }, topic);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveBgVisual = () => {
         if (colorScope === 'selected' && selectedSlide) {
            onUpdateSlide(selectedSlide.id, { backgroundImage: undefined });
        } else {
            onUpdateCarouselPreferences({ backgroundImage: undefined }, topic);
            // Also clear per-slide overrides if applying to all
            onClearSlideOverrides('backgroundImage');
        }
    };

    const handleStyleChange = (key: keyof DesignPreferences, value: any) => {
        if (colorScope === 'selected' && selectedSlide) {
            onUpdateSlide(selectedSlide.id, { [key]: value } as Partial<SlideData>);
        } else {
            onUpdateCarouselPreferences({ [key]: value }, topic);
            if(key === 'backgroundColor' || key === 'fontColor' || key === 'backgroundOpacity'){
                onClearSlideOverrides(key as keyof SlideData);
            }
        }
    };
    
    const handleTextStyleChange = (type: 'headlineStyle' | 'bodyStyle', style: any) => {
        if (selectedSlide) {
            onUpdateSlide(selectedSlide.id, { [type]: style });
        }
    };

    const slideNumberPrefs = preferences.slideNumberStyle ?? { show: false, color: '#FFFFFF', opacity: 0.8, position: 'top-right', fontSize: 0.7 };

    const handleSlideNumberStyleChange = (updates: Partial<SlideNumberStyle>) => {
        onUpdateCarouselPreferences({
            slideNumberStyle: { ...slideNumberPrefs, ...updates }
        }, topic);
    };
    
    const slideFileInputRef = React.useRef<HTMLInputElement>(null);
    
    const isVisualGenerationRunning = isGeneratingImageForSlide != null || isGeneratingVideoForSlide != null;

    return (
        <div className="flex-grow lg:flex lg:flex-row lg:overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            {/* Left Panel: Controls */}
            <div
                className="w-full lg:w-[var(--sidebar-width)] lg:flex-shrink-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-700 shadow-xl p-4 sm:p-6 lg:overflow-y-auto"
                style={{ '--sidebar-width': `${sidebarWidth}px` } as React.CSSProperties}
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Idea */}
                    <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 dark:from-primary-900/20 dark:to-primary-800/10 rounded-2xl p-5 border border-primary-200 dark:border-primary-800 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-full bg-primary-500 text-white flex items-center justify-center text-sm font-bold">1</div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{t('generatorStep1Title')}</h3>
                        </div>
                        <textarea
                            id="topic"
                            value={topic}
                            onChange={e => setTopic(e.target.value)}
                            required
                            placeholder={t('generatorTopicPlaceholder')}
                            className="mt-2 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all duration-200"
                            rows={3}
                        />
                        <div className="mt-3">
                            <label htmlFor="niche-select" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('profileNicheLabel')}</label>
                            <select
                                id="niche-select"
                                value={selectedNiche}
                                onChange={e => setSelectedNiche(e.target.value)}
                                className="block w-full pl-4 pr-10 py-3 text-base bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm rounded-xl transition-all duration-200"
                            >
                                {user.niche.length > 0 ? (
                                    user.niche.map(n => <option key={n} value={n}>{n}</option>)
                                ) : (
                                    <option value="">{t('generatorNicheGeneral')}</option>
                                )}
                            </select>
                        </div>
                    </div>
                    
                    {/* Step 2: Design */}
                    <div className="bg-gradient-to-br from-accent-50 to-accent-100/50 dark:from-accent-900/20 dark:to-accent-800/10 rounded-2xl p-5 border border-accent-200 dark:border-accent-800 shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                             <div className="flex items-center gap-2">
                                <div className="w-8 h-8 rounded-full bg-accent-500 text-white flex items-center justify-center text-sm font-bold">2</div>
                                <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{t('generatorStep2Title')}</h3>
                             </div>
                             {currentCarousel && (
                                <button type="button" onClick={onGetDesignSuggestion} disabled={isSuggestingDesign} className="text-xs inline-flex items-center font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 disabled:opacity-50 transition-colors duration-200">
                                    {isSuggestingDesign ? <LoaderIcon className="w-4 h-4 mr-1 animate-spin" /> : <SparklesIcon className="w-4 h-4 mr-1"/>}
                                    {t('suggestDesignButton')}
                                </button>
                             )}
                        </div>
                       
                        <div className="space-y-4">
                            {/* Style Select */}
                            <div>
                                <label htmlFor="style" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('generatorStyleLabel')}</label>
                                <select id="style" value={preferences.style} onChange={e => onUpdateCarouselPreferences({ style: e.target.value as DesignStyle }, topic)} className="block w-full pl-4 pr-10 py-3 text-base bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent sm:text-sm rounded-xl transition-all duration-200">
                                    {Object.values(DesignStyle).map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                            {/* Aspect Ratio */}
                            <div>
                                <label htmlFor="aspectRatio" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('generatorAspectRatioLabel')}</label>
                                <select id="aspectRatio" value={preferences.aspectRatio} onChange={e => onUpdateCarouselPreferences({ aspectRatio: e.target.value as AspectRatio }, topic)} className="block w-full pl-4 pr-10 py-3 text-base bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent sm:text-sm rounded-xl transition-all duration-200">
                                    {Object.entries(aspectRatioDisplayMap).map(([key, value]) => <option key={key} value={key}>{value}</option>)}
                                </select>
                            </div>
                            {/* Font Select */}
                            <div>
                                <label htmlFor="font" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('generatorFontLabel')}</label>
                                <FontSelector
                                    id="font"
                                    value={preferences.font}
                                    onChange={font => onUpdateCarouselPreferences({ font }, topic)}
                                />
                            </div>
                             {/* Branding */}
                             <div className="space-y-3 pt-4 border-t border-accent-200 dark:border-accent-700">
                                <label htmlFor="branding" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{t('generatorBrandingLabel')}</label>
                                <input id="branding" type="text" value={preferences.brandingText ?? ''} onChange={e => onUpdateCarouselPreferences({ brandingText: e.target.value }, topic)} placeholder={t('generatorBrandingPlaceholder')} className="block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent sm:text-sm transition-all duration-200" />
                                <div className="grid grid-cols-3 gap-4 items-end">
                                    <ColorInput 
                                        id="brandingColor" 
                                        label={t('brandingColorLabel')}
                                        value={preferences.brandingStyle.color}
                                        onChange={v => onUpdateCarouselPreferences({ brandingStyle: { ...preferences.brandingStyle, color: v } }, topic)}
                                    />
                                    <div>
                                        <label htmlFor="brandingOpacity" className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('brandingOpacityLabel')}</label>
                                        <div className="flex items-center space-x-2 mt-1">
                                            <input
                                                id="brandingOpacity"
                                                type="range"
                                                min="0"
                                                max="1"
                                                step="0.05"
                                                value={preferences.brandingStyle.opacity}
                                                onChange={e => onUpdateCarouselPreferences({ brandingStyle: { ...preferences.brandingStyle, opacity: parseFloat(e.target.value) } }, topic)}
                                                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                                            />
                                            <span className="text-sm text-gray-600 dark:text-gray-400 w-10 text-center">
                                                {Math.round(preferences.brandingStyle.opacity * 100)}%
                                            </span>
                                        </div>
                                    </div>
                                     <div>
                                        <label htmlFor="brandingSize" className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('brandingSizeLabel')}</label>
                                        <input
                                            type="number"
                                            id="brandingSize"
                                            value={preferences.brandingStyle.fontSize ? preferences.brandingStyle.fontSize * 10 : ''}
                                            onChange={e => {
                                                const newSize = parseFloat(e.target.value) / 10;
                                                onUpdateCarouselPreferences({
                                                    brandingStyle: { ...preferences.brandingStyle, fontSize: newSize }
                                                }, topic);
                                            }}
                                            className="mt-1 block w-full px-2 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
                                            step="1"
                                            min="5"
                                            max="30"
                                        />
                                    </div>
                                </div>
                                 <PositionSelector
                                    label={t('brandingPositionLabel')}
                                    value={preferences.brandingStyle.position}
                                    onChange={v => onUpdateCarouselPreferences({ brandingStyle: { ...preferences.brandingStyle, position: v } }, topic)}
                                    t={t}
                                />
                            </div>

                             {/* Slide Number */}
                            <div className="space-y-3 pt-4 border-t border-accent-200 dark:border-accent-700">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">{t('generatorSlideNumberLabel')}</label>
                                    <div
                                        onClick={() => handleSlideNumberStyleChange({ show: !slideNumberPrefs.show })}
                                        role="switch"
                                        aria-checked={slideNumberPrefs.show}
                                        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 ${slideNumberPrefs.show ? 'bg-accent-600' : 'bg-gray-200 dark:bg-gray-600'}`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${slideNumberPrefs.show ? 'translate-x-5' : 'translate-x-0'}`}
                                        />
                                    </div>
                                </div>
                                {slideNumberPrefs.show && (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-3 gap-4 items-end">
                                            <ColorInput
                                                id="slideNumberColor"
                                                label={t('slideNumberColorLabel')}
                                                value={slideNumberPrefs.color}
                                                onChange={v => handleSlideNumberStyleChange({ color: v })}
                                            />
                                            <div>
                                                <label htmlFor="slideNumberOpacity" className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('slideNumberOpacityLabel')}</label>
                                                <div className="flex items-center space-x-2 mt-1">
                                                    <input
                                                        id="slideNumberOpacity"
                                                        type="range"
                                                        min="0"
                                                        max="1"
                                                        step="0.05"
                                                        value={slideNumberPrefs.opacity}
                                                        onChange={e => handleSlideNumberStyleChange({ opacity: parseFloat(e.target.value) })}
                                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                                                    />
                                                    <span className="text-sm text-gray-600 dark:text-gray-400 w-10 text-center">
                                                        {Math.round(slideNumberPrefs.opacity * 100)}%
                                                    </span>
                                                </div>
                                            </div>
                                            <div>
                                                <label htmlFor="slideNumberSize" className="block text-xs font-medium text-gray-500 dark:text-gray-400">{t('slideNumberSizeLabel')}</label>
                                                <input
                                                    type="number"
                                                    id="slideNumberSize"
                                                    value={slideNumberPrefs.fontSize ? slideNumberPrefs.fontSize * 10 : ''}
                                                    onChange={e => {
                                                        const newSize = parseFloat(e.target.value) / 10;
                                                        handleSlideNumberStyleChange({ fontSize: newSize });
                                                    }}
                                                    className="mt-1 block w-full px-2 py-1 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
                                                    step="1"
                                                    min="5"
                                                    max="30"
                                                />
                                            </div>
                                        </div>
                                        <PositionSelector
                                            label={t('slideNumberPositionLabel')}
                                            value={slideNumberPrefs.position}
                                            onChange={v => handleSlideNumberStyleChange({ position: v })}
                                            t={t}
                                        />
                                    </div>
                                )}
                            </div>
                            
                            {/* Colors & Opacity */}
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-accent-200 dark:border-accent-700">
                                <ColorInput id="bgColor" label={t('generatorBgColorLabel')} value={selectedSlide?.backgroundColor ?? preferences.backgroundColor} onChange={v => handleStyleChange('backgroundColor', v)} />
                                <ColorInput id="fontColor" label={t('generatorFontColorLabel')} value={selectedSlide?.fontColor ?? preferences.fontColor} onChange={v => handleStyleChange('fontColor', v)} />
                            </div>
                            <div>
                                <label htmlFor="bgOpacity" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">{t('generatorBgOpacityLabel')}</label>
                                <div className="flex items-center space-x-2">
                                    <input
                                        id="bgOpacity"
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.05"
                                        value={selectedSlide?.backgroundOpacity ?? preferences.backgroundOpacity}
                                        onChange={e => handleStyleChange('backgroundOpacity', parseFloat(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
                                    />
                                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 w-10 text-center">
                                        {Math.round((selectedSlide?.backgroundOpacity ?? preferences.backgroundOpacity) * 100)}%
                                    </span>
                                </div>
                            </div>
                           
                            {/* Global Font Size Controls */}
                            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-accent-200 dark:border-accent-700">
                                <div>
                                    <label htmlFor="globalHeadlineSize" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">{t('generatorHeadlineSizeLabel')}</label>
                                    <input
                                        type="number"
                                        id="globalHeadlineSize"
                                        value={preferences.headlineStyle.fontSize ? preferences.headlineStyle.fontSize * 10 : ''}
                                        onChange={e => {
                                            const newSize = parseFloat(e.target.value) / 10;
                                            onUpdateCarouselPreferences({
                                                headlineStyle: { ...preferences.headlineStyle, fontSize: newSize }
                                            }, topic);
                                        }}
                                        className="block w-full px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
                                        step="1"
                                        min="10"
                                        max="100"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="globalBodySize" className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-2">{t('generatorBodySizeLabel')}</label>
                                    <input
                                        type="number"
                                        id="globalBodySize"
                                        value={preferences.bodyStyle.fontSize ? preferences.bodyStyle.fontSize * 10 : ''}
                                        onChange={e => {
                                            const newSize = parseFloat(e.target.value) / 10;
                                            onUpdateCarouselPreferences({
                                                bodyStyle: { ...preferences.bodyStyle, fontSize: newSize }
                                            }, topic);
                                        }}
                                        className="block w-full px-3 py-2 text-sm bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all duration-200"
                                        step="1"
                                        min="5"
                                        max="50"
                                    />
                                </div>
                            </div>
                             <ApplyScopeControl scope={colorScope} setScope={setColorScope} isDisabled={!selectedSlide} t={t} fieldId="colors" />
                            
                            {/* Background Visual */}
                            <div className="pt-3 border-t border-accent-200 dark:border-accent-700">
                                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('generatorCustomBgLabel')}</label>
                                <div className="flex items-center space-x-2">
                                    <input type="file" accept="image/*,video/*" onChange={handleBgVisualUpload} ref={fileInputRef} className="hidden" />
                                    <button type="button" onClick={() => fileInputRef.current?.click()} className="flex-1 inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200">
                                       <UploadIcon className="w-4 h-4 mr-2" />
                                        {t('uploadVisual')}
                                    </button>
                                    {( (colorScope === 'all' && preferences.backgroundImage) || (colorScope === 'selected' && selectedSlide?.backgroundImage) ) && (
                                        <button type="button" onClick={handleRemoveBgVisual} className="px-4 py-2.5 border border-transparent text-sm font-medium rounded-xl text-red-700 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 transition-all duration-200">{t('generatorRemoveBgButton')}</button>
                                    )}
                                </div>
                            </div>
                            
                            {/* Brand Kit Button */}
                            {brandKitConfigured && (
                                <button type="button" onClick={onApplyBrandKit} className="w-full inline-flex items-center justify-center px-4 py-3 border border-gold-300 dark:border-gold-600 text-sm font-semibold rounded-xl text-gold-700 dark:text-gold-300 bg-gradient-to-r from-gold-100 to-gold-200 dark:from-gold-800/50 dark:to-gold-700/50 hover:from-gold-200 hover:to-gold-300 dark:hover:from-gold-700/50 dark:hover:to-gold-600/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gold-500 transition-all duration-200 shadow-sm">
                                    <SparklesIcon className="w-4 h-4 mr-2" />
                                    {t('applyBrandKit')}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-4 pt-4">
                        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                            <label htmlFor="magic-create" className="text-sm font-semibold text-gray-700 dark:text-gray-300 cursor-pointer flex items-center gap-2">
                                <SparklesIcon className="w-4 h-4 text-primary-500" />
                                {t('magicCreateLabel')}
                            </label>
                            <div
                                onClick={() => setIsMagicCreateEnabled(!isMagicCreateEnabled)}
                                role="switch"
                                aria-checked={isMagicCreateEnabled}
                                className={`relative inline-flex h-7 w-12 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-inner ${isMagicCreateEnabled ? 'bg-gradient-to-r from-primary-500 to-primary-600' : 'bg-gray-300 dark:bg-gray-600'}`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${isMagicCreateEnabled ? 'translate-x-5' : 'translate-x-0'}`}
                                />
                            </div>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400 -mt-2 px-1">{t('magicCreateHint')}</p>

                       <button
                            type="submit"
                            disabled={isGenerating}
                            className="w-full inline-flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-xl text-white bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:from-primary-300 disabled:to-primary-400 dark:disabled:from-primary-800 dark:disabled:to-primary-900 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-[1.02]"
                        >
                            {isGenerating ? <LoaderIcon className="w-5 h-5 mr-2 animate-spin" /> : <SparklesIcon className="w-5 h-5 mr-2 -ml-1" />}
                            {isGenerating ? t('generatorGeneratingButton') : t('generatorCreateButton')}
                        </button>
                         {currentCarousel && currentCarousel.slides.length > 0 && (
                             <div className="grid grid-cols-3 gap-2">
                                <button type="button" onClick={onOpenAssistant} className="w-full text-xs sm:text-sm inline-flex items-center justify-center px-2 py-2.5 border border-gray-300 dark:border-gray-600 font-medium rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"><SparklesIcon className="w-4 h-4 mr-1"/>{t('generatorAssistantButton')}</button>
                                <button type="button" onClick={onOpenCaption} className="w-full text-xs sm:text-sm inline-flex items-center justify-center px-2 py-2.5 border border-gray-300 dark:border-gray-600 font-medium rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"><DocumentTextIcon className="w-4 h-4 mr-1"/>{t('generatorCaptionButton')}</button>
                                <button type="button" onClick={onOpenThread} className="w-full text-xs sm:text-sm inline-flex items-center justify-center px-2 py-2.5 border border-gray-300 dark:border-gray-600 font-medium rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"><ThreadsIcon className="w-4 h-4 mr-1"/>{t('generatorThreadButton')}</button>
                            </div>
                         )}
                    </div>
                </form>
                
                 {/* Step 3: Edit Content */}
                {selectedSlide && (
                    <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center text-sm font-bold">3</div>
                            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{t('generatorStep3Title')} (Slide {(currentCarousel?.slides.findIndex(s => s.id === selectedSlide.id) ?? 0) + 1})</h3>
                        </div>
                        {/* Headline */}
                        <div className="space-y-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4">
                            <label htmlFor="headline" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{t('generatorHeadlineLabel')}</label>
                            <div className="flex items-start gap-2">
                                <textarea id="headline" value={selectedSlide.headline} onChange={e => onUpdateSlide(selectedSlide.id, { headline: e.target.value })} className="flex-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all duration-200" rows={2}/>
                                <button
                                    type="button"
                                    onClick={() => onRegenerateContent(selectedSlide.id, 'headline')}
                                    disabled={!!regeneratingPart}
                                    className="p-3 text-gray-500 bg-white dark:bg-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-500 disabled:opacity-50 border border-gray-300 dark:border-gray-600 transition-all duration-200"
                                    aria-label={t('regenerateHeadlineAria')}
                                >
                                    {regeneratingPart?.part === 'headline' ? <LoaderIcon className="w-5 h-5 animate-spin"/> : <RefreshIcon className="w-5 h-5"/>}
                                </button>
                            </div>
                            <TextFormatToolbar style={selectedSlide.headlineStyle ?? preferences.headlineStyle} onStyleChange={s => handleTextStyleChange('headlineStyle', s)} />
                            <div className="flex items-end flex-wrap gap-4">
                                <TextStrokeControl style={selectedSlide.headlineStyle ?? preferences.headlineStyle} onStyleChange={s => handleTextStyleChange('headlineStyle', s)} />
                                <ColorInput
                                    id="headlineColor"
                                    label={t('headlineColorLabel')}
                                    value={selectedSlide.headlineColor ?? (selectedSlide.fontColor ?? preferences.fontColor)}
                                    onChange={v => onUpdateSlide(selectedSlide.id, { headlineColor: v })}
                                />
                            </div>
                        </div>
                        {/* Body */}
                        <div className="space-y-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4">
                            <label htmlFor="body" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{t('generatorBodyLabel')}</label>
                            <div className="flex items-start gap-2">
                                <textarea id="body" value={selectedSlide.body} onChange={e => onUpdateSlide(selectedSlide.id, { body: e.target.value })} className="flex-1 block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all duration-200" rows={4}/>
                                 <button
                                    type="button"
                                    onClick={() => onRegenerateContent(selectedSlide.id, 'body')}
                                    disabled={!!regeneratingPart}
                                    className="p-3 text-gray-500 bg-white dark:bg-gray-600 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-500 disabled:opacity-50 border border-gray-300 dark:border-gray-600 transition-all duration-200"
                                    aria-label={t('regenerateBodyAria')}
                                >
                                    {regeneratingPart?.part === 'body' ? <LoaderIcon className="w-5 h-5 animate-spin"/> : <RefreshIcon className="w-5 h-5"/>}
                                </button>
                            </div>
                             <TextFormatToolbar style={selectedSlide.bodyStyle ?? preferences.bodyStyle} onStyleChange={s => handleTextStyleChange('bodyStyle', s)} />
                             <div className="flex items-end flex-wrap gap-4">
                                <TextStrokeControl style={selectedSlide.bodyStyle ?? preferences.bodyStyle} onStyleChange={s => handleTextStyleChange('bodyStyle', s)} />
                                <ColorInput
                                    id="bodyColor"
                                    label={t('bodyColorLabel')}
                                    value={selectedSlide.bodyColor ?? (selectedSlide.fontColor ?? preferences.fontColor)}
                                    onChange={v => onUpdateSlide(selectedSlide.id, { bodyColor: v })}
                                />
                            </div>
                        </div>
                        {/* Visuals Section */}
                        <div className="space-y-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4">
                            <label htmlFor="visual_prompt" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{t('generatorVisualPromptLabel')}</label>
                            <textarea id="visual_prompt" value={selectedSlide.visual_prompt} onChange={e => onUpdateSlide(selectedSlide.id, { visual_prompt: e.target.value })} className="block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all duration-200" rows={2}/>
                            <div className="grid grid-cols-3 gap-2">
                                <input type="file" accept="image/*,video/*" onChange={(e) => onUploadVisualForSlide(e, selectedSlide.id)} ref={slideFileInputRef} className="hidden" />
                                <button type="button" onClick={() => slideFileInputRef.current?.click()} className="col-span-1 inline-flex items-center justify-center px-3 py-2.5 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-xl text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"><UploadIcon className="w-4 h-4 mr-1"/>{t('uploadVisual')}</button>
                                <button type="button" onClick={() => onGenerateImageForSlide(selectedSlide.id)} className="col-span-1 inline-flex items-center justify-center px-3 py-2.5 border border-transparent text-sm font-medium rounded-xl text-white bg-accent-500 hover:bg-accent-600 disabled:opacity-50 transition-all duration-200" disabled={isGenerating || isVisualGenerationRunning}>{t('generateImageButton')}</button>
                                <button type="button" onClick={() => onGenerateVideoForSlide(selectedSlide.id)} className="col-span-1 inline-flex items-center justify-center px-3 py-2.5 border border-transparent text-sm font-medium rounded-xl text-white bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 transition-all duration-200" disabled={isGenerating || isVisualGenerationRunning}>{t('generateVideoButton')}</button>
                            </div>
                            {selectedSlide.backgroundImage && (
                                <button type="button" onClick={() => onRemoveVisualForSlide(selectedSlide.id)} className="w-full mt-2 inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-xl text-red-700 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 transition-all duration-200"><TrashIcon className="w-4 h-4 mr-2"/>{t('removeButton')}</button>
                             )}
                             {selectedSlide.backgroundImage && selectedSlide.backgroundImage.startsWith('data:image') && (
                                <div className="pt-4 border-t border-gray-300 dark:border-gray-600 mt-4 space-y-2">
                                    <label htmlFor="edit_prompt" className="block text-sm font-semibold text-gray-700 dark:text-gray-300">{t('refineImagePrompt')}</label>
                                    <textarea id="edit_prompt" value={editPrompt} onChange={e => setEditPrompt(e.target.value)} placeholder={t('refineImagePlaceholder')} className="block w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all duration-200" rows={2}/>
                                    <button type="button" onClick={() => { onEditImageForSlide(selectedSlide.id, editPrompt); setEditPrompt(''); }} className="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-sm font-medium rounded-xl text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 transition-all duration-200" disabled={isGenerating || isVisualGenerationRunning || !editPrompt}>
                                       {t('refineImageButton')}
                                    </button>
                                </div>
                             )}
                        </div>

                         {/* Move Slide */}
                        <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4">
                            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{t('generatorMoveSlideLabel')}</label>
                            <div className="flex items-center space-x-2">
                                <button type="button" onClick={() => onMoveSlide(selectedSlide.id, 'left')} className="p-3 rounded-xl bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 disabled:opacity-50 transition-all duration-200" disabled={currentCarousel?.slides.findIndex(s => s.id === selectedSlide.id) === 0}><LeftArrowIcon className="w-5 h-5"/></button>
                                <button type="button" onClick={() => onMoveSlide(selectedSlide.id, 'right')} className="p-3 rounded-xl bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 disabled:opacity-50 transition-all duration-200" disabled={currentCarousel?.slides.findIndex(s => s.id === selectedSlide.id) === (currentCarousel?.slides.length ?? 0) - 1}><RightArrowIcon className="w-5 h-5"/></button>
                            </div>
                        </div>

                    </div>
                )}
            </div>
            {/* Resizer Handle */}
            <div
                className="hidden lg:block w-1.5 cursor-col-resize bg-gray-300 dark:bg-gray-700 hover:bg-primary-400 dark:hover:bg-primary-600 transition-colors duration-200"
                onMouseDown={handleMouseDown}
            />

            {/* Right Panel: Preview */}
            <div className="flex-grow bg-gradient-to-br from-gray-100 via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col items-center justify-center p-4 lg:overflow-y-auto relative">
                {error && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11/12 max-w-xl bg-red-50 dark:bg-red-900/50 border-2 border-red-400 dark:border-red-600 text-red-800 dark:text-red-200 px-6 py-4 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-top-4 duration-300" role="alert">
                        <strong className="font-bold text-lg">{t('errorTitle')}: </strong>
                        <span className="block sm:inline mt-1" dangerouslySetInnerHTML={{ __html: error }}></span>
                         <button onClick={onErrorDismiss} className="absolute top-2 right-2 px-3 py-1 hover:bg-red-200 dark:hover:bg-red-800 rounded-lg transition-colors">
                            <span className="text-2xl font-bold">×</span>
                        </button>
                    </div>
                )}
                
                {isGenerating || isSuggestingDesign ? (
                    <Loader text={generationMessage || t('suggestingDesignMessage')} />
                ) : currentCarousel && currentCarousel.slides.length > 0 ? (
                    <div className="w-full flex flex-col items-center justify-center">
                        <div className="flex items-center space-x-4 overflow-x-auto py-8 px-4 w-full scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 scrollbar-track-transparent">
                            {currentCarousel.slides.map((slide, index) => (
                                <SlideCard
                                    key={slide.id}
                                    slide={slide}
                                    slideIndex={index}
                                    totalSlides={currentCarousel.slides.length}
                                    preferences={preferences}
                                    isSelected={slide.id === selectedSlide?.id}
                                    onClick={() => onSelectSlide(slide.id)}
                                    isGeneratingImage={isGeneratingImageForSlide === slide.id || isGeneratingVideoForSlide === slide.id}
                                    t={t}
                                />
                            ))}
                        </div>
                        <button
                            onClick={onDownload}
                            disabled={isDownloading}
                            className="mt-8 inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-bold rounded-2xl text-white bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:from-green-300 disabled:to-green-400 shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:scale-105"
                        >
                            {isDownloading ? <LoaderIcon className="w-6 h-6 mr-2 animate-spin" /> : <DownloadIcon className="w-6 h-6 mr-2 -ml-1" />}
                            {isDownloading ? t('downloadingButton') : t('downloadAllButton')}
                        </button>
                    </div>
                ) : (
                    <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700">
                        <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-primary-100 to-primary-200 dark:from-primary-900 dark:to-primary-800 flex items-center justify-center mb-4">
                            <SparklesIcon className="h-8 w-8 text-primary-600 dark:text-primary-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">{t('previewEmptyTitle')}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 lg:hidden">{t('previewEmptySubtitleMobile')}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400 hidden lg:block">{t('previewEmptySubtitleDesktop')}</p>
                    </div>
                )}
            </div>
        </div>
    );
};