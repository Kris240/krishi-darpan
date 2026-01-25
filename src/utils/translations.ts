/**
 * Translation module for Agri App
 * Supports: English, Punjabi, Hindi, Malayalam
 * Last updated: 2025-11-18 - Added Advisory Screen translations
 */

// Translation keys organized by section (Comprehensive)
export const translations = {
  // About app section
  achievements: {
    earlyAdopter: {
      en: "Early Adopter",
      pa: "ਸ਼ੁਰੂਆਤੀ ਵਰਤੋਂਕਾਰ",
      hi: "प्रारंभिक उपयोगकर्ता"
       ,ml: "ആദ്യകാല ഉപയോക്താവ്"
    },
    shcExpert: {
      en: "SHC Expert",
      pa: "SHC ਮਾਹਿਰ",
      hi: "SHC विशेषज्ञ"
       ,ml: "SHC വിദഗ്ധൻ"
    }
  },
  about: {
    featuresTitle: {
      en: "Key Features",
      pa: "ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ",
      hi: "मुख्य विशेषताएँ",
      ml: "പ്രധാന സവിശേഷതകൾ"
    },
    featureWeatherTitle: {
      en: "Weather Insights",
      pa: "ਮੌਸਮ ਜਾਣਕਾਰੀ",
      hi: "मौसम जानकारी",
      ml: "കാലാവസ്ഥ അവലോകനം"
    },
    featureWeatherDesc: {
      en: "Real-time weather forecasts and agricultural advisories tailored to your location",
      pa: "ਤੁਹਾਡੇ ਸਥਾਨ ਲਈ ਅਸਲ-ਸਮੇਂ ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ ਅਤੇ ਖੇਤੀਬਾੜੀ ਸਲਾਹਾਂ",
      hi: "आपके स्थान के लिए वास्तविक समय मौसम पूर्वानुमान और कृषि सलाह",
      ml: "നിങ്ങളുടെ സ്ഥലത്തിനനുസരിച്ച് യഥാർത്ഥകാല കാലാവസ്ഥ പ്രവചനം, കൃഷി ഉപദേശങ്ങൾ"
    },
    featureAITitle: {
      en: "AI Assistant",
      pa: "AI ਸਹਾਇਕ",
      hi: "AI सहायक",
      ml: "AI അസിസ്റ്റന്റ്"
    },
    featureAIDesc: {
      en: "Intelligent chatbot providing instant answers to your farming questions",
      pa: "ਸਮਾਰਟ ਚੈਟਬੋਟ ਜੋ ਤੁਹਾਡੇ ਖੇਤੀਬਾੜੀ ਸਵਾਲਾਂ ਦੇ ਤੁਰੰਤ ਜਵਾਬ ਦਿੰਦਾ ਹੈ",
      hi: "स्मार्ट चैटबॉट जो आपके कृषि प्रश्नों के तुरंत उत्तर देता है",
      ml: "നിങ്ങളുടെ കൃഷി ചോദ്യങ്ങൾക്ക് ഉടൻ മറുപടി നൽകുന്ന ബുദ്ധിമുട്ടുള്ള ചാറ്റ്‌ബോട്ട്"
    },
    featureDiagnosisTitle: {
      en: "Crop Diagnosis",
      pa: "ਫਸਲ ਪਛਾਣ",
      hi: "फसल पहचान",
      ml: "വിള രോഗനിർണയം"
    },
    featureDiagnosisDesc: {
      en: "Identify crop diseases and pests with our advanced image recognition technology",
      pa: "ਅਧੁਨਿਕ ਇਮੇਜ ਰਿਕਗਨੀਸ਼ਨ ਨਾਲ ਫਸਲ ਰੋਗ ਅਤੇ ਕੀੜਿਆਂ ਦੀ ਪਛਾਣ ਕਰੋ",
      hi: "आधुनिक इमेज रिकग्निशन से फसल रोग और कीट पहचानें",
      ml: "നവീനമായ ഇമേജ് തിരിച്ചറിയൽ സാങ്കേതികതയിലൂടെ വിള രോഗങ്ങളും കീടങ്ങളും തിരിച്ചറിയുക"
    },
    featureMarketTitle: {
      en: "Market Prices",
      pa: "ਮਾਰਕੀਟ ਭਾਅ",
      hi: "बाजार भाव",
      ml: "മാർക്കറ്റ് വിലകൾ"
    },
    featureMarketDesc: {
      en: "Up-to-date market rates for your crops from local and regional mandis",
      pa: "ਤੁਹਾਡੀਆਂ ਫਸਲਾਂ ਲਈ ਸਥਾਨਕ ਅਤੇ ਖੇਤਰੀ ਮੰਡੀ ਤੋਂ ਨਵੇਂ ਭਾਅ",
      hi: "आपकी फसलों के लिए स्थानीय और क्षेत्रीय मंडी से नवीनतम भाव",
      ml: "നിങ്ങളുടെ വിളകൾക്ക് പ്രാദേശികവും പ്രദേശികവും മാർക്കറ്റുകളിൽ നിന്നുള്ള പുതിയ വിലകൾ"
    },
    featureManagementTitle: {
      en: "Crop Management",
      pa: "ਫਸਲ ਪ੍ਰਬੰਧਨ",
      hi: "फसल प्रबंधन",
      ml: "വിള മാനേജ്മെന്റ്"
    },
    featureManagementDesc: {
      en: "Comprehensive tools for planning, monitoring, and optimizing your crop lifecycle",
      pa: "ਫਸਲ ਦੀ ਯੋਜਨਾ, ਨਿਗਰਾਨੀ ਅਤੇ ਵਧੀਆ ਪ੍ਰਬੰਧਨ ਲਈ ਪੂਰੇ ਟੂਲ",
      hi: "फसल योजना, निगरानी और अनुकूलन के लिए व्यापक उपकरण",
      ml: "വിളയുടെ ജീവിതചക്രം പദ്ധതിയിടാനും നിരീക്ഷിക്കാനും മെച്ചപ്പെടുത്താനും സമഗ്രമായ ഉപകരണങ്ങൾ"
    },
    featureAdvisoryTitle: {
      en: "Expert Advisory",
      pa: "ਮਾਹਿਰ ਸਲਾਹ",
      hi: "विशेषज्ञ सलाह",
      ml: "വിദഗ്ധ ഉപദേശം"
    },
    featureAdvisoryDesc: {
      en: "Personalized recommendations from agricultural experts for your specific needs",
      pa: "ਤੁਹਾਡੀਆਂ ਲੋੜਾਂ ਲਈ ਖੇਤੀਬਾੜੀ ਮਾਹਿਰਾਂ ਤੋਂ ਨਿੱਜੀ ਸਿਫਾਰਸ਼ਾਂ",
      hi: "आपकी आवश्यकताओं के लिए कृषि विशेषज्ञों से व्यक्तिगत सिफारिशें",
      ml: "നിങ്ങളുടെ ആവശ്യങ്ങൾക്കനുസരിച്ച് കൃഷി വിദഗ്ധരിൽ നിന്ന് വ്യക്തിഗത ശുപാർശകൾ"
    },
    impactTitle: {
      en: "Making Impact",
      pa: "ਅਸਰ ਪੈਦਾ ਕਰਨਾ",
      hi: "प्रभाव बना रहे हैं",
      ml: "പ്രഭാവം സൃഷ്ടിക്കുന്നു"
    },
    impactFarmers: {
      en: "Active Farmers",
      pa: "ਸਕਰੀਅ ਕਿਸਾਨ",
      hi: "सक्रिय किसान",
      ml: "സജീവ കർഷകർ"
    },
    impactCrops: {
      en: "Crops Analyzed",
      pa: "ਫਸਲਾਂ ਦੀ ਵਿਸ਼ਲੇਸ਼ਣ",
      hi: "फसलें विश्लेषित",
      ml: "വിശകലനം ചെയ്ത വിളകൾ"
    },
    impactAccuracy: {
      en: "Accuracy Rate",
      pa: "ਸ਼ੁੱਧਤਾ ਦਰ",
      hi: "शुद्धता दर",
      ml: "കൃത്യത നിരക്ക്"
    },
    teamName: {
      en: "Krishi Darpan Team",
      pa: "ਕ੍ਰਿਸ਼ੀ ਦਰਪਣ ਟੀਮ",
      hi: "कृषि दर्पण टीम",
      ml: "കൃഷി ദർപ്പൺ ടീം"
    },
    teamRole: {
      en: "Agricultural Technology Experts",
      pa: "ਖੇਤੀਬਾੜੀ ਤਕਨਾਲੋਜੀ ਮਾਹਿਰ",
      hi: "कृषि तकनीक विशेषज्ञ",
      ml: "കൃഷി സാങ്കേതിക വിദഗ്ധർ"
    },
    aboutApp: {
      en: "About App",
      pa: "ਐਪ ਬਾਰੇ",
      hi: "ऐप के बारे में",
      ml: "ആപ്പിനെക്കുറിച്ച്"
    },
    version: {
      en: "Version",
      pa: "ਵਰਜਨ",
      hi: "संस्करण",
      ml: "വർഷൻ"
    },
    ourTeam: {
      en: "Our Team",
      pa: "ਸਾਡੀ ਟੀਮ",
      hi: "हमारी टीम",
      ml: "ഞങ്ങളുടെ ടീം"
    },
    getInTouch: {
      en: "Get In Touch",
      pa: "ਸੰਪਰਕ ਕਰੋ",
      hi: "संपर्क करें",
      ml: "ബന്ധപ്പെടുക"
    },
    contactDescription: {
      en: "Have questions or feedback? We'd love to hear from you!",
      pa: "ਸਵਾਲ ਜਾਂ ਸੁਝਾਅ ਹਨ? ਅਸੀਂ ਤੁਹਾਡੇ ਤੋਂ ਸੁਣਨਾ ਚਾਹੁੰਦੇ ਹਾਂ!",
      hi: "सवाल या प्रतिक्रिया है? हम आपसे सुनना पसंद करेंगे!",
      ml: "ചോദ്യങ്ങളോ അഭിപ്രായങ്ങളോ ഉണ്ടോ? ഞങ്ങൾ നിങ്ങൾക്ക് നിന്ന് കേൾക്കാൻ ആഗ്രഹിക്കുന്നു!"
    },
    sendFeedback: {
      en: "Send Feedback",
      pa: "ਸੁਝਾਅ ਭੇਜੋ",
      hi: "प्रतिक्रिया भेजें",
      ml: "അഭിപ്രായം അയയ്ക്കുക"
    },
    shareApp: {
      en: "Share App",
      pa: "ਐਪ ਸਾਂਝੀ ਕਰੋ",
      hi: "ऐप शेयर करें",
      ml: "ആപ്പ് പങ്കിടുക"
    },
    feedbackComingSoon: {
      en: "Feedback feature will be available in the next update!",
      pa: "ਸੁਝਾਅ ਦੀ ਵਿਸ਼ੇਸ਼ਤਾ ਅਗਲੇ ਅਪਡੇਟ ਵਿੱਚ ਉਪਲਬਧ ਹੋਵੇਗੀ!",
      hi: "प्रतिक्रिया सुविधा अगले अपडेट में उपलब्ध होगी!",
      ml: "അഭിപ്രായ ഫീച്ചർ അടുത്ത അപ്‌ഡേറ്റിൽ ലഭ്യമായിരിക്കും!"
    },
    shareComingSoon: {
      en: "Sharing feature will be available in the next update!",
      pa: "ਸ਼ੇਅਰਿੰਗ ਵਿਸ਼ੇਸ਼ਤਾ ਅਗਲੇ ਅਪਡੇਟ ਵਿੱਚ ਉਪਲਬਧ ਹੋਵੇਗੀ!",
      hi: "शेयरिंग सुविधा अगले अपडेट में उपलब्ध होगी!",
      ml: "പങ്കിടൽ ഫീച്ചർ അടുത്ത അപ്‌ഡേറ്റിൽ ലഭ്യമായിരിക്കും!"
    },
    shareTitle: {
      en: "Share Krishi Darpan",
      pa: "ਕ੍ਰਿਸ਼ੀ ਦਰਪਣ ਸਾਂਝਾ ਕਰੋ",
      hi: "कृषि दर्पण शेयर करें",
      ml: "കൃഷി ദർപ്പൺ പങ്കിടുക"
    },
    shareMessage: {
      en: "Check out Krishi Darpan - The ultimate farming companion app!",
      pa: "ਕ੍ਰਿਸ਼ੀ ਦਰਪਣ ਦੇਖੋ - ਸਭ ਤੋਂ ਵਧੀਆ ਖੇਤੀਬਾੜੀ ਸਾਥੀ ਐਪ!",
      hi: "कृषि दर्पण देखें - अंतिम कृषि साथी ऐप!",
      ml: "കൃഷി ദർപ്പൺ നോക്കൂ - ഏറ്റവും മികച്ച കൃഷി കൂട്ടായ്മ ആപ്പ്!"
    },
    urlError: {
      en: "Could not open the link",
      pa: "ਲਿੰਕ ਨਹੀਂ ਖੋਲ੍ਹ ਸਕਿਆ",
      hi: "लिंक नहीं खोल सका",
      ml: "ലിങ്ക് തുറക്കാൻ കഴിഞ്ഞില്ല"
    },
    appDescription: {
      en: "Krishi Darpan is your smart farming companion, offering AI-powered crop recommendations, pest diagnosis, and community support.",
      pa: "ਕ੍ਰਿਸ਼ੀ ਦਰਪਣ ਤੁਹਾਡਾ ਸਮਾਰਟ ਖੇਤੀਬਾੜੀ ਸਾਥੀ ਹੈ, ਜੋ AI-ਚਲਿਤ ਫਸਲ ਸਿਫਾਰਸ਼ਾਂ, ਕੀੜਿਆਂ ਦੀ ਪਛਾਣ ਅਤੇ ਕਮਿਊਨਿਟੀ ਸਹਾਇਤਾ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।",
      hi: "कृषि दर्पण आपका स्मार्ट कृषि साथी है, जो AI-संचालित फसल सिफारिशें, कीट पहचान और समुदाय समर्थन प्रदान करता है।",
      ml: "കൃഷി ദർപ്പൺ നിങ്ങളുടെ സ്മാർട്ട് കൃഷി കൂട്ടായ്മയാണ്, AI-പവർ ചെയ്ത വിള ശുപാർശകൾ, കീട രോഗനിർണയം, കമ്മ്യൂണിറ്റി പിന്തുണ എന്നിവ നൽകുന്നു."
    },
    missionTitle: {
      en: "Our Mission",
      pa: "ਸਾਡਾ ਮਿਸ਼ਨ",
      hi: "हमारा मिशन",
      ml: "ഞങ്ങളുടെ ദൗത്യം"
    },
    missionText: {
      en: "Empowering farmers with technology for better yields and sustainable agriculture.",
      pa: "ਕਿਸਾਨਾਂ ਨੂੰ ਵਧੀਆ ਪੈਦਾਵਾਰ ਅਤੇ ਟਿਕਾਊ ਖੇਤੀ ਲਈ ਤਕਨਾਲੋਜੀ ਨਾਲ ਸਸ਼ਕਤ ਕਰਨਾ।",
      hi: "किसानों को बेहतर उपज और सतत कृषि के लिए तकनीक से सशक्त बनाना।",
      ml: "കർഷകരെ മികച്ച വിളവിനും ദീർഘകാല കൃഷിക്കും സാങ്കേതികതയിലൂടെ ശക്തിപ്പെടുത്തുന്നു."
    },
    teamTitle: {
      en: "Meet the Team",
      pa: "ਟੀਮ ਨਾਲ ਮਿਲੋ",
      hi: "टीम से मिलें",
      ml: "ടീമിനെ പരിചയപ്പെടുക"
    },
    teamText: {
      en: "Our team consists of passionate agronomists, engineers, and community leaders.",
      pa: "ਸਾਡੀ ਟੀਮ ਵਿੱਚ ਉਤਸ਼ਾਹੀ ਅਗਰੋਨੋਮਿਸਟ, ਇੰਜੀਨੀਅਰ ਅਤੇ ਕਮਿਊਨਿਟੀ ਆਗੂ ਸ਼ਾਮਲ ਹਨ।",
      hi: "हमारी टीम में उत्साही कृषि विशेषज्ञ, इंजीनियर और समुदाय नेता शामिल हैं।",
      ml: "ഞങ്ങളുടെ ടീം ആവേശമുള്ള കൃഷി വിദഗ്ധർ, എഞ്ചിനീയർമാർ, കമ്മ്യൂണിറ്റി നേതാക്കൾ എന്നിവരടങ്ങുന്നു."
    },
    contactTitle: {
      en: "Contact Us",
      pa: "ਸੰਪਰਕ ਕਰੋ",
      hi: "संपर्क करें",
      ml: "ബന്ധപ്പെടുക"
    },
    contactEmail: {
      en: "Email: support@krishidarpan.com",
      pa: "ਈਮੇਲ: support@krishidarpan.com",
      hi: "ईमेल: support@krishidarpan.com",
      ml: "ഇമെയിൽ: support@krishidarpan.com"
    },
    contactPhone: {
      en: "Phone: +91 98765 43210",
      pa: "ਫੋਨ: +91 98765 43210",
      hi: "फोन: +91 98765 43210",
      ml: "ഫോൺ: +91 98765 43210"
    },
    contactAddress: {
      en: "Address: 456 Agri Lane, Farm City, FC 45678",
      pa: "ਪਤਾ: 456 Agri Lane, Farm City, FC 45678",
      hi: "पता: 456 Agri Lane, Farm City, FC 45678",
      ml: "വിലാസം: 456 Agri Lane, Farm City, FC 45678"
    }
  },
  // Common UI elements
  common: {
    // TESTING - This key should appear in logs
    testKey123: {
      en: "TEST KEY WORKS",
      pa: "TEST KEY WORKS",
      hi: "TEST KEY WORKS",
      ml: "TEST KEY WORKS"
    },
    // Advisory Screen keys - MOVED HERE TO FIX STRUCTURE ISSUE
    loadingMarketData: {
      en: "Loading market data...",
      pa: "ਮਾਰਕੀਟ ਡਾਟਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
      hi: "बाजार डेटा लोड हो रहा है...",
      ml: "മാർക്കറ്റ് ഡാറ്റ ലോഡ് ചെയ്യുന്നു..."
    },
    getFertilizerPlan: {
      en: "Get Fertilizer Plan",
      pa: "ਖਾਦ ਯੋਜਨਾ ਪ੍ਰਾਪਤ ਕਰੋ",
      hi: "उर्वरक योजना प्राप्त करें",
      ml: "വള പദ്ധതി നേടുക"
    },
    uploadSoilHealthCard: {
      en: "Upload Soil Health Card",
      pa: "ਮਿੱਟੀ ਸਿਹਤ ਕਾਰਡ ਅਪਲੋਡ ਕਰੋ",
      hi: "मृदा स्वास्थ्य कार्ड अपलोड करें",
      ml: "മണ്ണ് ആരോഗ്യ കാർഡ് അപ്‌ലോഡ് ചെയ്യുക"
    },
    viewPersonalizedRecommendations: {
      en: "View personalized fertilizer recommendations",
      pa: "ਨਿੱਜੀ ਖਾਦ ਸਿਫਾਰਸ਼ਾਂ ਦੇਖੋ",
      hi: "व्यक्तिगत उर्वरक सिफारिशें देखें",
      ml: "വ്യക്തിഗത വള ശുപാർശകൾ കാണുക"
    },
    weatherAlert: {
      en: "Weather Alert",
      pa: "ਮੌਸਮ ਚੇਤਾਵਨੀ",
      hi: "मौसम अलर्ट",
      ml: "കാലാവസ്ഥ മുന്നറിയിപ്പ്"
    },
    heavyRainfallExpected: {
      en: "Heavy rainfall expected",
      pa: "ਭਾਰੀ ਬਾਰਸ਼ ਦੀ ਸੰਭਾਵਨਾ",
      hi: "भारी बारिश की संभावना",
      ml: "കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു"
    },
    protectCropsFromWaterlogging: {
      en: "Protect crops from waterlogging",
      pa: "ਫਸਲਾਂ ਨੂੰ ਜਲ ਜਮਾਓ ਤੋਂ ਬਚਾਓ",
      hi: "फसलों को जलभराव से बचाएं",
      ml: "വിളകളെ ജലകോർക്കലിൽ നിന്ന് സംരക്ഷിക്കുക"
    },
    currentMandiRates: {
      en: "Current mandi rates",
      pa: "ਵਰਤਮਾਨ ਮੰਡੀ ਭਾਅ",
      hi: "वर्तमान मंडी दर",
      ml: "നിലവിലെ മണ്ടി നിരക്കുകൾ"
    },
    viewMoreCropPrices: {
      en: "View more crop prices",
      pa: "ਹੋਰ ਫਸਲ ਭਾਅ ਦੇਖੋ",
      hi: "अधिक फसल मूल्य देखें",
      ml: "കൂടുതൽ വിള വിലകൾ കാണുക"
    },
    pestManagement: {
      en: "Pest Management",
      pa: "ਕੀੜੇ ਪ੍ਰਬੰਧਨ",
      hi: "कीट प्रबंधन",
      ml: "കീട നിയന്ത്രണം"
    },
    aphidControlMeasures: {
      en: "Aphid control measures",
      pa: "ਮਾਹੂ ਨਿਯੰਤਰਣ ਉਪਾਅ",
      hi: "माहू नियंत्रण उपाय",
      ml: "മാഹു നിയന്ത്രണ നടപടികൾ"
    },
    earlyDetectionTreatmentRecommended: {
      en: "Early detection and treatment recommended",
      pa: "ਛੇਤੀ ਪਤਾ ਲਗਾਉਣ ਅਤੇ ਇਲਾਜ ਦੀ ਸਿਫਾਰਸ਼",
      hi: "शीघ्र पता लगाने और उपचार की सिफारिश",
      ml: "നേരത്തെ കണ്ടെത്തലും ചികിത്സയും ശുപാർശ ചെയ്യുന്നു"
    },
    plantDisease: {
      en: "Plant Disease",
      pa: "ਪੌਦੇ ਦੀ ਬਿਮਾਰੀ",
      hi: "पौधे की बीमारी",
      ml: "ചെടി രോഗം"
    },
    diseaseDetectionInfo: {
      en: "Disease detection available",
      pa: "ਬਿਮਾਰੀ ਪਤਾ ਲਗਾਉਣਾ ਉਪਲਬਧ",
      hi: "रोग पहचान उपलब्ध",
      ml: "രോഗ കണ്ടെത്തൽ ലഭ്യമാണ്"
    },
    detectPlantDiseasesDesc: {
      en: "Detect and treat plant diseases early",
      pa: "ਪੌਦਿਆਂ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਛੇਤੀ ਪਤਾ ਲਗਾਓ ਅਤੇ ਇਲਾਜ ਕਰੋ",
      hi: "पौधों की बीमारियों को जल्दी पहचानें और उपचार करें",
      ml: "ചെടി രോഗങ്ങൾ നേരത്തെ കണ്ടെത്തി ചികിത്സിക്കുക"
    },
    irrigationSchedule: {
      en: "Irrigation Schedule",
      pa: "ਸਿੰਚਾਈ ਸਮਾਂ-ਸਾਰਣੀ",
      hi: "सिंचाई अनुसूची",
      ml: "ജലസേചന ഷെഡ്യൂൾ"
    },
    optimalWateringPlan: {
      en: "Optimal watering plan",
      pa: "ਉਤਮ ਪਾਣੀ ਦੇਣ ਦੀ ਯੋਜਨਾ",
      hi: "इष्टतम पानी देने की योजना",
      ml: "ഒപ്റ്റിമൽ നനയൽ പദ്ധതി"
    },
    adjustIrrigationBasedSoilMoisture: {
      en: "Adjust irrigation based on soil moisture",
      pa: "ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਆਧਾਰ 'ਤੇ ਸਿੰਚਾਈ ਅਨੁਕੂਲ ਕਰੋ",
      hi: "मिट्टी की नमी के आधार पर सिंचाई समायोजित करें",
      ml: "മണ്ണിന്റെ ഈർപ്പം അനുസരിച്ച് ജലസേചനം ക്രമീകരിക്കുക"
    },
    cropMonitoring: {
      en: "Crop Monitoring",
      pa: "ਫਸਲ ਨਿਗਰਾਨੀ",
      hi: "फसल निगरानी",
      ml: "വിള നിരീക്ഷണം"
    },
    healthAssessment: {
      en: "Health assessment available",
      pa: "ਸਿਹਤ ਮੁਲਾਂਕਣ ਉਪਲਬਧ",
      hi: "स्वास्थ्य मूल्यांकन उपलब्ध",
      ml: "ആരോഗ്യ വിലയിരുത്തൽ ലഭ്യമാണ്"
    },
    regularFieldInspectionRecommended: {
      en: "Regular field inspection recommended",
      pa: "ਨਿਯਮਤ ਖੇਤ ਨਿਰੀਖਣ ਦੀ ਸਿਫਾਰਸ਼",
      hi: "नियमित खेत निरीक्षण की सिफारिश",
      ml: "സ്ഥിരമായ വയൽ പരിശോധന ശുപാർശ ചെയ്യുന്നു"
    },
    advisory: {
      en: "Advisory",
      pa: "ਸਲਾਹ",
      hi: "सलाह",
      ml: "ഉപദേശം"
    },
    highPriority: {
      en: "High Priority",
      pa: "ਉੱਚ ਤਰਜੀਹ",
      hi: "उच्च प्राथमिकता",
      ml: "ഉയർന്ന മുൻഗണന"
    },
    totalItems: {
      en: "Total Items",
      pa: "ਕੁੱਲ ਆਈਟਮਾਂ",
      hi: "कुल आइटम",
      ml: "ആകെ ഇനങ്ങൾ"
    },
    noAdvisoryItems: {
      en: "No advisory items found",
      pa: "ਕੋਈ ਸਲਾਹਕਾਰ ਆਈਟਮ ਨਹੀਂ ਮਿਲੀਆਂ",
      hi: "कोई सलाहकार आइटम नहीं मिला",
      ml: "ഉപദേശ ഇനങ്ങളൊന്നും കണ്ടെത്തിയില്ല"
    },
    lastUpdated: {
      en: "Last Updated",
      pa: "ਆਖਰੀ ਅੱਪਡੇਟ",
      hi: "आखिरी अपडेट",
      ml: "അവസാനം അപ്‌ഡേറ്റ് ചെയ്തത്"
    },
    submit: {
      en: "Submit",
      pa: "ਜਮ੍ਹਾਂ ਕਰੋ",
      hi: "जमा करें",
      ml: "സമർപ്പിക്കുക"
    },
    cancel: {
      en: "Cancel",
      pa: "ਰੱਦ ਕਰੋ",
      hi: "रद्द करें",
      ml: "റദ്ദാക്കുക"
    },
    save: {
      en: "Save",
      pa: "ਸੰਭਾਲੋ",
      hi: "सहेजें",
      ml: "സേവ് ചെയ്യുക"
    },
    back: {
      en: "Back",
      pa: "ਪਿੱਛੇ",
      hi: "वापस",
      ml: "തിരികെ"
    },
    next: {
      en: "Next",
      pa: "ਅੱਗੇ",
      hi: "आगे",
      ml: "അടുത്തത്"
    },
    done: {
      en: "Done",
      pa: "ਹੋ ਗਿਆ",
      hi: "हो गया",
      ml: "കഴിഞ്ഞു"
    },
    yes: {
      en: "Yes",
      pa: "ਹਾਂ",
      hi: "हां",
      ml: "അതെ"
    },
    no: {
      en: "No",
      pa: "ਨਹੀਂ",
      hi: "नहीं",
      ml: "ഇല്ല"
    },
    loading: {
      en: "Loading...",
      pa: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
      hi: "लोड हो रहा है...",
      ml: "ലോഡുചെയ്യുന്നു..."
    },
    error: {
      en: "Error",
      pa: "ਗਲਤੀ",
      hi: "त्रुटि",
      ml: "പിശക്"
    },
    success: {
      en: "Success",
      pa: "ਸਫਲਤਾ",
      hi: "सफलता",
      ml: "വിജയം"
    },
    warning: {
      en: "Warning",
      pa: "ਚੇਤਾਵਨੀ",
      hi: "चेतावनी",
      ml: "മുന്നറിയിപ്പ്"
    },
    info: {
      en: "Information",
      pa: "ਜਾਣਕਾਰੀ",
      hi: "जानकारी",
      ml: "വിവരം"
    },
    confirm: {
      en: "Confirm",
      pa: "ਪੁਸ਼ਟੀ ਕਰੋ",
      hi: "पुष्टि करें",
      ml: "സ്ഥിരീകരിക്കുക"
    },
    optional: {
      en: "optional",
      pa: "ਵਿਕਲਪਿਕ",
      hi: "वैकल्पिक",
      ml: "ഐച്ഛികം"
    },
    language: {
      en: "Language",
      pa: "ਭਾਸ਼ਾ",
      hi: "भाषा",
      ml: "ഭാഷ"
    },
    selectLanguage: {
      en: "Select Language",
      pa: "ਭਾਸ਼ਾ ਚੁਣੋ",
      hi: "भाषा चुनें",
      ml: "ഭാഷ തിരഞ്ഞെടുക്കുക"
    },
    edit: {
      en: "Edit",
      pa: "ਸੰਪਾਦਨ",
      hi: "संपादित करें",
      ml: "തിരുത്തുക"
    },
    delete: {
      en: "Delete",
      pa: "ਮਿਟਾਓ",
      hi: "हटाएं",
      ml: "ഇല്ലാതാക്കുക"
    }
      ,
      refresh: {
        en: "Refresh",
        pa: "ਤਾਜ਼ਾ ਕਰੋ",
        hi: "ताज़ा करें",
        ml: "പുതുക്കുക"
      },
      retry: {
        en: "Retry",
        pa: "ਮੁੜ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
        hi: "फिर प्रयास करें",
        ml: "വീണ്ടും ശ്രമിക്കുക"
      },
      copied: {
        en: "Copied!",
        pa: "ਕਾਪੀ ਹੋ ਗਿਆ!",
        hi: "कॉपी हो गया!",
        ml: "കോപ്പി ചെയ്തു!"
      },
      updateAvailable: {
        en: "Update Available",
        pa: "ਅਪਡੇਟ ਉਪਲਬਧ ਹੈ",
        hi: "अपडेट उपलब्ध है",
        ml: "അപ്ഡേറ്റ് ലഭ്യമാണ്"
      },
      noDataFound: {
        en: "No data found",
        pa: "ਕੋਈ ਡਾਟਾ ਨਹੀਂ ਮਿਲਿਆ",
        hi: "कोई डेटा नहीं मिला",
        ml: "ഡാറ്റ കണ്ടെത്തിയില്ല"
      }
  },

  // Authentication
  auth: {
    login: {
      en: "Login",
      pa: "ਲੌਗਇਨ",
      hi: "लॉगिन",
      ml: "ലോഗിൻ"
    },
    logout: {
      en: "Logout",
      pa: "ਲੌਗਆਉਟ",
      hi: "लॉगआउट",
      ml: "ലോഗ്ഔട്ട്"
    },
    register: {
      en: "Register",
      pa: "ਰਜਿਸਟਰ",
      hi: "पंजीकरण",
      ml: "രജിസ്റ്റർ"
    },
    password: {
      en: "Password",
      pa: "ਪਾਸਵਰਡ",
      hi: "पासवर्ड",
      ml: "പാസ്‌വേഡ്"
    },
    mobileNumber: {
      en: "Mobile Number",
      pa: "ਮੋਬਾਈਲ ਨੰਬਰ",
      hi: "मोबाइल नंबर",
      ml: "മൊബൈൽ നമ്പർ"
    },
    forgotPassword: {
      en: "Forgot Password?",
      pa: "ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?",
      hi: "पासवर्ड भूल गए?",
      ml: "പാസ്‌വേഡ് മറന്നോ?"
    },
    welcomeBack: {
      en: "Welcome back to Krishi-Darpan!",
      pa: "ਕ੍ਰਿਸ਼ੀ-ਦਰਪਨ ਵਿੱਚ ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ!",
      hi: "कृषि-दर्पण में वापस स्वागत है!",
      ml: "കൃഷി-ദർപ്പനിലേക്ക് വീണ്ടും സ്വാഗതം!"
    },
    registrationFailed: {
      en: "Registration Failed",
      pa: "ਰਜਿਸਟਰੇਸ਼ਨ ਅਸਫਲ",
      hi: "पंजीकरण असफल",
      ml: "രജിസ്ട്രേഷൻ പരാജയപ്പെട്ടു"
    },
    email: {
      en: "Email",
      pa: "ਈਮੇਲ",
      hi: "ईमेल",
      ml: "ഇമെയിൽ"
    },
    confirmPassword: {
      en: "Confirm Password",
      pa: "ਪਾਸਵਰਡ ਦੀ ਪੁਸ਼ਟੀ ਕਰੋ",
      hi: "पासवर्ड की पुष्टि करें",
      ml: "പാസ്‌വേഡ് സ്ഥിരീകരിക്കുക"
    },
    resetPassword: {
      en: "Reset Password",
      pa: "ਪਾਸਵਰਡ ਰੀਸੈੱਟ ਕਰੋ",
      hi: "पासवर्ड रीसेट करें",
      ml: "പാസ്‌വേഡ് റീസെറ്റ് ചെയ്യുക"
    },
    noAccount: {
      en: "Don't have an account? Register",
      pa: "ਖਾਤਾ ਨਹੀਂ ਹੈ? ਰਜਿਸਟਰ ਕਰੋ",
      hi: "खाता नहीं है? रजिस्टर करें",
      ml: "അക്കൗണ്ട് ഇല്ലേ? രജിസ്റ്റർ ചെയ്യൂ"
    },
    hasAccount: {
      en: "Already have an account? Login",
      pa: "ਪਹਿਲਾਂ ਤੋਂ ਹੀ ਖਾਤਾ ਹੈ? ਲੌਗਿਨ ਕਰੋ",
      hi: "पहले से ही खाता है? लॉगिन करें",
      ml: "ഇതിനകം അക്കൗണ്ട് ഉണ്ടോ? ലോഗിൻ ചെയ്യൂ"
    },
    name: {
      en: "Full Name",
      pa: "ਪੂਰਾ ਨਾਮ",
      hi: "पूरा नाम",
      ml: "പൂർണ്ണനാമം"
    },
    loginSuccessful: {
      en: "Login Successful",
      pa: "ਲੌਗਿਨ ਸਫਲ",
      hi: "लॉगिन सफल",
      ml: "ലോഗിൻ വിജയകരം"
    },
    loginFailed: {
      en: "Login Failed",
      pa: "ਲੌਗਿਨ ਅਸਫਲ",
      hi: "लॉगिन असफल",
      ml: "ലോഗിൻ പരാജയപ്പെട്ടു"
    },
    registerSuccessful: {
      en: "Registration Successful",
      pa: "ਰਜਿਸਟਰੇਸ਼ਨ ਸਫਲ",
      hi: "पंजीकरण सफल",
      ml: "രജിസ്ട്രേഷൻ വിജയകരം"
    }
  },

  // Home Screen
  home: {
    welcome: {
      en: "Welcome",
      pa: "ਜੀ ਆਇਆਂ ਨੂੰ",
      hi: "स्वागत है",
      ml: "സ്വാഗതം"
    },
    dashboard: {
      en: "Dashboard",
      pa: "ਡੈਸ਼ਬੋਰਡ",
      hi: "डैशबोर्ड",
      ml: "ഡാഷ്ബോർഡ്"
    },
    notifications: {
      en: "Notifications",
      pa: "ਸੂਚਨਾਵਾਂ",
      hi: "सूचनाएं",
      ml: "അറിയിപ്പുകൾ"
    },
    goodMorning: {
      en: "Good morning",
      pa: "ਸੁਪਰਭਾਤ",
      hi: "सुप्रभात",
      ml: "സുപ്രഭാതം"
    },
    goodAfternoon: {
      en: "Good afternoon",
      pa: "ਸ਼ੁਭ ਦੁਪਹਿਰ",
      hi: "नमस्कार",
      ml: "സുപരാഹ്നം"
    },
    goodEvening: {
      en: "Good evening",
      pa: "ਸ਼ੁਭ ਸੰਧਿਆ",
      hi: "शुभ संध्या",
      ml: "സായാഹ്നം"
    },
    todaysForecast: {
      en: "Today's Forecast",
      pa: "ਅੱਜ ਦਾ ਮੌਸਮ",
      hi: "आज का मौसम",
      ml: "ഇന്നത്തെ കാലാവസ്ഥ പ്രവചനം"
    },
    yourFields: {
      en: "Your Fields",
      pa: "ਤੁਹਾਡੇ ਖੇਤ",
      hi: "आपके खेत",
      ml: "നിങ്ങളുടെ വയലുകൾ"
    },
    upcomingTasks: {
      en: "Upcoming Tasks",
      pa: "ਆਉਣ ਵਾਲੇ ਕੰਮ",
      hi: "आने वाले काम",
      ml: "വരാനിരിക്കുന്ന ജോലികൾ"
    },
    marketPrices: {
      en: "Market Prices",
      pa: "ਮੰਡੀ ਦੇ ਭਾਅ",
      hi: "बाजार के भाव",
      ml: "മാർക്കറ്റ് വിലകൾ"
    },
    recentActivity: {
      en: "Recent Activity",
      pa: "ਹਾਲੀਆ ਗਤੀਵਿਧੀ",
      hi: "हालिया गतिविधि",
      ml: "സമീപകാല പ്രവർത്തനം"
    },
    weather: {
      en: "Weather",
      pa: "ਮੌਸਮ",
      hi: "मौसम",
      ml: "കാലാവസ്ഥ"
    },
    viewAll: {
      en: "View All",
      pa: "ਸਾਰੇ ਵੇਖੋ",
      hi: "सभी देखें",
      ml: "എല്ലാം കാണുക"
    },
    loadingDashboard: {
      en: "Loading your dashboard...",
      pa: "ਤੁਹਾਡਾ ਡੈਸ਼ਬੋਰਡ ਲੋਡ ਕਰ ਰਿਹਾ ਹਾਂ...",
      hi: "आपका डैशबोर्ड लोड कर रहे हैं...",
      ml: "നിങ്ങളുടെ ഡാഷ്ബോർഡ് ലോഡ് ചെയ്യുന്നു..."
    }
  },

  // Fields Screen
  fields: {
    myFields: {
      en: "My Fields",
      pa: "ਮੇਰੇ ਖੇਤ",
      hi: "मेरे खेत",
      ml: "എന്റെ വയലുകൾ"
    },
    addField: {
      en: "Add Field",
      pa: "ਖੇਤ ਜੋੜੋ",
      hi: "खेत जोड़ें",
      ml: "വയൽ ചേർക്കുക"
    },
    fieldName: {
      en: "Field Name",
      pa: "ਖੇਤ ਦਾ ਨਾਮ",
      hi: "खेत का नाम",
      ml: "വയലിന്റെ പേര്"
    },
    location: {
      en: "Location",
      pa: "ਸਥਾਨ",
      hi: "स्थान",
      ml: "സ്ഥലം"
    },
    size: {
      en: "Size",
      pa: "ਆਕਾਰ",
      hi: "आकार",
      ml: "വലിപ്പം"
    },
    healthy: {
      en: "Healthy",
      pa: "ਸਿਹਤਮੰਦ",
      hi: "स्वस्थ",
      ml: "ആരോഗ്യകരമായ"
    },
    area: {
      en: "Area",
      pa: "ਖੇਤਰ",
      hi: "क्षेत्र",
      ml: "പ്രദേശം"
    },
    crop: {
      en: "Crop",
      pa: "ਫਸਲ",
      hi: "फसल",
      ml: "വിള"
    },
    soilType: {
      en: "Soil Type",
      pa: "ਮਿੱਟੀ ਦੀ ਕਿਸਮ",
      hi: "मिट्टी का प्रकार",
      ml: "മണ്ണിന്റെ തരം"
    },
    plantingDate: {
      en: "Planting Date",
      pa: "ਬੀਜਣ ਦੀ ਤਾਰੀਖ",
      hi: "बुवाई तिथि",
      ml: "വിതയ്ക്കുന്ന തീയതി"
    },
    fieldDetails: {
      en: "Field Details",
      pa: "ਖੇਤ ਦੇ ਵੇਰਵੇ",
      hi: "खेत का विवरण",
      ml: "വയലിന്റെ വിശദാംശങ്ങൾ"
    },
    selectLocation: {
      en: "Select Location",
      pa: "ਸਥਾਨ ਚੁਣੋ",
      hi: "स्थान चुनें",
      ml: "സ്ഥലം തിരഞ്ഞെടുക്കുക"
    },
    yourFields: {
      en: "My Fields",
      pa: "ਮੇਰੇ ਖੇਤ",
      hi: "मेरे खेत",
      ml: "എന്റെ വയലുകൾ"
    },
    noFieldsYet: {
      en: "No fields added yet",
      pa: "ਅਜੇ ਕੋਈ ਖੇਤ ਸ਼ਾਮਲ ਨਹੀਂ ਕੀਤਾ ਗਿਆ",
      hi: "अभी तक कोई खेत नहीं जोड़ा गया",
      ml: "ഇതുവരെ വയലുകൾ ചേർത്തിട്ടില്ല"
    },
    removeField: {
      en: "Remove Field",
      pa: "ਖੇਤ ਹਟਾਓ",
      hi: "खेत हटाएं",
      ml: "വയൽ നീക്കം ചെയ്യുക"
    },
    confirmRemoveField: {
      en: "Are you sure you want to remove this field?",
      pa: "ਕੀ ਤੁਸੀਂ ਨਿਸ਼ਚਿਤ ਤੌਰ 'ਤੇ ਇਸ ਖੇਤ ਨੂੰ ਹਟਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ?",
      hi: "क्या आप वाकई इस खेत को हटाना चाहते हैं?",
      ml: "ഈ വയൽ നീക്കം ചെയ്യണമെന്ന് ഉറപ്പാണോ?"
    },
    remove: {
      en: "Remove",
      pa: "ਹਟਾਓ",
      hi: "हटाएं",
      ml: "നീക്കം ചെയ്യുക"
    },
    tapToAddField: {
      en: "Tap the + button to add your first field",
      pa: "ਆਪਣਾ ਪਹਿਲਾ ਖੇਤ ਸ਼ਾਮਲ ਕਰਨ ਲਈ + ਬਟਨ 'ਤੇ ਟੈਪ ਕਰੋ",
      hi: "अपना पहला खेत जोड़ने के लिए + बटन पर टैप करें",
      ml: "+ ബട്ടൺ ടാപ്പ് ചെയ്ത് നിങ്ങളുടെ ആദ്യ വയൽ ചേർക്കുക"
    }
  },

  // Weather
  weather: {
    currentWeather: {
      en: "Current Weather",
      pa: "ਮੌਜੂਦਾ ਮੌਸਮ",
      hi: "वर्तमान मौसम",
      ml: "നിലവിലെ കാലാവസ്ഥ"
    },
    forecast: {
      en: "Forecast",
      pa: "ਭਵਿੱਖਬਾਣੀ",
      hi: "पूर्वानुमान",
      ml: "പ്രവചനം"
    },
    temperature: {
      en: "Temperature",
      pa: "ਤਾਪਮਾਨ",
      hi: "तापमान",
      ml: "താപനില"
    },
    humidity: {
      en: "Humidity",
      pa: "ਨਮੀ",
      hi: "नमी",
      ml: "ആർദ്രത"
    },
    windSpeed: {
      en: "Wind Speed",
      pa: "ਹਵਾ ਦੀ ਗਤੀ",
      hi: "हवा की गति",
      ml: "കാറ്റിന്റെ വേഗം"
    },
    precipitation: {
      en: "Precipitation",
      pa: "ਵਰਖਾ",
      hi: "वर्षा",
      ml: "വർഷം"
    },
    sunrise: {
      en: "Sunrise",
      pa: "ਸੂਰਜ ਚੜ੍ਹਨਾ",
      hi: "सूर्योदय",
      ml: "സൂര്യോദയം"
    },
    sunset: {
      en: "Sunset",
      pa: "ਸੂਰਜ ਡੁੱਬਣਾ",
      hi: "सूर्यास्त",
      ml: "സൂര്യാസ്തമയം"
    }
  },

  // Help & Support section
  help: {
    helpSupport: {
      en: "Help & Support",
      pa: "ਮਦਦ ਅਤੇ ਸਹਾਇਤਾ",
      hi: "मदद और समर्थन",
      ml: "സഹായവും പിന്തുണയും"
    },
    quickHelp: {
      en: "Get Quick Help",
      pa: "ਤੁਰੰਤ ਮਦਦ ਪ੍ਰਾਪਤ ਕਰੋ",
      hi: "त्वरित सहायता प्राप्त करें",
      ml: "വേഗത്തിൽ സഹായം നേടുക"
    },
    catAll: {
      en: "All",
      pa: "ਸਭ",
      hi: "सभी",
      ml: "എല്ലാം"
    },
    catFields: {
      en: "Fields",
      pa: "ਖੇਤਰ",
      hi: "क्षेत्र",
      ml: "വയലുകൾ"
    },
    catWeather: {
      en: "Weather",
      pa: "ਮੌਸਮ",
      hi: "मौसम",
      ml: "വാതാവരണം"
    },
    catAI: {
      en: "AI Assistant",
      pa: "AI ਸਹਾਇਕ",
      hi: "एआई सहायक",
      ml: "AI അസിസ്റ്റന്റ്"
    },
    catMarket: {
      en: "Market Prices",
      pa: "ਮਾਰਕੀਟ ਭਾਅ",
      hi: "बाजार मूल्य",
      ml: "മാർക്കറ്റ് വില"
    },
    catPrivacy: {
      en: "Privacy",
      pa: "ਪਰਾਈਵੇਟ",
      hi: "गोपनीयता",
      ml: "സ്വകാര്യത"
    },
    catAccount: {
      en: "Account",
      pa: "ਖਾਤਾ",
      hi: "खाता",
      ml: "അക്കൗണ്ട്"
    },
    catTechnical: {
      en: "Technical",
      pa: "ਤਕਨੀਕੀ",
      hi: "तकनीकी",
      ml: "ടെക്നിക്കൽ"
    },
    faq1q: {
      en: "How do I add a new field to my account?",
      pa: "ਮੈਂ ਆਪਣੇ ਖਾਤੇ ਵਿੱਚ ਨਵਾਂ ਖੇਤਰ ਕਿਵੇਂ ਜੋੜਾਂ?",
      hi: "मैं अपने खाते में नया क्षेत्र कैसे जोड़ूं?",
      ml: "എങ്ങനെ പുതിയ വയൽ നിങ്ങളുടെ അക്കൗണ്ടിൽ ചേർക്കാം?"
    },
    faq1a: {
      en: "To add a new field, go to the Fields tab, tap the '+' button, and fill in the required details like field name, location, and size. You can also add crop information and upload photos of your field.",
      pa: "ਨਵਾਂ ਖੇਤਰ ਜੋੜਨ ਲਈ, ਖੇਤਰ ਟੈਬ 'ਤੇ ਜਾਓ, '+' ਬਟਨ ਦਬਾਓ, ਅਤੇ ਲੋੜੀਂਦੇ ਵੇਰਵੇ ਭਰੋ ਜਿਵੇਂ ਖੇਤਰ ਦਾ ਨਾਮ, ਸਥਾਨ ਅਤੇ ਆਕਾਰ। ਤੁਸੀਂ ਫਸਲ ਦੀ ਜਾਣਕਾਰੀ ਵੀ ਜੋੜ ਸਕਦੇ ਹੋ ਅਤੇ ਆਪਣੇ ਖੇਤਰ ਦੀਆਂ ਤਸਵੀਰਾਂ ਅਪਲੋਡ ਕਰ ਸਕਦੇ ਹੋ।",
      hi: "नया क्षेत्र जोड़ने के लिए, फ़ील्ड टैब पर जाएं, '+' बटन दबाएं, और आवश्यक विवरण भरें जैसे क्षेत्र का नाम, स्थान और आकार। आप फसल की जानकारी जोड़ सकते हैं और अपने क्षेत्र की तस्वीरें अपलोड कर सकते हैं।",
      ml: "പുതിയ വയൽ ചേർക്കാൻ, ഫീൽഡ് ടാബിലേക്ക് പോവുക, '+' ബട്ടൺ ടാപ്പ് ചെയ്യുക, ആവശ്യമായ വിവരങ്ങൾ പൂരിപ്പിക്കുക (വയലിന്റെ പേര്, സ്ഥലം, വലിപ്പം). വിള വിവരങ്ങളും വയലിന്റെ ഫോട്ടോകളും അപ്‌ലോഡ് ചെയ്യാം."
    },
    faq2q: {
      en: "How accurate is the weather forecast?",
      pa: "ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ ਕਿੰਨੀ ਸਹੀ ਹੈ?",
      hi: "मौसम पूर्वानुमान कितना सटीक है?",
      ml: "കാലാവസ്ഥ പ്രവചനം എത്രത്തോളം കൃത്യമാണ്?"
    },
    faq2a: {
      en: "Our weather forecasts are sourced from reliable meteorological services and are typically accurate for 3-5 days. We update the data every 6 hours to ensure you have the most current information for your farming decisions.",
      pa: "ਸਾਡੇ ਮੌਸਮ ਭਵਿੱਖਬਾਣੀ ਵਿਸ਼ਵਾਸਯੋਗ ਮੌਸਮ ਸੇਵਾਵਾਂ ਤੋਂ ਲਏ ਜਾਂਦੇ ਹਨ ਅਤੇ ਆਮ ਤੌਰ 'ਤੇ 3-5 ਦਿਨਾਂ ਲਈ ਸਹੀ ਹੁੰਦੇ ਹਨ। ਅਸੀਂ ਹਰ 6 ਘੰਟੇ ਵਿੱਚ ਡਾਟਾ ਅਪਡੇਟ ਕਰਦੇ ਹਾਂ ਤਾਂ ਜੋ ਤੁਹਾਨੂੰ ਖੇਤੀਬਾੜੀ ਦੇ ਫੈਸਲੇ ਲਈ ਸਭ ਤੋਂ ਨਵੀਂ ਜਾਣਕਾਰੀ ਮਿਲੇ।",
      hi: "हमारे मौसम पूर्वानुमान विश्वसनीय मौसम सेवाओं से लिए जाते हैं और आमतौर पर 3-5 दिनों के लिए सटीक होते हैं। हम हर 6 घंटे में डेटा अपडेट करते हैं ताकि आपको खेती के निर्णयों के लिए सबसे ताजा जानकारी मिले।",
      ml: "നമ്മുടെ കാലാവസ്ഥ പ്രവചനങ്ങൾ വിശ്വസനീയമായ കാലാവസ്ഥ സേവനങ്ങളിൽ നിന്നാണ്, സാധാരണയായി 3-5 ദിവസത്തേക്ക് കൃത്യമാണ്. നിങ്ങളുടെ കൃഷി തീരുമാനങ്ങൾക്ക് ഏറ്റവും പുതിയ വിവരങ്ങൾ ലഭ്യമാക്കാൻ ഞങ്ങൾ ഓരോ 6 മണിക്കൂറിലും ഡാറ്റ അപ്‌ഡേറ്റ് ചെയ്യുന്നു."
    },
    faq3q: {
      en: "How does the AI assistant help with farming?",
      pa: "AI ਸਹਾਇਕ ਖੇਤੀ ਵਿੱਚ ਕਿਵੇਂ ਮਦਦ ਕਰਦਾ ਹੈ?",
      hi: "एआई सहायक खेती में कैसे मदद करता है?",
      ml: "AI അസിസ്റ്റന്റ് കൃഷിയിൽ എങ്ങനെ സഹായിക്കുന്നു?"
    },
    faq3a: {
      en: "Our AI assistant analyzes your field data, local weather conditions, and crop information to provide personalized recommendations for fertilizer application, pest management, irrigation scheduling, and harvest timing to optimize your yield.",
      pa: "ਸਾਡਾ AI ਸਹਾਇਕ ਤੁਹਾਡੇ ਖੇਤਰ ਦੇ ਡਾਟਾ, ਸਥਾਨਕ ਮੌਸਮ ਅਤੇ ਫਸਲ ਦੀ ਜਾਣਕਾਰੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹੈ ਅਤੇ ਉਰਵਰਕ, ਕੀੜੇ, ਸਿੰਚਾਈ ਅਤੇ ਕਟਾਈ ਲਈ ਨਿੱਜੀ ਸਿਫਾਰਸ਼ਾਂ ਦਿੰਦਾ ਹੈ ਤਾਂ ਜੋ ਤੁਹਾਡੀ ਉਪਜ ਵਧ ਸਕੇ।",
      hi: "हमारा एआई सहायक आपके क्षेत्र के डेटा, स्थानीय मौसम और फसल की जानकारी का विश्लेषण करता है और उर्वरक, कीट प्रबंधन, सिंचाई और कटाई के लिए व्यक्तिगत सुझाव देता है ताकि आपकी उपज बेहतर हो सके।",
      ml: "നിങ്ങളുടെ വയൽ ഡാറ്റ, പ്രാദേശിക കാലാവസ്ഥ, വിള വിവരങ്ങൾ എന്നിവ വിശകലനം ചെയ്ത്, വളം ഉപയോഗം, കീട നിയന്ത്രണം, ജലസേചന ഷെഡ്യൂൾ, വിളവെടുപ്പ് സമയം എന്നിവയ്ക്കായി വ്യക്തിഗത ശുപാർശകൾ നൽകുന്നു."
    },
    faq4q: {
      en: "How often are market prices updated?",
      pa: "ਮਾਰਕੀਟ ਭਾਅ ਕਿੰਨੀ ਵਾਰ ਅਪਡੇਟ ਹੁੰਦੇ ਹਨ?",
      hi: "बाजार मूल्य कितनी बार अपडेट होते हैं?",
      ml: "മാർക്കറ്റ് വില എത്രവേൾ അപ്‌ഡേറ്റ് ചെയ്യുന്നു?"
    },
    faq4a: {
      en: "Market prices are updated daily from government agricultural market (mandi) data sources. You can view current prices, historical trends, and price forecasts for various crops in your region.",
      pa: "ਮਾਰਕੀਟ ਭਾਅ ਹਰ ਰੋਜ਼ ਸਰਕਾਰੀ ਖੇਤੀਬਾੜੀ ਮਾਰਕੀਟ (ਮੰਡੀ) ਡਾਟਾ ਸਰੋਤਾਂ ਤੋਂ ਅਪਡੇਟ ਹੁੰਦੇ ਹਨ। ਤੁਸੀਂ ਆਪਣੇ ਖੇਤਰ ਦੀਆਂ ਵੱਖ-ਵੱਖ ਫਸਲਾਂ ਲਈ ਮੌਜੂਦਾ ਭਾਅ, ਇਤਿਹਾਸਕ ਰੁਝਾਨ ਅਤੇ ਭਾਅ ਭਵਿੱਖਬਾਣੀ ਦੇਖ ਸਕਦੇ ਹੋ।",
      hi: "बाजार मूल्य प्रतिदिन सरकारी कृषि मंडी डेटा स्रोतों से अपडेट होते हैं। आप अपने क्षेत्र की विभिन्न फसलों के वर्तमान मूल्य, ऐतिहासिक रुझान और मूल्य पूर्वानुमान देख सकते हैं।",
      ml: "മാർക്കറ്റ് വിലകൾ സർക്കാർ കൃഷി മാർക്കറ്റ് (മണ്ടി) ഡാറ്റാ സ്രോതസ്സുകളിൽ നിന്ന് ദിവസേന അപ്‌ഡേറ്റ് ചെയ്യുന്നു. നിങ്ങളുടെ പ്രദേശത്തെ വിവിധ വിളകളുടെ നിലവിലെ വില, ചരിത്ര പ്രവണതകൾ, വില പ്രവചനം എന്നിവ കാണാം."
    },
    faq5q: {
      en: "Is my personal information secure?",
      pa: "ਕੀ ਮੇਰੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਸੁਰੱਖਿਅਤ ਹੈ?",
      hi: "क्या मेरी व्यक्तिगत जानकारी सुरक्षित है?",
      ml: "എന്റെ വ്യക്തിഗത വിവരങ്ങൾ സുരക്ഷിതമാണോ?"
    },
    faq5a: {
      en: "Yes, we take data security seriously. Your personal information is encrypted and stored securely. We do not share your data with third parties without your explicit consent. You can review our complete privacy policy in the app settings.",
      pa: "ਹਾਂ, ਅਸੀਂ ਡਾਟਾ ਸੁਰੱਖਿਆ ਨੂੰ ਗੰਭੀਰਤਾ ਨਾਲ ਲੈਂਦੇ ਹਾਂ। ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਇੰਕ੍ਰਿਪਟ ਕੀਤੀ ਜਾਂਦੀ ਹੈ ਅਤੇ ਸੁਰੱਖਿਅਤ ਤਰੀਕੇ ਨਾਲ ਸੰਭਾਲੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਤੁਹਾਡਾ ਡਾਟਾ ਤੁਹਾਡੀ ਸਪਸ਼ਟ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਕਿਸੇ ਤੀਜੇ ਪੱਖੀ ਨਾਲ ਸਾਂਝਾ ਨਹੀਂ ਕਰਦੇ। ਤੁਸੀਂ ਐਪ ਸੈਟਿੰਗ ਵਿੱਚ ਸਾਡੀ ਪੂਰੀ ਪਰਾਈਵੇਟ ਨੀਤੀ ਦੀ ਸਮੀਖਿਆ ਕਰ ਸਕਦੇ ਹੋ।",
      hi: "हाँ, हम डेटा सुरक्षा को गंभीरता से लेते हैं। आपकी व्यक्तिगत जानकारी एन्क्रिप्टेड और सुरक्षित रूप से संग्रहीत होती है। हम आपकी जानकारी को आपकी स्पष्ट अनुमति के बिना किसी तीसरे पक्ष के साथ साझा नहीं करते। आप ऐप सेटिंग्स में हमारी पूरी गोपनीयता नीति देख सकते हैं।",
      ml: "അതെ, ഞങ്ങൾ ഡാറ്റാ സുരക്ഷയെ ഗൗരവമായി കാണുന്നു. നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ എൻക്രിപ്റ്റ് ചെയ്ത് സുരക്ഷിതമായി സൂക്ഷിക്കുന്നു. നിങ്ങളുടെ വ്യക്തമായ സമ്മതം ഇല്ലാതെ ഞങ്ങൾ നിങ്ങളുടെ ഡാറ്റാ മൂന്നാം കക്ഷിയുമായി പങ്കിടുന്നില്ല. ആപ്പ് സജ്ജീകരണത്തിൽ ഞങ്ങളുടെ മുഴുവൻ സ്വകാര്യതാ നയം പരിശോധിക്കാം."
    },
    faq6q: {
      en: "How do I reset my password?",
      pa: "ਮੈਂ ਆਪਣਾ ਪਾਸਵਰਡ ਕਿਵੇਂ ਰੀਸੈਟ ਕਰਾਂ?",
      hi: "मैं अपना पासवर्ड कैसे रीसेट करूं?",
      ml: "എങ്ങനെ പാസ്‌വേഡ് റീസെറ്റ് ചെയ്യാം?"
    },
    faq6a: {
      en: "To reset your password, go to the login screen and tap 'Forgot Password'. Enter your registered mobile number to receive a verification code. Enter the code and set your new password.",
      pa: "ਪਾਸਵਰਡ ਰੀਸੈਟ ਕਰਨ ਲਈ, ਲੌਗਇਨ ਸਕਰੀਨ 'ਤੇ ਜਾਓ ਅਤੇ 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ' 'ਤੇ ਟੈਪ ਕਰੋ। ਆਪਣਾ ਰਜਿਸਟਰ ਕੀਤਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਰਜ ਕਰੋ, ਤਸਦੀਕ ਕੋਡ ਪ੍ਰਾਪਤ ਕਰੋ, ਅਤੇ ਨਵਾਂ ਪਾਸਵਰਡ ਸੈਟ ਕਰੋ।",
      hi: "पासवर्ड रीसेट करने के लिए, लॉगिन स्क्रीन पर जाएं और 'पासवर्ड भूल गए' पर टैप करें। अपना पंजीकृत मोबाइल नंबर दर्ज करें, सत्यापन कोड प्राप्त करें, और नया पासवर्ड सेट करें।",
      ml: "പാസ്‌വേഡ് റീസെറ്റ് ചെയ്യാൻ, ലോഗിൻ സ്ക്രീനിലേക്ക് പോവുക, 'പാസ്‌വേഡ് മറന്നോ?' എന്നതിൽ ടാപ്പ് ചെയ്യുക. നിങ്ങളുടെ രജിസ്റ്റർ ചെയ്ത മൊബൈൽ നമ്പർ നൽകുക, സ്ഥിരീകരണ കോഡ് ലഭിക്കുക, കോഡ് നൽകുക, പുതിയ പാസ്‌വേഡ് സജ്ജീകരിക്കുക."
    },
    faq7q: {
      en: "Can I use the app offline?",
      pa: "ਕੀ ਮੈਂ ਐਪ ਆਫਲਾਈਨ ਵਰਤ ਸਕਦਾ ਹਾਂ?",
      hi: "क्या मैं ऐप ऑफलाइन उपयोग कर सकता हूँ?",
      ml: "ആപ്പ് ഓഫ്‌ലൈൻ ഉപയോഗിക്കാമോ?"
    },
    faq7a: {
      en: "Yes, many features of the app work offline. Your field data, crop information, and previous recommendations are available without internet. However, weather updates, market prices, and AI recommendations require an internet connection to refresh.",
      pa: "ਹਾਂ, ਐਪ ਦੀਆਂ ਕਈ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਆਫਲਾਈਨ ਕੰਮ ਕਰਦੀਆਂ ਹਨ। ਤੁਹਾਡਾ ਖੇਤਰ ਡਾਟਾ, ਫਸਲ ਜਾਣਕਾਰੀ ਅਤੇ ਪਿਛਲੇ ਸੁਝਾਅ ਇੰਟਰਨੈੱਟ ਤੋਂ ਬਿਨਾਂ ਉਪਲਬਧ ਹਨ। ਪਰ ਮੌਸਮ ਅਪਡੇਟ, ਮਾਰਕੀਟ ਭਾਅ ਅਤੇ AI ਸੁਝਾਅ ਲਈ ਇੰਟਰਨੈੱਟ ਕਨੈਕਸ਼ਨ ਦੀ ਲੋੜ ਹੁੰਦੀ ਹੈ।",
      hi: "हाँ, ऐप की कई सुविधाएँ ऑफलाइन काम करती हैं। आपके क्षेत्र का डेटा, फसल की जानकारी और पिछले सुझाव इंटरनेट के बिना उपलब्ध हैं। लेकिन मौसम अपडेट, बाजार मूल्य और एआई सुझावों के लिए इंटरनेट कनेक्शन आवश्यक है।",
      ml: "അതെ, ആപ്പിന്റെ പല ഫീച്ചറുകളും ഓഫ്‌ലൈൻ പ്രവർത്തിക്കും. നിങ്ങളുടെ വയൽ ഡാറ്റ, വിള വിവരങ്ങൾ, പഴയ ശുപാർശകൾ എന്നിവ ഇന്റർനെറ്റ് ഇല്ലാതെ ലഭ്യമാണ്. എന്നാൽ കാലാവസ്ഥ അപ്‌ഡേറ്റുകൾ, മാർക്കറ്റ് വില, AI ശുപാർശകൾ എന്നിവയ്ക്ക് ഇന്റർനെറ്റ് കണക്ഷൻ ആവശ്യമുണ്ട്."
    },
    faq8q: {
      en: "How do I report a technical issue?",
      pa: "ਮੈਂ ਤਕਨੀਕੀ ਸਮੱਸਿਆ ਕਿਵੇਂ ਰਿਪੋਰਟ ਕਰਾਂ?",
      hi: "मैं तकनीकी समस्या कैसे रिपोर्ट करूं?",
      ml: "എങ്ങനെ ടെക്നിക്കൽ പ്രശ്നം റിപ്പോർട്ട് ചെയ്യാം?"
    },
    faq8a: {
      en: "To report a technical issue, go to Profile > Help & Support > Report an Issue. Describe the problem you're experiencing, and our support team will respond within 24 hours. You can also include screenshots to help us understand the issue better.",
      pa: "ਤਕਨੀਕੀ ਸਮੱਸਿਆ ਰਿਪੋਰਟ ਕਰਨ ਲਈ, ਪ੍ਰੋਫਾਈਲ > ਮਦਦ ਅਤੇ ਸਹਾਇਤਾ > ਸਮੱਸਿਆ ਰਿਪੋਰਟ ਕਰੋ 'ਤੇ ਜਾਓ। ਆਪਣੀ ਸਮੱਸਿਆ ਦਾ ਵੇਰਵਾ ਦਿਓ, ਸਾਡੀ ਟੀਮ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਜਵਾਬ ਦੇਵੇਗੀ। ਤੁਸੀਂ ਸਮੱਸਿਆ ਨੂੰ ਵਧੀਆ ਸਮਝਣ ਲਈ ਸਕਰੀਨਸ਼ਾਟ ਵੀ ਸ਼ਾਮਲ ਕਰ ਸਕਦੇ ਹੋ।",
      hi: "तकनीकी समस्या रिपोर्ट करने के लिए, प्रोफाइल > सहायता और समर्थन > समस्या रिपोर्ट करें पर जाएं। अपनी समस्या का विवरण दें, हमारी टीम 24 घंटे में जवाब देगी। आप स्क्रीनशॉट भी जोड़ सकते हैं ताकि हम समस्या को बेहतर समझ सकें।",
      ml: "ടെക്നിക്കൽ പ്രശ്നം റിപ്പോർട്ട് ചെയ്യാൻ, പ്രൊഫൈൽ > സഹായവും പിന്തുണയും > പ്രശ്നം റിപ്പോർട്ട് ചെയ്യുക എന്നതിലേക്ക് പോവുക. നിങ്ങൾ അനുഭവിക്കുന്ന പ്രശ്നം വിശദീകരിക്കുക, ഞങ്ങളുടെ ടീം 24 മണിക്കൂറിനുള്ളിൽ പ്രതികരിക്കും. പ്രശ്നം കൂടുതൽ മനസ്സിലാക്കാൻ സ്ക്രീൻഷോട്ടുകൾ ഉൾപ്പെടുത്താം."
    },
    emailSupport: {
      en: "Email Support",
      pa: "ਈਮੇਲ ਸਹਾਇਤਾ",
      hi: "ईमेल सहायता",
      ml: "ഇമെയിൽ പിന്തുണ"
    },
    emailSupportDesc: {
      en: "Contact our support team via email",
      pa: "ਸਾਡੀ ਸਹਾਇਤਾ ਟੀਮ ਨਾਲ ਈਮੇਲ ਰਾਹੀਂ ਸੰਪਰਕ ਕਰੋ",
      hi: "हमारी सहायता टीम से ईमेल द्वारा संपर्क करें",
      ml: "ഞങ്ങളുടെ പിന്തുണ ടീമുമായി ഇമെയിൽ വഴി ബന്ധപ്പെടുക"
    },
    phoneSupport: {
      en: "Phone Support",
      pa: "ਫੋਨ ਸਹਾਇਤਾ",
      hi: "फोन सहायता",
      ml: "ഫോൺ പിന്തുണ"
    },
    phoneSupportDesc: {
      en: "Call our customer service team",
      pa: "ਸਾਡੀ ਗ੍ਰਾਹਕ ਸੇਵਾ ਟੀਮ ਨੂੰ ਕਾਲ ਕਰੋ",
      hi: "हमारी ग्राहक सेवा टीम को कॉल करें",
      ml: "ഞങ്ങളുടെ കസ്റ്റമർ സർവീസ് ടീമിനെ വിളിക്കുക"
    },
    liveChat: {
      en: "Live Chat",
      pa: "ਲਾਈਵ ਚੈਟ",
      hi: "लाइव चैट",
      ml: "ലൈവ് ചാറ്റ്"
    },
    liveChatDesc: {
      en: "Chat with our support team in real-time",
      pa: "ਅਸੀਂ ਤੁਹਾਡੀ ਸਹਾਇਤਾ ਟੀਮ ਨਾਲ ਅਸਲ-ਸਮੇਂ ਵਿੱਚ ਗੱਲਬਾਤ ਕਰੋ",
      hi: "हमारी सहायता टीम से वास्तविक समय में चैट करें",
      ml: "ഞങ്ങളുടെ പിന്തുണ ടീമുമായി തത്സമയത്തിൽ ചാറ്റ് ചെയ്യുക"
    },
    liveChatComingSoon: {
      en: "Live chat support will be available in the next update",
      pa: "ਲਾਈਵ ਚੈਟ ਸਹਾਇਤਾ ਅਗਲੇ ਅਪਡੇਟ ਵਿੱਚ ਉਪਲਬਧ ਹੋਵੇਗੀ",
      hi: "लाइव चैट सहायता अगले अपडेट में उपलब्ध होगी",
      ml: "ലൈവ് ചാറ്റ് പിന്തുണ അടുത്ത അപ്‌ഡേറ്റിൽ ലഭ്യമായിരിക്കും"
    },
    videoTutorials: {
      en: "Video Tutorials",
      pa: "ਵੀਡੀਓ ਟਿਊਟੋਰਿਅਲ",
      hi: "वीडियो ट्यूटोरियल",
      ml: "വീഡിയോ ട്യൂട്ടോറിയലുകൾ"
    },
    videoTutorialsDesc: {
      en: "Watch helpful video guides",
      pa: "ਮਦਦਗਾਰ ਵੀਡੀਓ ਗਾਈਡਾਂ ਦੇਖੋ",
      hi: "सहायक वीडियो गाइड देखें",
      ml: "ഉപകാരപ്രദമായ വീഡിയോ ഗൈഡുകൾ കാണുക"
    },
    videoTutorialsComingSoon: {
      en: "Video tutorials will be available in the next update",
      pa: "ਵੀਡੀਓ ਟਿਊਟੋਰਿਅਲ ਅਗਲੇ ਅਪਡੇਟ ਵਿੱਚ ਉਪਲਬਧ ਹੋਣਗੇ",
      hi: "वीडियो ट्यूटोरियल अगले अपडेट में उपलब्ध होंगे",
      ml: "വീഡിയോ ട്യൂട്ടോറിയലുകൾ അടുത്ത അപ്‌ഡേറ്റിൽ ലഭ്യമായിരിക്കും"
    },
    faq: {
      en: "Frequently Asked Questions",
      pa: "ਅਕਸਰ ਪੁੱਛੇ ਜਾਣ ਵਾਲੇ ਸਵਾਲ",
      hi: "अक्सर पूछे जाने वाले प्रश्न",
      ml: "അടിക്കടി ചോദിക്കുന്ന ചോദ്യങ്ങൾ"
    },
    cantFind: {
      en: "Can't find what you're looking for?",
      pa: "ਜੋ ਤੁਸੀਂ ਲੱਭ ਰਹੇ ਹੋ ਉਹ ਨਹੀਂ ਮਿਲ ਰਿਹਾ?",
      hi: "जो आप ढूंढ रहे हैं वह नहीं मिल रहा है?",
      ml: "നിങ്ങൾ അന്വേഷിക്കുന്നത് കണ്ടെത്താനായില്ലേ?"
    },
    contactSupport: {
      en: "Contact Support",
      pa: "ਸਹਾਇਤਾ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
      hi: "सहायता से संपर्क करें",
      ml: "പിന്തുണയുമായി ബന്ധപ്പെടുക"
    },
    feedbackComingSoon: {
      en: "Support contact feature will be available in the next update!",
      pa: "ਸਹਾਇਤਾ ਸੰਪਰਕ ਵਿਸ਼ੇਸ਼ਤਾ ਅਗਲੇ ਅਪਡੇਟ ਵਿੱਚ ਉਪਲਬਧ ਹੋਵੇਗੀ!",
      hi: "सहायता संपर्क सुविधा अगले अपडेट में उपलब्ध होगी!",
      ml: "പിന്തുണാ ബന്ധപ്പെടൽ ഫീച്ചർ അടുത്ത അപ്‌ഡേറ്റിൽ ലഭ്യമായിരിക്കും!"
    },
    // Advisory Screen keys
    loadingMarketData: {
      en: "Loading market data...",
      pa: "ਮਾਰਕੀਟ ਡਾਟਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
      hi: "बाजार डेटा लोड हो रहा है...",
      ml: "മാർക്കറ്റ് ഡാറ്റ ലോഡ് ചെയ്യുന്നു..."
    },
    getFertilizerPlan: {
      en: "Get Fertilizer Plan",
      pa: "ਖਾਦ ਯੋਜਨਾ ਪ್ರਾਪਤ ਕਰੋ",
      hi: "उर्वरक योजना प्राप्त करें",
      ml: "വള പദ്ധതി നേടുക"
    },
    uploadSoilHealthCard: {
      en: "Upload Soil Health Card",
      pa: "ਮਿੱਟੀ ਸਿਹਤ ਕਾਰਡ ਅਪਲੋਡ ਕਰੋ",
      hi: "मृदा स्वास्थ्य कार्ड अपलोड करें",
      ml: "മണ്ണ് ആരോഗ്യ കാർഡ് അപ്‌ലോഡ് ചെയ്യുക"
    },
    viewPersonalizedRecommendations: {
      en: "View personalized fertilizer recommendations",
      pa: "ਨਿੱਜੀ ਖਾਦ ਸਿਫਾਰਸ਼ਾਂ ਦੇਖੋ",
      hi: "व्यक्तिगत उर्वरक सिफारिशें देखें",
      ml: "വ്യക്തിഗത വള ശുപാർശകൾ കാണുക"
    },
    weatherAlert: {
      en: "Weather Alert",
      pa: "ਮੌਸਮ ਚੇਤਾਵਨੀ",
      hi: "मौसम अलर्ट",
      ml: "കാലാവസ്ഥ മുന്നറിയിപ്പ്"
    },
    heavyRainfallExpected: {
      en: "Heavy rainfall expected",
      pa: "ਭਾਰੀ ਬਾਰਸ਼ ਦੀ ਸੰਭਾਵਨਾ",
      hi: "भारी बारिश की संभावना",
      ml: "കനത്ത മഴ പ്രതീക്ഷിക്കുന്നു"
    },
    protectCropsFromWaterlogging: {
      en: "Protect crops from waterlogging",
      pa: "ਫਸਲਾਂ ਨੂੰ ਜਲ ਜਮਾਓ ਤੋਂ ਬਚਾਓ",
      hi: "फसलों को जलभराव से बचाएं",
      ml: "വിളകളെ ജലകോർക്കലിൽ നിന്ന് സംരക്ഷിക്കുക"
    },
    currentMandiRates: {
      en: "Current mandi rates",
      pa: "ਵਰਤਮਾਨ ਮੰਡੀ ਭਾਅ",
      hi: "वर्तमान मंडी दर",
      ml: "നിലവിലെ മണ്ടി നിരക്കുകൾ"
    },
    viewMoreCropPrices: {
      en: "View more crop prices",
      pa: "ਹੋਰ ਫਸਲ ਭਾਅ ਦੇਖੋ",
      hi: "अधिक फसल मूल्य देखें",
      ml: "കൂടുതൽ വിള വിലകൾ കാണുക"
    },
    pestManagement: {
      en: "Pest Management",
      pa: "ਕੀੜੇ ਪ੍ਰਬੰਧਨ",
      hi: "कीट प्रबंधन",
      ml: "കീട നിയന്ത്രണം"
    },
    aphidControlMeasures: {
      en: "Aphid control measures",
      pa: "ਮਾਹੂ ਨਿਯੰਤਰਣ ਉਪਾਅ",
      hi: "माहू नियंत्रण उपाय",
      ml: "മാഹു നിയന്ത്രണ നടപടികൾ"
    },
    earlyDetectionTreatmentRecommended: {
      en: "Early detection and treatment recommended",
      pa: "ਛੇਤੀ ਪਤਾ ਲਗਾਉਣ ਅਤੇ ਇਲਾਜ ਦੀ ਸਿਫਾਰਸ਼",
      hi: "शीघ्र पता लगाने और उपचार की सिफारिश",
      ml: "നേരത്തെ കണ്ടെത്തലും ചികിത്സയും ശുപാർശ ചെയ്യുന്നു"
    },
    plantDisease: {
      en: "Plant Disease",
      pa: "ਪੌਦੇ ਦੀ ਬਿਮਾਰੀ",
      hi: "पौधे की बीमारी",
      ml: "ചെടി രോഗം"
    },
    diseaseDetectionInfo: {
      en: "Disease detection available",
      pa: "ਬਿਮਾਰੀ ਪਤਾ ਲਗਾਉਣਾ ਉਪਲਬਧ",
      hi: "रोग पहचान उपलब्ध",
      ml: "രോഗ കണ്ടെത്തൽ ലഭ്യമാണ്"
    },
    detectPlantDiseasesDesc: {
      en: "Detect and treat plant diseases early",
      pa: "ਪੌਦਿਆਂ ਦੀਆਂ ਬਿਮਾਰੀਆਂ ਛੇਤੀ ਪਤਾ ਲਗਾਓ ਅਤੇ ਇਲਾਜ ਕਰੋ",
      hi: "पौधों की बीमारियों को जल्दी पहचानें और उपचार करें",
      ml: "ചെടി രോഗങ്ങൾ നേരത്തെ കണ്ടെത്തി ചികിത്സിക്കുക"
    },
    irrigationSchedule: {
      en: "Irrigation Schedule",
      pa: "ਸਿੰਚਾਈ ਸਮਾਂ-ਸਾਰਣੀ",
      hi: "सिंचाई अनुसूची",
      ml: "ജലസേചന ഷെഡ്യൂൾ"
    },
    optimalWateringPlan: {
      en: "Optimal watering plan",
      pa: "ਉਤਮ ਪਾਣੀ ਦੇਣ ਦੀ ਯੋਜਨਾ",
      hi: "इष्टतम पानी देने की योजना",
      ml: "ഒപ്റ്റിമൽ നനയൽ പദ്ധതി"
    },
    adjustIrrigationBasedSoilMoisture: {
      en: "Adjust irrigation based on soil moisture",
      pa: "ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਆਧਾਰ 'ਤੇ ਸਿੰਚਾਈ ਅਨੁਕੂਲ ਕਰੋ",
      hi: "मिट्टी की नमी के आधार पर सिंचाई समायोजित करें",
      ml: "മണ്ണിന്റെ ഈർപ്പം അനുസരിച്ച് ജലസേചനം ക്രമീകരിക്കുക"
    },
    cropMonitoring: {
      en: "Crop Monitoring",
      pa: "ਫਸਲ ਨਿਗਰਾਨੀ",
      hi: "फसल निगरानी",
      ml: "വിള നിരീക്ഷണം"
    },
    healthAssessment: {
      en: "Health assessment available",
      pa: "ਸਿਹਤ ਮੁਲਾਂਕਣ ਉਪਲਬਧ",
      hi: "स्वास्थ्य मूल्यांकन उपलब्ध",
      ml: "ആരോഗ്യ വിലയിരുത്തൽ ലഭ്യമാണ്"
    },
    regularFieldInspectionRecommended: {
      en: "Regular field inspection recommended",
      pa: "ਨਿਯਮਤ ਖੇਤ ਨਿਰੀਖਣ ਦੀ ਸਿਫਾਰਸ਼",
      hi: "नियमित खेत निरीक्षण की सिफारिश",
      ml: "സ്ഥിരമായ വയൽ പരിശോധന ശുപാർശ ചെയ്യുന്നു"
    },
    advisory: {
      en: "Advisory",
      pa: "ਸਲਾਹ",
      hi: "सलाह",
      ml: "ഉപദേശം"
    },
    highPriority: {
      en: "High Priority",
      pa: "ਉੱਚ ਤਰਜੀਹ",
      hi: "उच्च प्राथमिकता",
      ml: "ഉയർന്ന മുൻഗണന"
    },
    totalItems: {
      en: "Total Items",
      pa: "ਕੁੱਲ ਆਈਟਮਾਂ",
      hi: "कुल आइटम",
      ml: "ആകെ ഇനങ്ങൾ"
    },
    noAdvisoryItems: {
      en: "No advisory items found",
      pa: "ਕੋਈ ਸਲਾਹਕਾਰ ਆਈਟਮ ਨਹੀਂ ਮਿਲੀਆਂ",
      hi: "कोई सलाहकार आइटम नहीं मिला",
      ml: "ഉപദേശ ഇനങ്ങളൊന്നും കണ്ടെത്തിയില്ല"
    },
    lastUpdated: {
      en: "Last Updated",
      pa: "ਆਖਰੀ ਅੱਪਡੇਟ",
      hi: "आखिरी अपडेट",
      ml: "അവസാനം അപ്‌ഡേറ്റ് ചെയ്തത്"
    }
  },

  // Market
  market: {
    marketPrices: {
      en: "Market Prices",
      pa: "ਮਾਰਕਿਟ ਦੇ ਭਾਅ",
      hi: "बाजार दर",
      ml: "മാർക്കറ്റ് വിലകൾ"
    },
    priceToday: {
      en: "Today's Price",
      pa: "ਅੱਜ ਦਾ ਭਾਅ",
      hi: "आज का भाव",
      ml: "ഇന്നത്തെ വില"
    },
    mspPrices: {
      en: "MSP Prices",
      pa: "MSP ਭਾਅ",
      hi: "MSP भाव",
      ml: "MSP വിലകൾ"
    },
    localMandi: {
      en: "Local Mandi Prices",
      pa: "ਸਥਾਨਕ ਮੰਡੀ ਦੇ ਭਾਅ",
      hi: "स्थानीय मंडी के भाव",
      ml: "പ്രാദേശിക മണ്ടി വിലകൾ"
    },
    priceHistory: {
      en: "Price History",
      pa: "ਮੁੱਲ ਇਤਿਹਾਸ",
      hi: "मूल्य इतिहास",
      ml: "വിലയുടെ ചരിത്രം"
    },
    searchCrop: {
      en: "Search for crop prices",
      pa: "ਫਸਲਾਂ ਦੇ ਭਾਅ ਲਈ ਖੋਜ",
      hi: "फसलों के भाव के लिए खोज",
      ml: "വിളയുടെ വിലകൾ തിരയുക"
    }
  },

  // Privacy Policy section
  privacy: {
    privacyPolicy: {
      en: "Privacy Policy",
      pa: "ਪਰਾਈਵੇਟ ਨੀਤੀ",
      hi: "गोपनीयता नीति",
      ml: "സ്വകാര്യതാ നയം"
    },
    lastUpdated: {
      en: "Last Updated",
      pa: "ਆਖਰੀ ਅਪਡੇਟ",
      hi: "आखिरी अपडेट",
      ml: "അവസാനമായി അപ്‌ഡേറ്റ് ചെയ്തത്"
    },
    contactUs: {
      en: "Contact Us",
      pa: "ਸੰਪਰਕ ਕਰੋ",
      hi: "संपर्क करें",
      ml: "ബന്ധപ്പെടുക"
    },
    contactText: {
      en: "For privacy-related questions or requests, contact us:",
      pa: "ਪਰਾਈਵੇਟ ਨੀਤੀ ਸੰਬੰਧੀ ਸਵਾਲਾਂ ਜਾਂ ਬੇਨਤੀਆਂ ਲਈ, ਸਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੋ:",
      hi: "गोपनीयता से जुड़े सवालों या अनुरोधों के लिए, हमसे संपर्क करें:",
      ml: "സ്വകാര്യതയുമായി ബന്ധപ്പെട്ട ചോദ്യങ്ങൾ അല്ലെങ്കിൽ അഭ്യർത്ഥനകൾക്കായി ഞങ്ങളെ ബന്ധപ്പെടുക:"
    },
    email: {
      en: "Email",
      pa: "ਈਮੇਲ",
      hi: "ईमेल",
      ml: "ഇമെയിൽ"
    },
    phone: {
      en: "Phone",
      pa: "ਫੋਨ",
      hi: "फोन",
      ml: "ഫോൺ"
    },
    address: {
      en: "Address",
      pa: "ਪਤਾ",
      hi: "पता",
      ml: "വിലാസം"
    },
    infoCollectTitle: {
      en: "Information We Collect",
      pa: "ਅਸੀਂ ਕੀ ਜਾਣਕਾਰੀ ਇਕੱਠੀ ਕਰਦੇ ਹਾਂ",
      hi: "हम कौन सी जानकारी एकत्र करते हैं",
      ml: "നാം ശേഖരിക്കുന്ന വിവരങ്ങൾ"
    },
    infoCollect1: {
      en: "Personal information such as name, contact details, and location when you register or use our services.",
      pa: "ਨਾਮ, ਸੰਪਰਕ ਵੇਰਵੇ ਅਤੇ ਸਥਾਨ ਵਰਗੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਜਦੋਂ ਤੁਸੀਂ ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ ਦੀ ਵਰਤੋਂ ਜਾਂ ਰਜਿਸਟਰ ਕਰਦੇ ਹੋ।",
      hi: "नाम, संपर्क विवरण और स्थान जैसी व्यक्तिगत जानकारी जब आप हमारी सेवाओं का उपयोग या पंजीकरण करते हैं।",
      ml: "നിങ്ങൾ രജിസ്റ്റർ ചെയ്യുമ്പോഴും ഞങ്ങളുടെ സേവനങ്ങൾ ഉപയോഗിക്കുമ്പോഴും പേര്, ബന്ധപ്പെടാനുള്ള വിശദാംശങ്ങൾ, സ്ഥലം എന്നിവ പോലുള്ള വ്യക്തിഗത വിവരങ്ങൾ"
    },
    infoCollect2: {
      en: "Farm-related data including field locations, crop types, soil health information, and farming practices.",
      pa: "ਖੇਤ-ਸਬੰਧੀ ਡਾਟਾ ਜਿਵੇਂ ਖੇਤਾਂ ਦੇ ਸਥਾਨ, ਫਸਲਾਂ ਦੀ ਕਿਸਮ, ਮਿੱਟੀ ਦੀ ਸਿਹਤ ਅਤੇ ਖੇਤੀਬਾੜੀ ਦੀਆਂ ਪ੍ਰਥਾਵਾਂ।",
      hi: "खेत से जुड़ा डेटा जैसे खेत का स्थान, फसल का प्रकार, मिट्टी की सेहत और कृषि पद्धतियाँ।",
      ml: "വയലുകളുടെ സ്ഥാനം, വിളയുടെ തരം, മണ്ണിന്റെ ആരോഗ്യ വിവരങ്ങൾ, കൃഷി രീതികൾ എന്നിവ ഉൾപ്പെടെയുള്ള കൃഷിയുമായി ബന്ധപ്പെട്ട ഡാറ്റ"
    },
    infoCollect3: {
      en: "Device information and usage statistics to improve app performance and user experience.",
      pa: "ਐਪ ਦੀ ਕਾਰਗੁਜ਼ਾਰੀ ਅਤੇ ਵਰਤੋਂਕਾਰ ਅਨੁਭਵ ਨੂੰ ਸੁਧਾਰਣ ਲਈ ਡਿਵਾਈਸ ਜਾਣਕਾਰੀ ਅਤੇ ਵਰਤੋਂ ਅੰਕੜੇ।",
      hi: "ऐप प्रदर्शन और उपयोगकर्ता अनुभव सुधारने के लिए डिवाइस जानकारी और उपयोग सांख्यिकी।",
      ml: "ആപ്പ് പ്രകടനം മെച്ചപ്പെടുത്താനും ഉപയോക്തൃ അനുഭവം വർദ്ധിപ്പിക്കാനും ഉപകരണ വിവരങ്ങളും ഉപയോഗ സ്ഥിതിവിവരക്കണക്കും"
    },
    infoCollect4: {
      en: "Photos and media you choose to upload related to your fields and crops.",
      pa: "ਤੁਸੀਂ ਆਪਣੇ ਖੇਤਾਂ ਅਤੇ ਫਸਲਾਂ ਨਾਲ ਸੰਬੰਧਿਤ ਜੋ ਫੋਟੋਆਂ ਅਤੇ ਮੀਡੀਆ ਅੱਪਲੋਡ ਕਰਦੇ ਹੋ।",
      hi: "आपके खेत और फसल से संबंधित वे फोटो और मीडिया जिन्हें आप अपलोड करते हैं।",
      ml: "നിങ്ങളുടെ വയലുകളും വിളകളും സംബന്ധിച്ചുള്ള നിങ്ങൾ അപ്‌ലോഡ് ചെയ്യുന്ന ഫോട്ടോകളും മീഡിയയും"
    },
      infoCollect5: {
        en: "Any other information you voluntarily provide to us.",
        pa: "ਕੋਈ ਹੋਰ ਜਾਣਕਾਰੀ ਜੋ ਤੁਸੀਂ ਸਾਨੂੰ ਸਵੈਚਲਿਤ ਤੌਰ 'ਤੇ ਦਿੰਦੇ ਹੋ।",
        hi: "कोई अन्य जानकारी जो आप स्वेच्छा से हमें प्रदान करते हैं।",
        ml: "നിങ്ങൾ സ്വമേധയാ ഞങ്ങൾക്ക് നൽകുന്ന മറ്റ് വിവരങ്ങൾ"
      },
    infoUseTitle: {
      en: "How We Use the user's Information",
      pa: "ਅਸੀਂ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਕਿਵੇਂ ਵਰਤਦੇ ਹਾਂ",
      hi: "हम आपकी जानकारी का उपयोग कैसे करते हैं",
      ml: "ഉപയോക്താവിന്റെ വിവരങ്ങൾ ഞങ്ങൾ എങ്ങനെ ഉപയോഗിക്കുന്നു"
    },
    infoUse1: {
      en: "To provide personalized agricultural recommendations and insights for your specific farming needs.",
      pa: "ਤੁਹਾਡੀਆਂ ਖੇਤੀਬਾੜੀ ਦੀਆਂ ਲੋੜਾਂ ਲਈ ਨਿੱਜੀ ਸਿਫਾਰਸ਼ਾਂ ਅਤੇ ਜਾਣਕਾਰੀ ਪ੍ਰਦਾਨ ਕਰਨ ਲਈ।",
      hi: "आपकी कृषि आवश्यकताओं के लिए व्यक्तिगत सिफारिशें और जानकारी प्रदान करने के लिए।",
      ml: "നിങ്ങളുടെ കൃഷി ആവശ്യങ്ങൾക്കായി വ്യക്തിഗത ശുപാർശകളും അവലോകനങ്ങളും നൽകാൻ"
    },
    infoUse2: {
      en: "To improve our services and develop new features based on user feedback and usage patterns.",
      pa: "ਵਰਤੋਂਕਾਰ ਫੀਡਬੈਕ ਅਤੇ ਵਰਤੋਂ ਪੈਟਰਨ ਦੇ ਆਧਾਰ 'ਤੇ ਸੇਵਾਵਾਂ ਨੂੰ ਸੁਧਾਰਣ ਅਤੇ ਨਵੀਆਂ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਵਿਕਸਿਤ ਕਰਨ ਲਈ।",
      hi: "उपयोगकर्ता प्रतिक्रिया और उपयोग पैटर्न के आधार पर सेवाओं को सुधारने और नई सुविधाएँ विकसित करने के लिए।",
      ml: "ഉപയോക്തൃ അഭിപ്രായവും ഉപയോഗ രീതികളും അടിസ്ഥാനമാക്കി സേവനങ്ങൾ മെച്ചപ്പെടുത്താനും പുതിയ സവിശേഷതകൾ വികസിപ്പിക്കാനും"
    },
    infoUse3: {
      en: "To send important notifications about weather alerts, pest warnings, and market price changes.",
      pa: "ਮੌਸਮ ਚੇਤਾਵਨੀ, ਕੀੜਿਆਂ ਦੀ ਚੇਤਾਵਨੀ ਅਤੇ ਮਾਰਕੀਟ ਕੀਮਤ ਤਬਦੀਲੀਆਂ ਬਾਰੇ ਮਹੱਤਵਪੂਰਨ ਨੋਟੀਫਿਕੇਸ਼ਨ ਭੇਜਣ ਲਈ।",
      hi: "मौसम अलर्ट, कीट चेतावनी और बाजार मूल्य परिवर्तनों के बारे में महत्वपूर्ण सूचनाएँ भेजने के लिए।",
      ml: "കാലാവസ്ഥാ മുന്നറിയിപ്പുകൾ, കീട മുന്നറിയിപ്പുകൾ, മാർക്കറ്റ് വില മാറ്റങ്ങൾ എന്നിവയുമായി ബന്ധപ്പെട്ട പ്രധാന അറിയിപ്പുകൾ അയയ്ക്കാൻ"
    },
    infoUse4: {
      en: "To connect you with agricultural experts and community members for knowledge sharing.",
      pa: "ਤੁਹਾਨੂੰ ਖੇਤੀਬਾੜੀ ਮਾਹਿਰਾਂ ਅਤੇ ਕਮਿਊਨਿਟੀ ਮੈਂਬਰਾਂ ਨਾਲ ਜੋੜਨ ਲਈ।",
      hi: "आपको कृषि विशेषज्ञों और समुदाय के सदस्यों से जोड़ने के लिए।",
      ml: "ജ്ഞാനവിനിമയത്തിനായി നിങ്ങളെ കൃഷി വിദഗ്ധരുമായി, കമ്മ്യൂണിറ്റി അംഗങ്ങളുമായി ബന്ധിപ്പിക്കാൻ"
    },
    infoUse5: {
      en: "To analyze trends and generate anonymized agricultural statistics for research purposes.",
      pa: "ਰੁਝਾਨਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ ਅਤੇ ਖੋਜ ਲਈ ਗੁਪਤ ਖੇਤੀਬਾੜੀ ਅੰਕੜੇ ਤਿਆਰ ਕਰਨ ਲਈ।",
      hi: "रुझानों का विश्लेषण करने और शोध के लिए गुमनाम कृषि सांख्यिकी उत्पन्न करने के लिए।",
      ml: "പ്രവണതകൾ വിശകലനം ചെയ്യാനും ഗവേഷണ ആവശ്യങ്ങൾക്കായി അജ്ഞാത കൃഷി സ്ഥിതിവിവരക്കണക്കുകൾ സൃഷ്ടിക്കാനും"
    },
    infoShareTitle: {
      en: "Information Sharing",
      pa: "ਜਾਣਕਾਰੀ ਸਾਂਝਾ ਕਰਨਾ",
      hi: "जानकारी साझा करना",
      ml: "വിവരങ്ങൾ പങ്കിടൽ"
    },
    infoShare1: {
      en: "We do not sell your personal information to third parties under any circumstances.",
      pa: "ਅਸੀਂ ਕਿਸੇ ਵੀ ਹਾਲਤ ਵਿੱਚ ਤੁਹਾਡੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਤੀਜੀ ਪੱਖੀ ਨੂੰ ਨਹੀਂ ਵੇਚਦੇ।",
      hi: "हम किसी भी स्थिति में आपकी व्यक्तिगत जानकारी तीसरे पक्ष को नहीं बेचते।",
      ml: "നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ ഞങ്ങൾ യാതൊരു സാഹചര്യത്തിലും മൂന്നാം കക്ഷികൾക്ക് വിൽക്കില്ല"
    },
    infoShare2: {
      en: "We may share anonymized, aggregated data with agricultural research institutions to improve farming practices.",
      pa: "ਅਸੀਂ ਖੇਤੀਬਾੜੀ ਦੀਆਂ ਪ੍ਰਥਾਵਾਂ ਨੂੰ ਸੁਧਾਰਣ ਲਈ ਗੁਪਤ, ਇਕੱਠੇ ਕੀਤੇ ਡਾਟਾ ਖੇਤੀਬਾੜੀ ਖੋਜ ਸੰਸਥਾਵਾਂ ਨਾਲ ਸਾਂਝਾ ਕਰ ਸਕਦੇ ਹਾਂ।",
      hi: "हम कृषि अनुसंधान संस्थानों के साथ गुमनाम, एकत्रित डेटा साझा कर सकते हैं ताकि कृषि पद्धतियों में सुधार हो सके।",
      ml: "കൃഷി രീതികൾ മെച്ചപ്പെടുത്താൻ കൃഷി ഗവേഷണ സ്ഥാപനങ്ങളുമായി അജ്ഞാതമായ, സമാഹരിച്ച ഡാറ്റ പങ്കിടാം"
    },
    infoShare3: {
      en: "With your explicit consent, we may share specific data with partner organizations to provide additional services.",
      pa: "ਤੁਹਾਡੀ ਸਪਸ਼ਟ ਸਹਿਮਤੀ ਨਾਲ, ਅਸੀਂ ਕੁਝ ਡਾਟਾ ਭਾਈਵਾਲ ਸੰਸਥਾਵਾਂ ਨਾਲ ਸਾਂਝਾ ਕਰ ਸਕਦੇ ਹਾਂ।",
      hi: "आपकी स्पष्ट सहमति से, हम कुछ डेटा साझेदार संगठनों के साथ साझा कर सकते हैं ताकि अतिरिक्त सेवाएँ प्रदान की जा सकें।",
      ml: "നിങ്ങളുടെ വ്യക്തമായ സമ്മതത്തോടെ, അധിക സേവനങ്ങൾ നൽകാൻ ഞങ്ങൾ പങ്കാളി സംഘടനകളുമായി ചില ഡാറ്റ പങ്കിടാം"
    },
    infoShare4: {
      en: "We may disclose information when required by law or to protect our rights and the safety of our users.",
      pa: "ਅਸੀਂ ਜਾਣਕਾਰੀ ਨੂੰ ਕਾਨੂੰਨ ਦੀ ਲੋੜ ਜਾਂ ਆਪਣੇ ਅਧਿਕਾਰਾਂ ਅਤੇ ਵਰਤੋਂਕਾਰਾਂ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਜਾਰੀ ਕਰ ਸਕਦੇ ਹਾਂ।",
      hi: "हम जानकारी का खुलासा तब कर सकते हैं जब कानून द्वारा आवश्यक हो या अपने अधिकारों और उपयोगकर्ताओं की सुरक्षा के लिए।",
      ml: "നിയമം ആവശ്യപ്പെടുമ്പോഴും ഞങ്ങളുടെ അവകാശങ്ങൾ, ഉപയോക്താക്കളുടെ സുരക്ഷ എന്നിവ സംരക്ഷിക്കാനുമാണ് ഞങ്ങൾ വിവരങ്ങൾ വെളിപ്പെടുത്തുന്നത്"
    },
    dataSecurityTitle: {
      en: "Data Security",
      pa: "ਡਾਟਾ ਸੁਰੱਖਿਆ",
      hi: "डेटा सुरक्षा",
      ml: "ഡാറ്റാ സുരക്ഷ"
    },
    dataSecurity1: {
      en: "We implement industry-standard security measures to protect your information from unauthorized access.",
      pa: "ਅਸੀਂ ਤੁਹਾਡੀ ਜਾਣਕਾਰੀ ਨੂੰ ਅਣਅਧਿਕਾਰਤ ਪਹੁੰਚ ਤੋਂ ਬਚਾਉਣ ਲਈ ਉਦਯੋਗ-ਮਿਆਰੀ ਸੁਰੱਖਿਆ ਉਪਾਅ ਲਾਗੂ ਕਰਦੇ ਹਾਂ।",
      hi: "हम आपकी जानकारी को अनधिकृत पहुँच से बचाने के लिए उद्योग-मानक सुरक्षा उपाय लागू करते हैं।",
      ml: "അനധികൃത ആക്‌സസിൽ നിന്ന് നിങ്ങളുടെ വിവരങ്ങൾ സംരക്ഷിക്കാൻ വ്യവസായ-നിലവാര സുരക്ഷാ നടപടികൾ ഞങ്ങൾ നടപ്പാക്കുന്നു"
    },
    dataSecurity2: {
      en: "Your data is encrypted during transmission and storage to ensure confidentiality.",
      pa: "ਤੁਹਾਡਾ ਡਾਟਾ ਟਰਾਂਸਮਿਸ਼ਨ ਅਤੇ ਸਟੋਰੇਜ ਦੌਰਾਨ ਇੰਕ੍ਰਿਪਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।",
      hi: "आपका डेटा ट्रांसमिशन और स्टोरेज के दौरान एन्क्रिप्ट किया जाता है।",
      ml: "ഗോപ്യത ഉറപ്പാക്കാൻ നിങ്ങളുടെ ഡാറ്റ ട്രാൻസ്മിഷനും സ്റ്റോറേജും സമയത്ത് എൻക്രിപ്റ്റ് ചെയ്യുന്നു"
    },
    dataSecurity3: {
      en: "We regularly review and update our security practices to address emerging threats.",
      pa: "ਅਸੀਂ ਨਵੀਆਂ ਖਤਰਨਾਕੀਆਂ ਨੂੰ ਨਿਪਟਣ ਲਈ ਆਪਣੀਆਂ ਸੁਰੱਖਿਆ ਪ੍ਰਥਾਵਾਂ ਦੀ ਨਿਯਮਤ ਸਮੀਖਿਆ ਅਤੇ ਅੱਪਡੇਟ ਕਰਦੇ ਹਾਂ।",
      hi: "हम नई खतरों से निपटने के लिए अपनी सुरक्षा प्रथाओं की नियमित समीक्षा और अपडेट करते हैं।",
      ml: "ഉദയാസന്നമായ ഭീഷണികളെ നേരിടാൻ ഞങ്ങൾ സുരക്ഷാ രീതികൾ നിരന്തരം അവലോകനം ചെയ്ത് പുതുക്കുന്നു"
    },
    dataSecurity4: {
      en: "We maintain backup systems to prevent data loss and ensure service reliability.",
      pa: "ਅਸੀਂ ਡਾਟਾ ਨੁਕਸਾਨ ਤੋਂ ਬਚਾਉਣ ਅਤੇ ਸੇਵਾ ਦੀ ਭਰੋਸੇਯੋਗਤਾ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਬੈਕਅੱਪ ਸਿਸਟਮ ਰੱਖਦੇ ਹਾਂ।",
      hi: "हम डेटा हानि को रोकने और सेवा की विश्वसनीयता सुनिश्चित करने के लिए बैकअप सिस्टम बनाए रखते हैं।",
      ml: "ഡാറ്റ നഷ്ടം തടയാനും സേവന വിശ്വാസ്യത ഉറപ്പാക്കാനും ഞങ്ങൾ ബാക്കപ്പ് സിസ്റ്റങ്ങൾ നിലനിർത്തുന്നു"
    },
    yourRightsTitle: {
      en: "Your Rights",
      pa: "ਤੁਹਾਡੇ ਅਧਿਕਾਰ",
      hi: "आपके अधिकार",
      ml: "നിങ്ങളുടെ അവകാശങ്ങൾ"
    },
    yourRights1: {
      en: "You can access, correct, or delete your personal information through your account settings.",
      pa: "ਤੁਸੀਂ ਆਪਣੇ ਖਾਤੇ ਦੀਆਂ ਸੈਟਿੰਗਾਂ ਰਾਹੀਂ ਆਪਣੀ ਨਿੱਜੀ ਜਾਣਕਾਰੀ ਤੱਕ ਪਹੁੰਚ, ਸੋਧ ਜਾਂ ਮਿਟਾ ਸਕਦੇ ਹੋ।",
      hi: "आप अपने खाते की सेटिंग्स के माध्यम से अपनी व्यक्तिगत जानकारी तक पहुँच सकते हैं, उसे सुधार सकते हैं या हटा सकते हैं।",
      ml: "നിങ്ങളുടെ അക്കൗണ്ട് ക്രമീകരണങ്ങൾ വഴി നിങ്ങൾക്ക് നിങ്ങളുടെ വ്യക്തിഗത വിവരങ്ങൾ ആക്‌സസ് ചെയ്യാനും തിരുത്താനും ഇല്ലാതാക്കാനും കഴിയും"
    },
    yourRights2: {
      en: "You can opt out of non-essential communications and marketing messages at any time.",
      pa: "ਤੁਸੀਂ ਕਿਸੇ ਵੀ ਸਮੇਂ ਗੈਰ-ਅਹੰਕਾਰਪੂਰਨ ਸੰਚਾਰ ਅਤੇ ਮਾਰਕੀਟਿੰਗ ਸੁਨੇਹਿਆਂ ਤੋਂ ਬਾਹਰ ਹੋ ਸਕਦੇ ਹੋ।",
      hi: "आप कभी भी गैर-आवश्यक संचार और विपणन संदेशों से बाहर निकल सकते हैं।",
      ml: "അത്യാവശ്യമായതല്ലാത്ത ആശയവിനിമയങ്ങളിൽ നിന്നും മാർക്കറ്റിംഗ് സന്ദേശങ്ങളിൽ നിന്നും നിങ്ങൾക്ക് എപ്പോഴും പുറത്തുപോകാം"
    },
    yourRights3: {
      en: "You can request a copy of all data we hold about you by contacting our support team.",
      pa: "ਤੁਸੀਂ ਸਾਡੀ ਸਹਾਇਤਾ ਟੀਮ ਨਾਲ ਸੰਪਰਕ ਕਰਕੇ ਆਪਣੇ ਬਾਰੇ ਸਾਡੀ ਕੋਲ ਮੌਜੂਦ ਸਾਰੀ ਜਾਣਕਾਰੀ ਦੀ ਕਾਪੀ ਮੰਗ ਸਕਦੇ ਹੋ।",
      hi: "आप हमारी सहायता टीम से संपर्क करके आपके बारे में हमारे पास मौजूद सभी डेटा की प्रति माँग सकते हैं।",
      ml: "നിങ്ങളെക്കുറിച്ച് ഞങ്ങൾ കൈവശം വയ്ക്കുന്ന എല്ലാ ഡാറ്റയുടെ ഒരു പകർപ്പ് ആവശ്യപ്പെടാൻ നിങ്ങൾക്ക് ഞങ്ങളുടെ പിന്തുണാ ടീമുമായി ബന്ധപ്പെടാം"
    },
    yourRights4: {
  en: "You have the right to withdraw consent for specific data processing activities when applicable.",
  pa: "ਤੁਹਾਨੂੰ ਵਿਸ਼ੇਸ਼ ਡਾਟਾ ਪ੍ਰੋਸੈਸਿੰਗ ਗਤੀਵਿਧੀਆਂ ਲਈ ਸਹਿਮਤੀ ਵਾਪਸ ਲੈਣ ਦਾ ਅਧਿਕਾਰ ਹੈ।",
  hi: "आपको विशिष्ट डेटा प्रोसेसिंग गतिविधियों के लिए सहमति वापस लेने का अधिकार है।",
  ml: "പ്രത്യേക ഡാറ്റ പ്രോസസ്സിംഗ് പ്രവർത്തനങ്ങൾക്ക് സമ്മതം പിൻവലിക്കാൻ നിങ്ങൾക്ക് അവകാശമുണ്ട്."
    },
    changesTitle: {
  en: "Changes to Policy",
  pa: "ਨੀਤੀ ਵਿੱਚ ਤਬਦੀਲੀਆਂ",
  hi: "नीति में बदलाव",
  ml: "നയത്തിൽ മാറ്റങ്ങൾ"
    },
    changes1: {
      en: "We may update this privacy policy periodically to reflect changes in our practices or legal requirements.",
      pa: "ਅਸੀਂ ਆਪਣੀਆਂ ਪ੍ਰਥਾਵਾਂ ਜਾਂ ਕਾਨੂੰਨੀ ਲੋੜਾਂ ਵਿੱਚ ਤਬਦੀਲੀਆਂ ਨੂੰ ਦਰਸਾਉਣ ਲਈ ਇਸ ਪਰਾਈਵੇਟ ਨੀਤੀ ਨੂੰ ਸਮੇਂ-ਸਮੇਂ 'ਤੇ ਅੱਪਡੇਟ ਕਰ ਸਕਦੇ ਹਾਂ।",
      hi: "हम अपनी प्रथाओं या कानूनी आवश्यकताओं में बदलाव को दर्शाने के लिए इस गोपनीयता नीति को समय-समय पर अपडेट कर सकते हैं।",
      ml: "ഞങ്ങളുടെ പ്രവർത്തനങ്ങളിലോ നിയമ ആവശ്യങ്ങളിലോ വരുന്ന മാറ്റങ്ങൾ പ്രതിഫലിപ്പിക്കാൻ ഈ സ്വകാര്യതാ നയം കാലാനുസൃതമായി അപ്‌ഡേറ്റ് ചെയ്യാം."
    },
    changes2: {
      en: "We will notify you of significant changes through the app or via email before they take effect.",
      pa: "ਅਸੀਂ ਮਹੱਤਵਪੂਰਨ ਤਬਦੀਲੀਆਂ ਬਾਰੇ ਐਪ ਜਾਂ ਈਮੇਲ ਰਾਹੀਂ ਤੁਹਾਨੂੰ ਅੱਗਾਹ ਕਰਾਂਗੇ।",
      hi: "हम महत्वपूर्ण बदलावों के बारे में आपको ऐप या ईमेल के माध्यम से सूचित करेंगे।",
      ml: "പ്രധാനപ്പെട്ട മാറ്റങ്ങൾ പ്രാബല്യത്തിൽ വരുന്നതിന് മുമ്പ് ആപ്പ് വഴിയോ ഇമെയിൽ വഴിയോ നിങ്ങളെ അറിയിക്കും."
    },
    changes3: {
      en: "Continued use of our services after policy updates constitutes acceptance of the revised terms.",
      pa: "ਨੀਤੀ ਅੱਪਡੇਟ ਹੋਣ ਤੋਂ ਬਾਅਦ ਸਾਡੀਆਂ ਸੇਵਾਵਾਂ ਦੀ ਵਰਤੋਂ ਜਾਰੀ ਰੱਖਣ ਦਾ ਮਤਲਬ ਹੈ ਕਿ ਤੁਸੀਂ ਨਵੇਂ ਨਿਯਮਾਂ ਨੂੰ ਮੰਨ ਲਿਆ ਹੈ।",
      hi: "नीति अपडेट के बाद हमारी सेवाओं का निरंतर उपयोग संशोधित शर्तों की स्वीकृति है।",
      ml: "നയം അപ്‌ഡേറ്റ് ചെയ്തതിന് ശേഷം ഞങ്ങളുടെ സേവനങ്ങൾ തുടർന്നും ഉപയോഗിക്കുന്നത് പുതുക്കിയ നിബന്ധനകൾ അംഗീകരിക്കുന്നതായിരിക്കും."
    },
    changes4: {
      en: "Previous versions of our privacy policy will remain accessible upon request.",
      pa: "ਸਾਡੀ ਪਰਾਈਵੇਟ ਨੀਤੀ ਦੇ ਪੁਰਾਣੇ ਵਰਜਨ ਬੇਨਤੀ 'ਤੇ ਉਪਲਬਧ ਰਹਿਣਗੇ।",
      hi: "हमारी गोपनीयता नीति के पिछले संस्करण अनुरोध पर उपलब्ध रहेंगे।",
      ml: "ഞങ്ങളുടെ സ്വകാര്യതാ നയത്തിന്റെ പഴയ പതിപ്പുകൾ അഭ്യർത്ഥന പ്രകാരം ലഭ്യമായിരിക്കും."
    }
  },
  // Bot/Chatbot
  bot: {
    // Added missing keys for bot commands to fix translation warnings
    "Fertilizer Recommendations Command": {
      en: "Get fertilizer recommendations",
      pa: "ਖਾਦ ਦੀ ਸਿਫਾਰਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ",
      hi: "उर्वरक सिफारिशें प्राप्त करें",
      ml: "വള ശുപാർശകൾ നേടുക"
    },
    "Check Weather Command": {
      en: "Check the weather",
      pa: "ਮੌਸਮ ਦੀ ਜਾਂਚ ਕਰੋ",
      hi: "मौसम जांचें",
      ml: "കാലാവസ്ഥ പരിശോധിക്കുക"
    },
    "Show Market Prices Command": {
      en: "Show market prices",
      pa: "ਮਾਰਕੀਟ ਭਾਅ ਵੇਖੋ",
      hi: "बाजार भाव दिखाएं",
      ml: "മാർക്കറ്റ് വിലകൾ കാണിക്കുക"
    },
    "Add New Field Command": {
      en: "Add a new field",
      pa: "ਨਵਾਂ ਖੇਤ ਸ਼ਾਮਲ ਕਰੋ",
      hi: "नया खेत जोड़ें",
      ml: "പുതിയ വയൽ ചേർക്കുക"
    },
    "Detect Pests Command": {
      en: "Detect pests",
      pa: "ਕੀੜਿਆਂ ਦੀ ਪਛਾਣ ਕਰੋ",
      hi: "कीटों का पता लगाएं",
      ml: "കീടങ്ങൾ കണ്ടെത്തുക"
    },
    "Fertilizer Guide Command": {
      en: "Open fertilizer guide",
      pa: "ਖਾਦ ਗਾਈਡ ਖੋਲ੍ਹੋ",
      hi: "उर्वरक गाइड खोलें",
      ml: "വള ഗൈഡ് തുറക്കുക"
    },
    "Show Advisory Command": {
      en: "Show advisory",
      pa: "ਸਲਾਹ ਵੇਖੋ",
      hi: "सलाह दिखाएं",
      ml: "അഡ്വൈസറി കാണിക്കുക"
    },
    "Show Analytics Command": {
      en: "Show analytics",
      pa: "ਐਨਾਲਿਟਿਕਸ ਵੇਖੋ",
      hi: "एनालिटिक्स दिखाएं",
      ml: "അനലിറ്റിക്സ് കാണിക്കുക"
    },
    "quickActions": {
      en: "Quick Actions",
      pa: "ਤੁਰੰਤ ਕਾਰਵਾਈਆਂ",
      hi: "त्वरित क्रियाएँ",
      ml: "ദ്രുത പ്രവർത്തനങ്ങൾ"
    },
    welcomeMessage: {
      en: "👋 Hello! I'm your AI farming assistant. How can I help you today?",
      pa: "👋 ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ AI ਖੇਤੀਬਾੜੀ ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
      hi: "👋 नमस्ते! मैं आपका AI कृषि सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?",
      ml: "👋 ഹലോ! ഞാൻ നിങ്ങളുടെ AI കൃഷി സഹായി ആണ്. ഇന്ന് ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കാം?"
    },
    typeMessage: {
      en: "Type your message...",
      pa: "ਆਪਣਾ ਸੰਦੇਸ਼ ਟਾਈਪ ਕਰੋ...",
      hi: "अपना संदेश टाइप करें...",
      ml: "നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യൂ..."
    },
    send: {
      en: "Send",
      pa: "ਭੇਜੋ",
      hi: "भेजें",
      ml: "അയയ്ക്കുക"
    },
    krishiBot: {
      en: "Krishi Bot",
      pa: "ਕ੍ਰਿਸ਼ੀ ਬੋਟ",
      hi: "कृषि बॉट",
      ml: "കൃഷി ബോട്ട്"
    },
    botAssistant: {
      en: "AI Assistant",
      pa: "AI ਸਹਾਇਕ",
      hi: "AI सहायक",
      ml: "AI അസിസ്റ്റന്റ്"
    },
    askQuestion: {
      en: "Ask a question...",
      pa: "ਇੱਕ ਸਵਾਲ ਪੁੱਛੋ...",
      hi: "एक प्रश्न पूछें...",
      ml: "ഒരു ചോദ്യം ചോദിക്കൂ..."
    },
    suggestions: {
      en: "Suggestions",
      pa: "ਸੁਝਾਅ",
      hi: "सुझाव",
      ml: "സൂചനകൾ"
    },
    placeholder: {
      en: "Type your query here...",
      pa: "ਆਪਣਾ ਸਵਾਲ ਇੱਥੇ ਲਿਖੋ...",
      hi: "अपना प्रश्न यहाँ लिखें...",
      ml: "നിങ്ങളുടെ ചോദ്യങ്ങൾ ഇവിടെ ടൈപ്പ് ചെയ്യൂ..."
    },
    inputPlaceholder: {
      en: "Ask about your crops, weather, or farming...",
      pa: "ਆਪਣੀ ਫਸਲ, ਮੌਸਮ, ਜਾਂ ਖੇਤੀ ਬਾਰੇ ਪੁੱਛੋ...",
      hi: "अपनी फसल, मौसम, या खेती के बारे में पूछें...",
      ml: "നിങ്ങളുടെ വിള, കാലാവസ്ഥ, അല്ലെങ്കിൽ കൃഷി സംബന്ധിച്ച് ചോദിക്കൂ..."
    },
    aiAssistant: {
      en: "AI Assistant",
      pa: "AI ਸਹਾਇਕ",
      hi: "AI सहायक",
      ml: "AI അസിസ്റ്റന്റ്"
    },
    onlineReady: {
      en: "• Online - Ready to help",
      pa: "• ਔਨਲਾਈਨ - ਮਦਦ ਕਰਨ ਲਈ ਤਿਆਰ",
      hi: "• ऑनलाइन - मदद के लिए तैयार",
      ml: "• ഓൺലൈൻ - സഹായിക്കാൻ തയ്യാറാണ്"
    }
  },

  // Navigation
  navigation: {
    home: {
      en: "Home",
      pa: "ਘਰ",
      hi: "होम",
      ml: "ഹോം"
    },
    fields: {
      en: "Fields",
      pa: "ਖੇਤ",
      hi: "खेत",
      ml: "വയലുകൾ"
    },
    weather: {
      en: "Weather",
      pa: "ਮੌਸਮ",
      hi: "मौसम",
      ml: "കാലാവസ്ഥ"
    },
    market: {
      en: "Market",
      pa: "ਮਾਰਕਿਟ",
      hi: "बाजार",
      ml: "മാർക്കറ്റ്"
    },
    profile: {
      en: "Profile",
      pa: "ਪ੍ਰੋਫਾਈਲ",
      hi: "प्रोफाइल",
      ml: "പ്രൊഫൈൽ"
    },
    community: {
      en: "Community",
      pa: "ਕਮਿਊਨਿਟੀ",
      hi: "समुदाय",
      ml: "കമ്മ്യൂണിറ്റി"
    },
    explore: {
      en: "Explore",
      pa: "ਐਕਸਪਲੋਰ",
      hi: "एक्सप्लोर",
      ml: "എക്സ്പ്ലോർ"
    },
    settings: {
      en: "Settings",
      pa: "ਸੈਟਿੰਗਜ਼",
      hi: "सेटिंग्स",
      ml: "ക്രമീകരണങ്ങൾ"
    }
  },

  // Profile Screen
  profile: {
    settings: {
      en: "Settings",
      pa: "ਸੈਟਿੰਗਾਂ",
      hi: "सेटिंग्स",
      ml: "ക്രമീകരണങ്ങൾ"
    },
    language: {
      en: "Language",
      pa: "ਭਾਸ਼ਾ",
      hi: "भाषा",
      ml: "ഭാഷ"
    },
    selectLanguage: {
      en: "Choose your language",
      pa: "ਭਾਸ਼ਾ ਚੁਣੋ",
      hi: "भाषा चुनें",
      ml: "നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക"
    },
    pushNotifications: {
      en: "Push Notifications",
      pa: "ਪੁਸ਼ ਨੋਟੀਫਿਕੇਸ਼ਨ",
      hi: "पुश नोटिफिकेशन",
      ml: "പുഷ് അറിയിപ്പുകൾ"
    },
    farmUpdates: {
      en: "Get updates about your farm",
      pa: "ਆਪਣੇ ਖੇਤ ਬਾਰੇ ਅਪਡੇਟ ਪ੍ਰਾਪਤ ਕਰੋ",
      hi: "अपने खेत के बारे में अपडेट प्राप्त करें",
      ml: "നിങ്ങളുടെ ഫാമിനെക്കുറിച്ചുള്ള അപ്‌ഡേറ്റുകൾ നേടുക"
    },
    weatherAlerts: {
      en: "Weather Alerts",
      pa: "ਮੌਸਮ ਚੇਤਾਵਨੀ",
      hi: "मौसम अलर्ट",
      ml: "വാതാവരണ മുന്നറിയിപ്പുകൾ"
    },
    severeWeatherWarnings: {
      en: "Severe weather warnings",
      pa: "ਗੰਭੀਰ ਮੌਸਮ ਚੇਤਾਵਨੀ",
      hi: "गंभीर मौसम चेतावनी",
      ml: "ഗുരുതരമായ കാലാവസ്ഥ മുന്നറിയിപ്പുകൾ"
    },
    priceAlerts: {
      en: "Price Alerts",
      pa: "ਕੀਮਤ ਚੇਤਾਵਨੀ",
      hi: "मूल्य अलर्ट",
      ml: "വില മുന്നറിയിപ്പുകൾ"
    },
    marketPriceChanges: {
      en: "Market price changes",
      pa: "ਮੰਡੀ ਕੀਮਤ ਤਬਦੀਲੀਆਂ",
      hi: "बाजार मूल्य परिवर्तन",
      ml: "മാർക്കറ്റ് വില മാറ്റങ്ങൾ"
    },
    farmSize: {
      en: "Farm Size",
      pa: "ਖੇਤ ਦਾ ਸਾਈਜ਼",
      hi: "खेत का आकार",
      ml: "ഫാമിന്റെ വലിപ്പം"
    },
    fieldsCount: {
      en: "Fields",
      pa: "ਖੇਤ",
      hi: "खेत",
      ml: "വയലുകൾ"
    },
    primaryCrops: {
      en: "Primary Crops",
      pa: "ਮੁੱਖ ਫਸਲਾਂ",
      hi: "मुख्य फसलें",
      ml: "പ്രധാന വിളകൾ"
    },
    addCrop: {
      en: "Add Crop",
      pa: "ਫਸਲ ਸ਼ਾਮਿਲ ਕਰੋ",
      hi: "फसल जोड़ें",
      ml: "വള ചേർക്കുക"
    },
    achievements: {
      en: "Achievements",
      pa: "ਪ੍ਰਾਪਤੀਆਂ",
      hi: "उपलब्धियां",
      ml: "സാധനങ്ങൾ"
    },
    memberSince: {
      en: "Member since",
      pa: "ਮੈਂਬਰ ਬਣੇ",
      hi: "सदस्य बने",
      ml: "അംഗം ആയത്"
    },
    helpSupport: {
      en: "Help & Support",
      pa: "ਮਦਦ ਅਤੇ ਸਹਾਇਤਾ",
      hi: "सहायता एवं सपोर्ट",
      ml: "സഹായവും പിന്തുണയും"
    },
    aboutApp: {
      en: "About App",
      pa: "ਐਪ ਬਾਰੇ",
      hi: "ऐप के बारे में",
      ml: "ആപ്പിനെക്കുറിച്ച്"
    },
    privacyPolicy: {
      en: "Privacy Policy",
      pa: "ਗੋਪਨੀਅਤਾ ਨੀਤੀ",
      hi: "गोपनीयता नीति",
      ml: "സ്വകാര്യതാ നയം"
    },
    logout: {
      en: "Logout",
      pa: "ਲੌਗ ਆਉਟ",
      hi: "लॉगआउट",
      ml: "ലോഗ്ഔട്ട്"
    },
    logoutConfirm: {
      en: "Are you sure you want to logout?",
      pa: "ਕੀ ਤੁਸੀਂ ਯਕੀਨਨ ਲੌਗ ਆਉਟ ਕਰਨਾ ਚਾਹੁੰਦੇ ਹੋ?",
      hi: "क्या आप वाकई लॉगआउट करना चाहते हैं?",
      ml: "നിങ്ങൾക്ക് ലോഗ്ഔട്ട് ചെയ്യാൻ ഉറപ്പാണോ?"
    },
    loadingProfile: {
      en: "Loading Profile...",
      pa: "ਪ੍ਰੋਫਾਈਲ ਲੋਡ ਹੋ ਰਿਹੀ ਹੈ...",
      hi: "प्रोफाइल लोड हो रहा है...",
      ml: "പ്രൊഫൈൽ ലോഡുചെയ്യുന്നു..."
    },
    pleaseLogin: {
      en: "Please log in to view your profile",
      pa: "ਆਪਣੀ ਪ੍ਰੋਫਾਈਲ ਵੇਖਣ ਲਈ ਲੌਗਇਨ ਕਰੋ",
      hi: "अपनी प्रोफाइल देखने के लिए लॉग इन करें",
      ml: "നിങ്ങളുടെ പ്രൊഫൈൽ കാണാൻ ദയവായി ലോഗിൻ ചെയ്യുക"
    },
    goToLogin: {
      en: "Go to Login",
      pa: "ਲੌਗਇਨ 'ਤੇ ਜਾਓ",
      hi: "लॉगिन पर जाएं",
      ml: "ലോഗിനിലേക്ക് പോകുക"
    },
    noCropsAdded: {
      en: "No crops added",
      pa: "ਕੋਈ ਫਸਲਾਂ ਨਹੀਂ ਜੋੜੀਆਂ",
      hi: "कोई फसल नहीं जोड़ी गई",
      ml: "വള ചേർത്തിട്ടില്ല"
    }
  }
};

// Additional translations
export const additionalTranslations = {
  selectYourPreferredLanguage: {
    en: "Select your preferred language",
    pa: "ਆਪਣੀ ਪਸੰਦੀਦਾ ਭਾਸ਼ਾ ਚੁਣੋ;",
    hi: "अपनी पसंदीदा भाषा चुनें",
    ml: "നിങ്ങളുടെ ഇഷ്ടഭാഷ തിരഞ്ഞെടുക്കുക"
  },
  welcome: {
    en: "Welcome",
    pa: "ਜੀ ਆਇਆਂ ਨੂੰ",
    hi: "स्वागत है",
    ml: "സ്വാഗതം"
  },
  dashboard: {
    en: "Dashboard",
    pa: "ਡੈਸ਼ਬੋਰਡ",
    hi: "डैशबोर्ड",
    ml: "ഡാഷ്ബോർഡ്"
  },
  notifications: {
    en: "Notifications",
    pa: "ਸੂਚਨਾਵਾਂ",
    hi: "सूचनाएं",
    ml: "അറിയിപ്പുകൾ"
  },
  profile: {
    en: "Profile",
    pa: "ਪ੍ਰੋਫਾਈਲ",
    hi: "प्रोफाइल",
    ml: "പ്രൊഫൈൽ"
  },
  settings: {
    en: "Settings",
    pa: "ਸੈਟਿੰਗਜ਼",
    hi: "सेटिंग्स",
    ml: "ക്രമീകരണങ്ങൾ"
  },
  help: {
    en: "Help",
    pa: "ਮਦਦ",
    hi: "सहायता",
    ml: "സഹായം"
  },
  about: {
    en: "About",
    pa: "ਬਾਰੇ",
    hi: "के बारे में",
    ml: "കുറിച്ച്"
  },
  contact: {
    en: "Contact",
    pa: "ਸੰਪਰਕ",
    hi: "संपर्क",
    ml: "ബന്ധപ്പെടുക"
  },
  share: {
    en: "Share",
    pa: "ਸਾਂਝਾ ਕਰੋ",
    hi: "साझा करें",
    ml: "പങ്കിടുക"
  },
  download: {
    en: "Download",
    pa: "ਡਾਉਨਲੋਡ ਕਰੋ",
    hi: "डाउनलोड करें",
    ml: "ഡൗൺലോഡ് ചെയ്യുക"
  },
  upload: {
    en: "Upload",
    pa: "ਅੱਪਲੋਡ ਕਰੋ",
    hi: "अपलोड करें",
    ml: "അപ്‌ലോഡ് ചെയ്യുക"
  },
  edit: {
    en: "Edit",
    pa: "ਸੰਪਾਦਨ",
    hi: "संपादित करें",
    ml: "തിരുത്തുക"
  },
  delete: {
    en: "Delete",
    pa: "ਮਿਟਾਓ",
    hi: "हटाएं",
    ml: "ഇല്ലാതാക്കുക"
  },
  update: {
    en: "Update",
    pa: "ਅੱਪਡੇਟ ਕਰੋ",
    hi: "अपडेट करें",
    ml: "അപ്‌ഡേറ്റ് ചെയ്യുക"
  },
  refresh: {
    en: "Refresh",
    pa: "ਤਾਜ਼ਾ ਕਰੋ",
    hi: "रिफ्रेश करें",
    ml: "റിഫ്രഷ് ചെയ്യുക"
  },
  retry: {
    en: "Retry",
    pa: "ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ",
    hi: "पुनः प्रयास करें",
    ml: "വീണ്ടും ശ്രമിക്കുക"
  },
  close: {
    en: "Close",
    pa: "ਬੰਦ ਕਰੋ",
    hi: "बंद करें",
    ml: "അടയ്ക്കുക"
  },
  comingSoon: {
    en: "Coming Soon",
    pa: "ਜਲਦੀ ਆ ਰਿਹਾ ਹੈ",
    hi: "जल्दी आ रहा है",
    ml: "വേഗത്തിൽ വരുന്നു"
  },
  open: {
    en: "Open",
    pa: "ਖੋਲ੍ਹੋ",
    hi: "खोलें",
    ml: "തുറക്കുക"
  },
  view: {
    en: "View",
    pa: "ਵੇਖੋ",
    hi: "देखें",
    ml: "കാണുക"
  },
  details: {
    en: "Details",
    pa: "ਵੇਰਵਿਆਂ",
    hi: "विवरण",
    ml: "വിശദാംശങ്ങൾ"
  },
  more: {
    en: "More",
    pa: "ਹੋਰ",
    hi: "और",
    ml: "കൂടുതൽ"
  },
  less: {
    en: "Less",
    pa: "ਘੱਟ",
    hi: "कम",
    ml: "കുറവ്"
  },
  actionCannotBeUndone: {
    en: "This action cannot be undone.",
    pa: "ਇਹ ਕਾਰਵਾਈ ਰੱਦ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕਦੀ।",
    hi: "यह कार्य वापस नहीं किया जा सकता।",
    ml: "ഈ പ്രവർത്തി തിരികെ കൊണ്ടുവരാൻ കഴിയില്ല."
  },
  ok: {
    en: "OK",
    pa: "ਠੀਕ ਹੈ",
    hi: "ठीक है",
    ml: "ശരി"
  },
  operationFailed: {
    en: "Operation failed. Please try again.",
    pa: "ਕਾਰਵਾਈ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    hi: "कार्य असफल। कृपया पुनः प्रयास करें।",
    ml: "പ്രവർത്തനം പരാജയപ്പെട്ടു. ദയവായി വീണ്ടും ശ്രമിക്കുക."
  },
  daysAgo: {
    en: "days ago",
    pa: "ਦਿਨ ਪਹਿਲਾਂ",
    hi: "दिन पहले",
    ml: "ദിവസങ്ങൾ മുമ്പ്"
  },
  weeksAgo: {
    en: "weeks ago",
    pa: "ਹਫ਼ਤੇ ਪਹਿਲਾਂ",
    hi: "सप्ताह पहले",
    ml: "ആഴ്ചകൾ മുമ്പ്"
  },
  chooseAction: {
    en: "Choose an action:",
    pa: "ਇੱਕ ਕਾਰਵਾਈ ਚੁਣੋ:",
    hi: "एक कार्य चुनें:",
    ml: "ഒരു പ്രവർത്തി തിരഞ്ഞെടുക്കുക:"
  },
  all: {
    en: "All",
    pa: "ਸਾਰੇ",
    hi: "सभी",
    ml: "എല്ലാം"
  },
  none: {
    en: "None",
    pa: "ਕੋਈ ਨਹੀਂ",
    hi: "कोई नहीं",
    ml: "ഒന്നുമില്ല"
  },
  today: {
    en: "Today",
    pa: "ਅੱਜ",
    hi: "आज",
    ml: "ഇന്ന്"
  },
  yesterday: {
    en: "Yesterday",
    pa: "ਕੱਲ੍ਹ",
    hi: "कल",
    ml: "ഇന്നലെ"
  },
  tomorrow: {
    en: "Tomorrow",
    pa: "ਕੱਲ",
    hi: "कल",
    ml: "നാളെ"
  },
  now: {
    en: "Now",
    pa: "ਹੁਣ",
    hi: "अभी",
    ml: "ഇപ്പോൾ"
  },
  farmer: {
    en: "Farmer",
    pa: "ਕਿਸਾਨ",
    hi: "किसान",
    ml: "കർഷകൻ"
  }
};

// Type to hold the language code
export type LanguageCode = 'en' | 'pa' | 'hi' | 'ml';

// Helper function to get translated text, with improved warning logic
const warnedTranslations = new Set<string>();
export const getTranslatedText = (
  section: keyof typeof translations,
  key: string,
  language: LanguageCode = 'en'
): string => {
  try {
    const sectionData = translations[section];
    if (!sectionData) {
      if (__DEV__) {
        const warnKey = `section:${section}`;
        if (!warnedTranslations.has(warnKey)) {
          console.warn(`Translation section "${section}" not found`);
          warnedTranslations.add(warnKey);
        }
      }
      return key;
    }

    const entry = sectionData[key as keyof typeof sectionData] as any;
    if (!entry) {
      if (__DEV__) {
        const warnKey = `key:${section}:${key}`;
        if (!warnedTranslations.has(warnKey)) {
          console.warn(`Translation key "${key}" not found in section "${section}"`);
          warnedTranslations.add(warnKey);
        }
      }
      return key;
    }

    // Check if entry is an object with language keys
    if (typeof entry !== 'object' || entry === null) {
      if (__DEV__) {
        console.warn(`Translation entry for "${key}" in section "${section}" is not an object`);
      }
      return key;
    }

    const translated = entry[language];
    if (!translated) {
      if (__DEV__) {
        const warnKey = `lang:${section}:${key}:${language}`;
        if (!warnedTranslations.has(warnKey)) {
          console.warn(`Translation for language "${language}" not found for key "${key}" in section "${section}"`);
          warnedTranslations.add(warnKey);
        }
      }
      // Fallback to English
      return entry['en'] || key;
    }

    return translated;
  } catch (error) {
    if (__DEV__) {
      console.error('Translation error:', error);
    }
    return key;
  }
};

// Shorthand function for easier usage
export const t = (section: keyof typeof translations, key: string, language: LanguageCode = 'en'): string => {
  return getTranslatedText(section, key, language);
};

// End of translations module

