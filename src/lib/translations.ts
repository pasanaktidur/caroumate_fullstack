// --- TRANSLATIONS & I1N ---
export const translations = {
  en: {
    // Header
    welcome: 'Welcome, {{name}}!',
    logout: 'Logout',
    settingsAriaLabel: 'Open settings',
    languageAriaLabel: 'Change language',
    toggleThemeAriaLabel: 'Toggle theme',

    // Login Screen
    signIn: 'Sign In',
    signUp: 'Sign Up',
    loginTitle: 'Welcome to CarouMate',
    loginSubtitle: 'Your AI partner for creating stunning social media carousels in minutes.',
    loginButton: 'Generate Your Carousel Instantly',
    heroTagline: 'CarouMate AI',
    heroTitle1: 'Create Viral Carousels',
    heroTitle2: 'in Minutes',
    featuresTitle: 'Features',
    featuresSubtitle: 'Everything you need to go viral',
    featuresDescription: 'Stop wasting time on tedious design. Focus on your message, and let our AI handle the rest.',
    feature1Title: 'AI Content Generation',
    feature1Description: 'Generate engaging headlines, body text, and visual ideas from a single topic.',
    feature2Title: 'Deep Customization',
    feature2Description: 'Tailor every aspect of your carousel, from fonts and colors to layouts and branding.',
    feature3Title: 'Instant Download',
    feature3Description: 'Export your full carousel as high-resolution images, ready to post.',

    // Auth Modals
    signUpTitle: 'Create your account',
    signUpSubtitle: 'Welcome! Please fill in the details to get started.',
    signInTitle: 'Sign in to your account',
    signInSubtitle: 'Welcome back! Please enter your details.',
    continueWithGoogle: 'Continue with Google',
    orDivider: 'or',
    firstNameLabel: 'First name',
    lastNameLabel: 'Last name',
    optionalLabel: 'Optional',
    usernameLabel: 'Username',
    emailLabel: 'Email address',
    emailPlaceholder: 'Enter your email address',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    continueButton: 'Continue',
    signInButton: 'Sign In',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    signUpLink: 'Sign up',


    // Profile Setup
    profileTitle: 'Tell us about you!',
    profileSubtitle: 'This helps our AI tailor content just for you.',
    profileNameLabel: 'Your Name',
    profileNicheLabel: 'Your Primary Content Niche',
    profileNichePlaceholder: 'e.g., "Software Development"',
    profileAddNiche: 'Add Niche',
    profileButton: 'Get Started',

    // Dashboard
    dashboardTitle: 'Dashboard',
    dashboardSubtitle: 'Your creative workspace.',
    newCarouselButton: 'Create New Carousel',
    tutorialButton: 'User Guide',
    statsTotalCarousels: 'Total Carousels',
    statsDownloads: 'Downloads',
    statsMostUsedCategory: 'Most Used Category',
    historyTitle: 'Your History',
    historyEditButton: 'Edit',
    historyEmpty: "You haven't created any carousels yet.",
    historyEmptyHint: 'Click "Create New Carousel" to get started!',
    deleteCarouselConfirm: 'Are you sure you want to delete this carousel? This action cannot be undone.',
    clearHistoryConfirm: 'Are you sure you want to delete all your carousel history? This action cannot be undone.',
    clearAllHistoryButton: 'Clear All History',
    deleteAriaLabel: 'Delete Carousel',


    // Generator
    generator: 'Generator',
    generatorStep1Title: '1. Enter Your Idea',
    generatorTopicLabel: "What's your carousel about?",
    generatorTopicPlaceholder: "e.g., '5 tips for growing on Instagram in 2025'",
    generatorNicheGeneral: 'General',
    generatorStep2Title: '2. Customize Your Design',
    generatorStyleLabel: 'Style',
    generatorAspectRatioLabel: 'Aspect Ratio',
    generatorFontLabel: 'Font',
    generatorBrandingLabel: 'Branding (@username)',
    brandingColorLabel: 'Branding Color',
    brandingOpacityLabel: 'Branding Opacity',
    brandingPositionLabel: 'Branding Position',
    brandingSizeLabel: 'Branding Size',
    generatorBrandingPlaceholder: '@username',
    generatorBgColorLabel: 'BG Color',
    generatorFontColorLabel: 'Font Color',
    generatorBgOpacityLabel: 'Background Opacity',
    headlineColorLabel: 'Headline Color',
    bodyColorLabel: 'Body Color',
    generatorHeadlineSizeLabel: 'Headline Size',
    generatorBodySizeLabel: 'Body Size',
    generatorCustomBgLabel: 'Background Visual',
    generatorRemoveBgButton: 'Remove visual',
    generatorCreateButton: 'Create Carousel!',
    generatorGeneratingButton: 'Generating...',
    generatorAssistantButton: 'AI Assistant',
    generatorCaptionButton: 'Generate Caption',
    generatorThreadButton: 'Convert to Thread',
    generatorStep3Title: '3. Edit Your Content',
    generatorHeadlineLabel: 'Headline',
    generatorBodyLabel: 'Body Text',
    generatorVisualPromptLabel: 'Visual Prompt',
    generatorMoveSlideLabel: 'Move Slide',
    regenerateHeadlineAria: 'Regenerate headline',
    regenerateBodyAria: 'Regenerate body text',
    downloadAllButton: 'Download All',
    downloadingButton: 'Downloading...',
    previewEmptyTitle: "Let's create something amazing!",
    previewEmptySubtitleDesktop: 'Fill in the details on the left and click "Create Carousel!" to begin.',
    previewEmptySubtitleMobile: 'Fill in the details above and click "Create Carousel!" to begin.',
    errorTitle: 'An Error Occurred',
    errorUnknown: 'An unknown error occurred.',
    errorProfileFetch: 'There was a problem loading your profile. This might be due to a network issue or an incomplete account setup. Please try logging in again.',
    errorImageGen: 'Failed to generate image. The AI may have refused the prompt for safety reasons.',
    errorCaptionGen: 'Failed to generate caption.',
    errorThreadGen: 'Failed to generate thread.',
    errorDownload: 'Sorry, there was an issue creating the download file.',
    errorHistoryTooLarge: "Could not save your work. The carousel is too large for your browser's local storage. This can happen with many high-resolution images. Please try reducing the number of images.",
    
    // Storage Warning
    storageWarningTitle: 'Storage Space Running Low',
    storageWarningDescription: 'Your browser storage is almost full. To continue saving carousels, you need to free up space.',
    storageInfo: 'Current Situation:',
    storageInfoCarousels: 'You have {{count}} carousels saved',
    storageInfoImages: 'High-resolution images take up significant space',
    storageInfoLimit: 'Browser limit: ~5-10MB per website',
    storageSolutions: 'Choose a solution:',
    storageClearOld: 'Clear Old Carousels',
    storageClearOldDesc: 'Keep only the 5 most recent carousels',
    storageDownloadAndClear: 'Download Current & Clear All',
    storageDownloadAndClearDesc: 'Download current carousel, then clear all history to free maximum space',
    errorQuotaExceeded: 'You have exceeded your API quota. Please check your usage. For more info, visit <a href="{{link}}" target="_blank" rel="noopener noreferrer" class="font-semibold underline hover:text-red-800 dark:hover:text-red-300">Google AI Rate Limits</a>.',
    errorInvalidApiKey: 'Your Google AI API Key seems to be invalid or is missing. Please verify your key in the settings.',
    errorApiKeyNotConfigured: 'API Key is not configured. Please add your Google AI API Key in the settings.',
    errorVeoKeyNotFound: 'Video generation failed. The API key was not found or has expired. Please <a href="https://aistudio.google.com/app/u/1/apikey" target="_blank" rel="noopener noreferrer" class="font-semibold underline hover:text-red-800 dark:hover:text-red-300">select your key</a> again. This may also happen if your project does not have billing enabled.',
    generatingContentMessage: 'Crafting your carousel content...',
    generatingImageMessage: 'Generating image {{current}} of {{total}}...',
    generatingVideoMessage: 'Generating video... this may take a few minutes.',
    applyTo: 'Apply to:',
    applyToAll: 'All Slides',
    applyToSelected: 'Selected Slide',
    uploadVisual: 'Upload',
    removeButton: 'Remove',
    generateImageButton: 'Image',
    generateVideoButton: 'Video',
    generateAllImagesButton: 'Generate All Images',
    applyBrandKit: 'Apply Brand Kit',
    generatorSlideNumberLabel: 'Slide Number',
    slideNumberColorLabel: 'Number Color',
    slideNumberOpacityLabel: 'Opacity',
    slideNumberPositionLabel: 'Position',
    slideNumberSizeLabel: 'Number Size',
    magicCreateLabel: 'Magic Create ✨',
    magicCreateHint: 'Automatically generate an image for every slide.',
    suggestDesignButton: 'Suggest Design with AI',
    suggestingDesignMessage: 'Analyzing your topic to suggest a design...',
    refineImagePrompt: 'Refine Image',
    refineImagePlaceholder: 'e.g., "make the background a sunset"',
    refineImageButton: 'Refine',

    // Loader
    initializingProfile: 'Initializing profile...',

    // SlideCard
    generatingVisual: 'Generating visual...',

    // AiAssistantModal
    assistantTitle: 'AI Assistant',
    assistantSubtitle1: 'Stuck? Get some ideas for your carousel about "',
    assistantSubtitle2: '".',
    getHookButton: 'Get Hook Ideas',
    getCTAButton: 'Get CTA Ideas',
    assistantEmpty: 'Select a category above to see suggestions.',
    assistantApplyButton: 'Apply',
    assistantApplyHint: 'Select a slide in the preview to apply a suggestion.',

    // CaptionModal
    captionModalTitle: 'AI Caption Generator',
    captionModalSubtitle1: 'Here is a suggested caption for your carousel about "',
    captionModalSubtitle2: '".',
    captionModalCopyButton: 'Copy Caption',
    captionModalCopiedButton: 'Copied!',
    captionModalEmpty: 'Generate a caption to see the result here.',

    // ThreadModal
    threadModalTitle: 'ThreadMate: AI Thread Converter',
    threadModalSubtitle: 'Your carousel content, repurposed for Threads/X.',
    threadModalCopyButton: 'Copy Thread',
    threadModalCopiedButton: 'Copied!',
    threadModalGenerating: 'Repurposing your content...',

    // SettingsModal
    settingsTitle: 'Settings',
    aiModelLabel: 'AI Model',
    aiModelHint: "Choose your preferred AI model. 'Flash' is faster, while 'Pro' is more powerful for complex topics.",
    apiKeyLabel: 'Google AI API Key',
    apiKeyPlaceholder: 'Enter your Google AI API key',
    apiKeyHint: 'Your API key is stored securely in your browser and is required for all AI features.',
    apiKeyHintGuide: 'New? See the user guide to get your key.',
    systemPromptLabel: 'System Prompt',
    systemPromptPlaceholder: 'e.g., You are a witty content creator...',
    setDefaultButton: 'Set to default',
    cancelButton: 'Cancel',
    saveButton: 'Save Changes',
    savedButton: 'Saved!',
    donate: 'Buy me a coffee',
    brandKitTitle: 'Brand Kit',
    brandKitSubtitle: 'Set your brand colors, fonts, and logo for one-click styling.',
    brandKitPrimaryColor: 'Primary Color',
    brandKitSecondaryColor: 'Secondary Color',
    brandKitTextColor: 'Text Color',
    brandKitHeadlineFont: 'Headline Font',
    brandKitBodyFont: 'Body Font',
    brandKitLogo: 'Logo',
    brandKitUploadLogo: 'Upload Logo',
    brandKitBrandingText: 'Branding Text',
    settingsBrandingPlaceholder: '@username',
    
    // Credits System
    credits: 'Credits',
    credit: 'credit',
    clickToTopUp: 'Click to top up credits',
    insufficientCredits: 'Insufficient Credits',
    insufficientCreditsDesc: 'You don\'t have enough credits to complete this operation.',
    operation: 'Operation',
    required: 'Required',
    yourBalance: 'Your Balance',
    needed: 'Needed',
    topUpCredits: 'Top Up Credits',
    currentBalance: 'Current Balance',
    popular: 'POPULAR',
    bonus: 'bonus',
    whatYouGet: 'What you get with credits',
    purchase: 'Purchase',
    selectPackage: 'Select a package',
    creditNote: 'Credits never expire.',
    securePayment: 'Secure payment processing.',
    creditCost: '{{cost}} credits',
    
    // Voucher System
    settings: 'Settings',
    redeemVoucher: 'Redeem Voucher',
    voucherCode: 'Voucher Code',
    voucherDescription: 'Enter your voucher code to get free credits',
    voucherCodeRequired: 'Please enter a voucher code',
    voucherRedeemSuccess: 'Success! {{credits}} credits added to your account',
    voucherRedeemFailed: 'Invalid or expired voucher code',
    voucherRedeemError: 'Failed to redeem voucher. Please try again.',
    voucherHint: 'Voucher codes are case-insensitive and can contain letters, numbers, and hyphens',
    redeeming: 'Redeeming...',
    redeemNow: 'Redeem Now',
    
    // Tutorial Screen
    tutorial: {
      title: 'CarouMate User Guide',
      downloadPDF: 'Download as PDF',
      backToDashboard: 'Back to Dashboard',
      generatingPDF: 'Generating PDF...',
      content: {
        welcome: 'Welcome to CarouMate!',
        intro: 'This guide will walk you through setting up and using CarouMate to create amazing carousels.',
        sections: [
          {
            title: '1. Getting Your Google AI API Key',
            content: [
              { type: 'p', text: 'CarouMate uses the Google Gemini API to power its AI features. To use these features, you\'ll need a free API key from Google AI Studio.' },
              { type: 'ol', items: [
                'Go to <a href="https://aistudio.google.com/" target="_blank" rel="noopener noreferrer" style="color: blue; text-decoration: underline;">Google AI Studio</a>.',
                'Sign in with your Google account.',
                'Click on the <strong>"Get API Key"</strong> button (usually on the bottom left).',
                'Click <strong>"Create API key in new project"</strong>. A new key will be generated for you.',
                'Copy the generated API key. It\'s a long string of letters and numbers.',
              ]}
            ]
          },
          {
            title: '2. Setting Up CarouMate',
            content: [
              { type: 'p', text: 'Once you have your API key, you need to add it to CarouMate.' },
              { type: 'ol', items: [
                'In CarouMate, click the <strong>Settings</strong> icon (the gear symbol) in the header.',
                'Find the <strong>"Google AI API Key"</strong> field.',
                'Paste your copied API key into this field.',
                'Click <strong>"Save Changes"</strong>. Your key is stored securely in your browser\'s local storage and is never sent to our servers.',
              ]}
            ]
          },
          {
            title: '3. Creating Your First Carousel',
            content: [
              { type: 'p', text: 'Now you\'re ready to create!' },
              { type: 'dl', items: [
                { dt: '<strong>Step 1: Enter Your Idea</strong>', dd: 'In the Generator, type the topic for your carousel. Be descriptive! For example, instead of "Fitness", try "5 beginner-friendly exercises for busy professionals". Then select your content niche from the dropdown below.' },
                { dt: '<strong>Step 2: Customize Your Design</strong>', dd: 'Choose a style, aspect ratio, font, colors, and add your branding (like your Instagram @username). These are your global settings.' },
                { dt: '<strong>Step 3: Generate!</strong>', dd: 'Click the "Create Carousel!" button. The AI will generate 5-7 slides with headlines, body text, and ideas for visuals.' },
                { dt: '<strong>Step 4: Edit & Refine</strong>', dd: [
                  'Click on any slide in the preview to select it.',
                  'The left panel will now show the content for the selected slide.',
                  'You can edit the text directly, regenerate parts of it using the Refresh icon (the circular arrows), and format it using the toolbar.',
                  'Use the visual tools to upload your own image or generate one with AI based on the visual prompt.',
                  'Adjust colors and background images for individual slides by selecting a slide and using the design controls.',
                ]},
                { dt: '<strong>Step 5: Download</strong>', dd: 'Once you\'re happy with your carousel, click "Download All". A .zip file containing all your slides as high-resolution PNG images will be downloaded, ready to post!' },
              ]}
            ]
          },
          {
            title: 'Pro Tips',
            content: [
              { type: 'ul', items: [
                '<strong>Multiple Niches:</strong> You can add multiple content niches in your profile setup. This lets you easily switch between different content strategies in the Generator.',
                '<strong>Brand Kit:</strong> Set up your Brand Kit in the Settings modal for one-click application of your brand\'s colors, fonts, and logo.',
                '<strong>AI Assistant:</strong> Stuck on your first or last slide? Use the AI Assistant to generate ideas for hooks (intro slides) and calls-to-action (outro slides).',
                '<strong>Hashtag Generator:</strong> Click "Generate Hashtags" to get a list of relevant hashtags for your topic, ready to copy and paste.',
                '<strong>Thread Converter:</strong> Repurpose your content for Threads or X (Twitter) with one click using the "Convert to Thread" button.',
              ]}
            ]
          }
        ]
      }
    },
  },
  id: {
    // Header
    welcome: 'Selamat datang, {{name}}!',
    logout: 'Keluar',
    settingsAriaLabel: 'Buka pengaturan',
    languageAriaLabel: 'Ubah bahasa',
    toggleThemeAriaLabel: 'Ganti tema',

    // Login Screen
    signIn: 'Masuk',
    signUp: 'Daftar',
    loginTitle: 'Selamat Datang di CarouMate',
    loginSubtitle: 'Partner AI Anda untuk membuat carousel media sosial yang memukau dalam hitungan menit.',
    loginButton: 'Hasilkan Carousel Anda Seketika',
    heroTagline: 'CarouMate AI',
    heroTitle1: 'Buat Carousel Viral',
    heroTitle2: 'dalam Menit',
    featuresTitle: 'Fitur',
    featuresSubtitle: 'Semua yang Anda butuhkan untuk menjadi viral',
    featuresDescription: 'Berhentilah membuang waktu untuk desain yang membosankan. Fokus pada pesan Anda, dan biarkan AI kami yang mengurus sisanya.',
    feature1Title: 'Pembuatan Konten AI',
    feature1Description: 'Hasilkan judul, isi teks, dan ide visual yang menarik dari satu topik.',
    feature2Title: 'Kustomisasi Mendalam',
    feature2Description: 'Sesuaikan setiap aspek carousel Anda, mulai dari font dan warna hingga tata letak dan branding.',
    feature3Title: 'Unduh Instan',
    feature3Description: 'Ekspor seluruh carousel Anda sebagai gambar beresolusi tinggi, siap untuk diposting.',
    
    // Auth Modals
    signUpTitle: 'Buat akun Anda',
    signUpSubtitle: 'Selamat datang! Silakan isi detail untuk memulai.',
    signInTitle: 'Masuk ke akun Anda',
    signInSubtitle: 'Selamat datang kembali! Silakan masukkan detail Anda.',
    continueWithGoogle: 'Lanjutkan dengan Google',
    orDivider: 'atau',
    firstNameLabel: 'Nama depan',
    lastNameLabel: 'Nama belakang',
    optionalLabel: 'Opsional',
    usernameLabel: 'Nama pengguna',
    emailLabel: 'Alamat email',
    emailPlaceholder: 'Masukkan alamat email Anda',
    passwordLabel: 'Kata sandi',
    passwordPlaceholder: 'Masukkan kata sandi Anda',
    continueButton: 'Lanjutkan',
    signInButton: 'Masuk',
    alreadyHaveAccount: 'Sudah punya akun?',
    dontHaveAccount: 'Belum punya akun?',
    signUpLink: 'Daftar',

    // Profile Setup
    profileTitle: 'Beri tahu kami tentang Anda!',
    profileSubtitle: 'Ini membantu AI kami menyesuaikan konten khusus untuk Anda.',
    profileNameLabel: 'Nama Anda',
    profileNicheLabel: 'Niche Konten Utama Anda',
    profileNichePlaceholder: 'cth., "Pengembangan Perangkat Lunak"',
    profileAddNiche: 'Tambah Niche',
    profileButton: 'Mulai',

    // Dashboard
    dashboardTitle: 'Dasbor',
    dashboardSubtitle: 'Ruang kerja kreatif Anda.',
    newCarouselButton: 'Buat Carousel Baru',
    tutorialButton: 'Panduan Pengguna',
    statsTotalCarousels: 'Total Carousel',
    statsDownloads: 'Unduhan',
    statsMostUsedCategory: 'Kategori Paling Banyak Digunakan',
    historyTitle: 'Riwayat Anda',
    historyEditButton: 'Ubah',
    historyEmpty: 'Anda belum membuat carousel apa pun.',
    historyEmptyHint: 'Klik "Buat Carousel Baru" untuk memulai!',
    deleteCarouselConfirm: 'Anda yakin ingin menghapus carousel ini? Tindakan ini tidak dapat dibatalkan.',
    clearHistoryConfirm: 'Anda yakin ingin menghapus seluruh riwayat carousel Anda? Tindakan ini tidak dapat dibatalkan.',
    clearAllHistoryButton: 'Hapus Semua Riwayat',
    deleteAriaLabel: 'Hapus Carousel',

    // Generator
    generator: 'Generator',
    generatorStep1Title: '1. Masukkan Ide Anda',
    generatorTopicLabel: 'Tentang apa carousel Anda?',
    generatorTopicPlaceholder: "cth., '5 tips untuk berkembang di Instagram pada 2025'",
    generatorNicheGeneral: 'Umum',
    generatorStep2Title: '2. Sesuaikan Desain Anda',
    generatorStyleLabel: 'Gaya',
    generatorAspectRatioLabel: 'Rasio Aspek',
    generatorFontLabel: 'Font',
    generatorBrandingLabel: 'Branding (@username)',
    brandingColorLabel: 'Warna Branding',
    brandingOpacityLabel: 'Opasitas Branding',
    brandingPositionLabel: 'Posisi Branding',
    brandingSizeLabel: 'Ukuran Branding',
    generatorBrandingPlaceholder: '@username',
    generatorBgColorLabel: 'Warna Latar',
    generatorFontColorLabel: 'Warna Font',
    generatorBgOpacityLabel: 'Opasitas Latar',
    headlineColorLabel: 'Warna Judul',
    bodyColorLabel: 'Warna Teks Isi',
    generatorHeadlineSizeLabel: 'Ukuran Judul',
    generatorBodySizeLabel: 'Ukuran Teks Isi',
    generatorCustomBgLabel: 'Visual Latar',
    generatorRemoveBgButton: 'Hapus Visual',
    generatorCreateButton: 'Buat Carousel!',
    generatorGeneratingButton: 'Membuat...',
    generatorAssistantButton: 'Asisten AI',
    generatorCaptionButton: 'Buat Caption',
    generatorThreadButton: 'Ubah jadi Thread',
    generatorStep3Title: '3. Edit Konten Anda',
    generatorHeadlineLabel: 'Judul',
    generatorBodyLabel: 'Teks Isi',
    generatorVisualPromptLabel: 'Prompt Visual',
    generatorMoveSlideLabel: 'Pindahkan Slide',
    regenerateHeadlineAria: 'Buat ulang judul',
    regenerateBodyAria: 'Buat ulang isi teks',
    downloadAllButton: 'Unduh Semua',
    downloadingButton: 'Mengunduh...',
    previewEmptyTitle: 'Ayo buat sesuatu yang luar biasa!',
    previewEmptySubtitleDesktop: 'Isi detail di sebelah kiri dan klik "Buat Carousel!" untuk memulai.',
    previewEmptySubtitleMobile: 'Isi detail di atas dan klik "Buat Carousel!" untuk memulai.',
    errorTitle: 'Terjadi Kesalahan',
    errorUnknown: 'Terjadi kesalahan yang tidak diketahui.',
    errorProfileFetch: 'Terjadi masalah saat memuat profil Anda. Ini mungkin karena masalah jaringan atau pengaturan akun yang belum lengkap. Silakan coba masuk lagi.',
    errorImageGen: 'Gagal membuat gambar. AI mungkin menolak prompt karena alasan keamanan.',
    errorCaptionGen: 'Gagal membuat caption.',
    errorThreadGen: 'Gagal membuat thread.',
    errorDownload: 'Maaf, terjadi masalah saat membuat file unduhan.',
    errorHistoryTooLarge: "Tidak dapat menyimpan pekerjaan Anda. Carousel terlalu besar untuk penyimpanan lokal browser Anda. Ini bisa terjadi jika ada banyak gambar beresolusi tinggi. Silakan coba kurangi jumlah gambar.",
    
    // Storage Warning
    storageWarningTitle: 'Ruang Penyimpanan Hampir Penuh',
    storageWarningDescription: 'Penyimpanan browser Anda hampir penuh. Untuk terus menyimpan carousel, Anda perlu mengosongkan ruang.',
    storageInfo: 'Situasi Saat Ini:',
    storageInfoCarousels: 'Anda memiliki {{count}} carousel tersimpan',
    storageInfoImages: 'Gambar beresolusi tinggi memakan banyak ruang',
    storageInfoLimit: 'Batas browser: ~5-10MB per website',
    storageSolutions: 'Pilih solusi:',
    storageClearOld: 'Hapus Carousel Lama',
    storageClearOldDesc: 'Simpan hanya 5 carousel terbaru',
    storageDownloadAndClear: 'Download Saat Ini & Hapus Semua',
    storageDownloadAndClearDesc: 'Download carousel aktif, lalu hapus semua riwayat untuk maksimalkan ruang kosong',
    errorQuotaExceeded: 'Anda telah melampaui kuota API Anda. Silakan periksa penggunaan Anda. Untuk info lebih lanjut, kunjungi <a href="{{link}}" target="_blank" rel="noopener noreferrer" class="font-semibold underline hover:text-red-800 dark:hover:text-red-300">Batas Kuota Google AI</a>.',
    errorInvalidApiKey: 'Kunci API Google AI Anda tampaknya tidak valid atau hilang. Harap verifikasi kunci Anda di pengaturan.',
    errorApiKeyNotConfigured: 'Kunci API tidak dikonfigurasi. Harap tambahkan Kunci API Google AI Anda di pengaturan.',
    errorVeoKeyNotFound: 'Gagal membuat video. Kunci API tidak ditemukan atau kedaluwarsa. Silakan <a href="https://aistudio.google.com/app/u/1/apikey" target="_blank" rel="noopener noreferrer" class="font-semibold underline hover:text-red-800 dark:hover:text-red-300">pilih kunci Anda</a> lagi. Ini juga bisa terjadi jika proyek Anda belum mengaktifkan penagihan.',
    generatingContentMessage: 'Menyusun konten carousel Anda...',
    generatingImageMessage: 'Menghasilkan gambar {{current}} dari {{total}}...',
    generatingVideoMessage: 'Membuat video... ini mungkin memakan waktu beberapa menit.',
    applyTo: 'Terapkan ke:',
    applyToAll: 'Semua Slide',
    applyToSelected: 'Slide Terpilih',
    uploadVisual: 'Unggah',
    removeButton: 'Hapus',
    generateImageButton: 'Gambar',
    generateVideoButton: 'Video',
    generateAllImagesButton: 'Hasilkan Semua Gambar',
    applyBrandKit: 'Terapkan Brand Kit',
    generatorSlideNumberLabel: 'Nomor Slide',
    slideNumberColorLabel: 'Warna Nomor',
    slideNumberOpacityLabel: 'Opasitas',
    slideNumberPositionLabel: 'Posisi',
    slideNumberSizeLabel: 'Ukuran Nomor',
    magicCreateLabel: 'Magic Create ✨',
    magicCreateHint: 'Secara otomatis menghasilkan gambar untuk setiap slide.',
    suggestDesignButton: 'Sarankan Desain (AI)',
    suggestingDesignMessage: 'Menganalisis topik Anda untuk menyarankan desain...',
    refineImagePrompt: 'Sempurnakan Gambar',
    refineImagePlaceholder: 'cth., "jadikan latar belakangnya matahari terbenam"',
    refineImageButton: 'Sempurnakan',

    // Loader
    initializingProfile: 'Menginisialisasi profil...',

    // SlideCard
    generatingVisual: 'Membuat visual...',

    // AiAssistantModal
    assistantTitle: 'Asisten AI',
    assistantSubtitle1: 'Buntu? Dapatkan beberapa ide untuk carousel Anda tentang "',
    assistantSubtitle2: '".',
    getHookButton: 'Dapatkan Ide Hook',
    getCTAButton: 'Dapatkan Ide CTA',
    assistantEmpty: 'Pilih kategori di atas untuk melihat saran.',
    assistantApplyButton: 'Terapkan',
    assistantApplyHint: 'Pilih slide di pratinjau untuk menerapkan saran.',
    
    // CaptionModal
    captionModalTitle: 'Generator Caption AI',
    captionModalSubtitle1: 'Berikut adalah saran caption untuk carousel Anda tentang "',
    captionModalSubtitle2: '".',
    captionModalCopyButton: 'Salin Caption',
    captionModalCopiedButton: 'Tersalin!',
    captionModalEmpty: 'Buat caption untuk melihat hasilnya di sini.',

    // ThreadModal
    threadModalTitle: 'ThreadMate: Konverter Thread AI',
    threadModalSubtitle: 'Konten carousel Anda, diubah formatnya untuk Threads/X.',
    threadModalCopyButton: 'Salin Thread',
    threadModalCopiedButton: 'Tersalin!',
    threadModalGenerating: 'Mengubah format konten Anda...',

    // SettingsModal
    settingsTitle: 'Pengaturan',
    aiModelLabel: 'Model AI',
    aiModelHint: "Pilih model AI yang Anda inginkan. 'Flash' lebih cepat, sedangkan 'Pro' lebih kuat untuk topik yang kompleks.",
    apiKeyLabel: 'Kunci API Google AI',
    apiKeyPlaceholder: 'Masukkan kunci API Google AI Anda',
    apiKeyHint: 'Kunci API Anda disimpan dengan aman di browser Anda dan diperlukan untuk semua fitur AI.',
    apiKeyHintGuide: 'Pengguna baru? Lihat panduan penggunaan untuk mendapatkan kunci Anda.',
    systemPromptLabel: 'Prompt Sistem',
    systemPromptPlaceholder: 'cth., Anda adalah seorang pembuat konten yang jenaka...',
    setDefaultButton: 'Kembalikan ke default',
    cancelButton: 'Batal',
    saveButton: 'Simpan Perubahan',
    savedButton: 'Tersimpan!',
    donate: 'Traktir Kopi',
    brandKitTitle: 'Brand Kit',
    brandKitSubtitle: 'Atur warna, font, dan logo merek Anda untuk styling sekali klik.',
    brandKitPrimaryColor: 'Warna Primer',
    brandKitSecondaryColor: 'Warna Sekunder',
    brandKitTextColor: 'Warna Teks',
    brandKitHeadlineFont: 'Font Judul',
    brandKitBodyFont: 'Font Isi',
    brandKitLogo: 'Logo',
    brandKitUploadLogo: 'Unggah Logo',
    brandKitBrandingText: 'Teks Branding',
    settingsBrandingPlaceholder: '@username',

    // Credits System
    credits: 'Kredit',
    credit: 'kredit',
    clickToTopUp: 'Klik untuk isi ulang kredit',
    insufficientCredits: 'Kredit Tidak Cukup',
    insufficientCreditsDesc: 'Anda tidak memiliki cukup kredit untuk menyelesaikan operasi ini.',
    operation: 'Operasi',
    required: 'Diperlukan',
    yourBalance: 'Saldo Anda',
    needed: 'Dibutuhkan',
    topUpCredits: 'Isi Ulang Kredit',
    currentBalance: 'Saldo Saat Ini',
    popular: 'POPULER',
    bonus: 'bonus',
    whatYouGet: 'Apa yang Anda dapatkan dengan kredit',
    purchase: 'Beli',
    selectPackage: 'Pilih paket',
    creditNote: 'Kredit tidak pernah kadaluarsa.',
    securePayment: 'Proses pembayaran aman.',
    creditCost: '{{cost}} kredit',

    // Voucher System
    settings: 'Pengaturan',
    redeemVoucher: 'Tukar Voucher',
    voucherCode: 'Kode Voucher',
    voucherDescription: 'Masukkan kode voucher untuk mendapat kredit gratis',
    voucherCodeRequired: 'Silakan masukkan kode voucher',
    voucherRedeemSuccess: 'Berhasil! {{credits}} kredit ditambahkan ke akun Anda',
    voucherRedeemFailed: 'Kode voucher tidak valid atau sudah kadaluarsa',
    voucherRedeemError: 'Gagal menukar voucher. Silakan coba lagi.',
    voucherHint: 'Kode voucher tidak sensitif huruf besar/kecil dan dapat berisi huruf, angka, dan tanda hubung',
    redeeming: 'Menukar...',
    redeemNow: 'Tukar Sekarang',

    // Tutorial Screen
    tutorial: {
      title: 'Panduan Pengguna CarouMate',
      downloadPDF: 'Unduh sebagai PDF',
      backToDashboard: 'Kembali ke Dasbor',
      generatingPDF: 'Membuat PDF...',
      content: {
        welcome: 'Selamat Datang di CarouMate! 🎨',
        intro: 'Platform AI untuk membuat carousel Instagram profesional dalam hitungan menit. Panduan ini akan membantu Anda memaksimalkan semua fitur CarouMate.',
        sections: [
          {
            title: '1. 🎁 Welcome Bonus & Sistem Kredit',
            content: [
              { type: 'p', text: '<strong>Selamat!</strong> Anda mendapat <strong>100 kredit gratis</strong> saat sign up. Kredit digunakan untuk mengakses fitur AI.' },
              { type: 'p', text: '<strong>Biaya per Operasi:</strong>' },
              { type: 'ul', items: [
                '📝 <strong>Generate Carousel:</strong> 5 kredit - Buat 5-10 slides dengan konten lengkap',
                '🖼️ <strong>Generate Image:</strong> 3 kredit - 1 gambar profesional AI-generated',
                '✨ <strong>Generate All Images (bulk):</strong> 2 kredit per gambar - Hemat 33%!',
                '🎥 <strong>Generate Video:</strong> 10 kredit - Video background berkualitas tinggi',
                '💬 <strong>Generate Caption:</strong> 2 kredit - Caption Instagram engaging',
                '🧵 <strong>Generate Thread:</strong> 3 kredit - Convert ke Twitter/X thread',
                '✏️ <strong>Edit Image:</strong> 4 kredit - Edit gambar dengan AI',
                '🔄 <strong>Regenerate Content:</strong> 2 kredit - Regenerate headline/body',
              ]},
              { type: 'p', text: '💡 <strong>Contoh:</strong> Magic Create dengan 5 slides = 5 (carousel) + 10 (images) = <strong>15 kredit</strong>' },
              { type: 'p', text: '🔄 <strong>Auto Refund:</strong> Jika operasi gagal, kredit otomatis dikembalikan 100%!' },
            ]
          },
          {
            title: '2. 💳 Cara Top Up Kredit',
            content: [
              { type: 'p', text: 'Jika kredit habis, Anda bisa isi ulang dengan mudah:' },
              { type: 'ol', items: [
                'Klik <strong>icon kredit</strong> di header (biru, tampil saldo)',
                'Pilih paket kredit yang sesuai',
                'Klik <strong>"Beli"</strong>',
                'Lakukan pembayaran via Midtrans/Xendit',
                'Kredit otomatis masuk ke akun Anda',
              ]},
              { type: 'p', text: '<strong>Paket Tersedia:</strong>' },
              { type: 'ul', items: [
                '💎 <strong>Starter:</strong> 50 kredit - Rp 75.000',
                '💎 <strong>Basic:</strong> 100+10 bonus = 110 kredit - Rp 135.000',
                '⭐ <strong>Popular:</strong> 250+50 bonus = 300 kredit - Rp 300.000 (Best Value!)',
                '💎 <strong>Pro:</strong> 500+100 bonus = 600 kredit - Rp 525.000',
                '💎 <strong>Ultimate:</strong> 1000+300 bonus = 1300 kredit - Rp 900.000 (Hemat 54%!)',
              ]},
              { type: 'p', text: '♾️ <strong>Kredit tidak pernah expired!</strong> Gunakan kapan saja Anda mau.' },
            ]
          },
          {
            title: '3. 🎨 Membuat Carousel Pertama Anda',
            content: [
              { type: 'p', text: '<strong>Dua cara membuat carousel:</strong>' },
              { type: 'dl', items: [
                { 
                  dt: '📝 <strong>Generate Carousel (Regular)</strong> - 5 kredit', 
                  dd: [
                    '<strong>1.</strong> Click "Generate Carousel"',
                    '<strong>2.</strong> Masukkan topic (contoh: "10 Tips Instagram Marketing")',
                    '<strong>3.</strong> Pilih niche & preferences (colors, fonts, aspect ratio)',
                    '<strong>4.</strong> Click "Generate"',
                    '<strong>5.</strong> Hasil: 5-10 slides dengan text lengkap (tanpa gambar)',
                    '💡 Gambar bisa ditambahkan manual atau generate terpisah',
                  ]
                },
                { 
                  dt: '✨ <strong>Magic Create (Recommended)</strong> - 15 kredit (5 slides)', 
                  dd: [
                    '<strong>1.</strong> Click "Magic Create"',
                    '<strong>2.</strong> Masukkan topic',
                    '<strong>3.</strong> Click "Generate"',
                    '<strong>4.</strong> Hasil: Carousel lengkap + semua gambar AI-generated',
                    '🚀 <strong>One-click solution!</strong> Langsung siap download',
                  ]
                },
              ]},
              { type: 'p', text: '<strong>Tips Memilih:</strong>' },
              { type: 'ul', items: [
                '✅ <strong>Pakai Magic Create</strong> jika: Butuh cepat, budget cukup, want professional hasil',
                '✅ <strong>Pakai Regular</strong> jika: Budget terbatas, mau custom gambar sendiri, testing ide',
              ]},
            ]
          },
          {
            title: '4. 🖼️ Generate & Edit Images',
            content: [
              { type: 'p', text: '<strong>3 cara menambah images ke slides:</strong>' },
              { type: 'dl', items: [
                { 
                  dt: '1️⃣ <strong>Generate Single Image</strong> - 3 kredit', 
                  dd: 'Select slide → Click "Generate Image" → AI buat gambar sesuai visual prompt'
                },
                { 
                  dt: '2️⃣ <strong>Generate All Images (Bulk)</strong> - 2 kredit per slide', 
                  dd: 'Click "Generate All Images" → Hemat 33%! Semua slides dapat gambar sekaligus'
                },
                { 
                  dt: '3️⃣ <strong>Upload Custom</strong> - Gratis', 
                  dd: 'Click "Upload" → Pilih file dari computer (max 4MB)'
                },
              ]},
              { type: 'p', text: '<strong>Edit Image dengan AI:</strong>' },
              { type: 'ul', items: [
                'Select slide dengan gambar',
                'Click "Edit Image" (4 kredit)',
                'Masukkan edit prompt (contoh: "Add blue sky", "Make it darker")',
                'AI akan edit gambar sesuai instruksi',
              ]},
            ]
          },
          {
            title: '5. 🎥 Generate Video Backgrounds',
            content: [
              { type: 'p', text: 'Buat video backgrounds untuk slide yang lebih engaging:' },
              { type: 'ol', items: [
                'Select slide yang ingin diberi video',
                'Click <strong>"Generate Video"</strong> (10 kredit)',
                'Tunggu 60-120 detik (video lebih lama dari image)',
                'Video otomatis jadi background slide',
              ]},
              { type: 'p', text: '⚠️ <strong>Catatan:</strong> Video tidak disimpan di localStorage karena ukuran besar. Download carousel untuk backup.' },
            ]
          },
          {
            title: '6. 💬 Generate Caption & Thread',
            content: [
              { type: 'p', text: '<strong>Caption Generator (2 kredit):</strong>' },
              { type: 'ul', items: [
                'Finish edit carousel',
                'Click "Generate Caption"',
                'AI buatkan caption engaging dengan hook, body, CTA',
                'Copy caption dan paste ke Instagram',
              ]},
              { type: 'p', text: '<strong>Thread Generator (3 kredit):</strong>' },
              { type: 'ul', items: [
                'Finish edit carousel',
                'Click "Generate Thread"',
                'AI convert carousel ke format Twitter/X thread',
                'Copy thread dan paste ke Twitter',
              ]},
            ]
          },
          {
            title: '7. 🎟️ Redeem Voucher',
            content: [
              { type: 'p', text: 'Punya kode voucher? Tukar untuk dapat kredit gratis!' },
              { type: 'ol', items: [
                'Click <strong>profile picture</strong> di header',
                'Pilih <strong>"Redeem Voucher"</strong>',
                'Masukkan kode voucher (uppercase otomatis)',
                'Click <strong>"Redeem Now"</strong>',
                'Kredit langsung masuk ke akun Anda!',
              ]},
              { type: 'p', text: '<strong>Demo Voucher Codes:</strong>' },
              { type: 'ul', items: [
                '🎁 <strong>WELCOME100</strong> - 100 kredit gratis (1x use)',
                '🎁 <strong>BONUS50</strong> - 50 kredit gratis',
                '🎁 <strong>PROMO25</strong> - 25 kredit gratis',
                '🎁 <strong>TEST10</strong> - 10 kredit gratis (unlimited)',
              ]},
            ]
          },
          {
            title: '8. 📥 Download & Export',
            content: [
              { type: 'p', text: '<strong>Download Carousel:</strong>' },
              { type: 'ol', items: [
                'Finish edit semua slides',
                'Click <strong>"Download Carousel"</strong>',
                'Tunggu rendering (10-30 detik)',
                'ZIP file auto-download dengan format: slide-1.png, slide-2.png, dst.',
                'Extract ZIP dan upload ke Instagram!',
              ]},
              { type: 'p', text: '✅ <strong>Format Output:</strong> PNG 1080p, Instagram-ready, high quality' },
            ]
          },
          {
            title: '9. 💡 Tips & Best Practices',
            content: [
              { type: 'p', text: '<strong>Content Tips:</strong>' },
              { type: 'ul', items: [
                '✅ <strong>Topic Spesifik:</strong> "10 Instagram Reels Hooks" lebih baik dari "Instagram Tips"',
                '✅ <strong>Sesuaikan Niche:</strong> Set niche yang tepat untuk hasil lebih relevan',
                '✅ <strong>Review AI Output:</strong> Selalu fact-check dan sesuaikan tone',
                '✅ <strong>Edit Manual:</strong> Tambah personal touch untuk uniqueness',
              ]},
              { type: 'p', text: '<strong>Design Tips:</strong>' },
              { type: 'ul', items: [
                '🎨 <strong>Brand Consistency:</strong> Gunakan color palette brand',
                '🎨 <strong>Less is More:</strong> Max 2-3 warna, 2 font per slide',
                '🎨 <strong>Readability:</strong> High contrast, font min 24px',
                '🎨 <strong>White Space:</strong> Jangan terlalu ramai',
              ]},
              { type: 'p', text: '<strong>Credit Management:</strong>' },
              { type: 'ul', items: [
                '💰 <strong>Magic Create:</strong> Pakai saat budget cukup & butuh cepat',
                '💰 <strong>Bulk Images:</strong> Generate All Images lebih hemat 33%',
                '💰 <strong>Vouchers:</strong> Follow social media untuk dapat kode promo',
                '💰 <strong>Plan Ahead:</strong> Buat content calendar, batch generate',
              ]},
            ]
          },
          {
            title: '10. 🆘 Troubleshooting',
            content: [
              { type: 'p', text: '<strong>Masalah Umum & Solusi:</strong>' },
              { type: 'dl', items: [
                { 
                  dt: '❌ <strong>"Kredit Tidak Cukup"</strong>', 
                  dd: 'Top up kredit atau gunakan voucher. Check saldo di header.' 
                },
                { 
                  dt: '❌ <strong>"Storage Full"</strong>', 
                  dd: 'Click "Clear Old Carousels" atau download & clear all. Setup UploadThing untuk cloud storage.' 
                },
                { 
                  dt: '❌ <strong>"Generation Failed"</strong>', 
                  dd: 'Kredit otomatis di-refund. Coba lagi dengan prompt berbeda atau check API quota.' 
                },
                { 
                  dt: '❌ <strong>"Video Not Playing"</strong>', 
                  dd: 'Video tidak di-save di localStorage. Download carousel untuk backup video.' 
                },
              ]},
              { type: 'p', text: '📧 <strong>Butuh bantuan?</strong> Contact: support@caroumate.app atau join Discord community' },
            ]
          }
        ]
      }
    },
  },
};