// Wild Animal Care — Router, Controllers, Modals, Global Search & Telemetry Loop

const uiFilters = {
  userRole: 'All',
  userStatus: 'All',
  userQuery: '',
  animalCat: 'All',
  animalHealth: 'All',
  animalView: 'cards',
  animalQuery: '',
  rescueStatus: 'All',
  huntingStatus: 'All',
  volunteerStatus: 'All',
  donationCampaign: 'All',
  medicalAnimal: 'All',
  locationType: 'All',
  notifFilter: 'All',
  reportRange: '30d',
  feedbackFilter: 'All',
  aiPreset: 'tiger',
  aiUploadedUrl: null,
  aiUploadedName: '',
  aiScanning: false,
  aiResult: null,
  liveMap: {
    zoom: 1,
    panX: 0,
    panY: 0,
    layers: { rescues: true, teams: true, emergencies: true, hunting: true },
    selectedPin: null
  },
  locMap: {
    filterType: 'All',
    selectedLocId: 'LOC-01',
    addingPinMode: false
  },
  aiChatHistory: [
    { role: 'bot', text: 'Wildlife AI Ready. Ask about critical ICU animals, open rescues, poaching threats, or rescue team availability.' }
  ]
};

function getBadgeCount(key) {
  if (!key) return 0;
  if (key === 'openRescues') return appState.rescueRequests.filter(r => !['Rescued', 'Closed'].includes(r.status)).length;
  if (key === 'criticalEmergencies') return appState.emergencyReports.filter(e => e.status !== 'Resolved').length;
  if (key === 'activeHunting') return appState.huntingReports.filter(h => h.status !== 'Cleared').length;
  if (key === 'unreadNotifs') return appState.notifications.filter(n => !n.read).length;
  return 0;
}

function navigateTo(routeId) {
  appState.activeRoute = routeId;
  saveState();
  closeMobileSidebar();
  renderApp();
}

function setFilter(key, val) {
  uiFilters[key] = val;
  renderContent();
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', appState.theme);
  const icon = document.getElementById('themeIcon');
  if (icon) icon.textContent = appState.theme === 'dark' ? '☀️' : '🌙';
}

const I18N = {
  Hindi: {
    'Wild Animal Care': 'वन्यजीव देखभाल',
    'Rescue & AI Command': 'रेस्क्यू और एआई कमांड',
    'Telemetry Online': 'टेलीमेट्री ऑनलाइन',
    'Core Dashboard Options': 'मुख्य डैशबोर्ड विकल्प',
    'Advanced AI Features': 'उन्नत एआई सुविधाएं',
    'Dashboard Overview': 'डैशबोर्ड अवलोकन',
    'User Management': 'उपयोगकर्ता प्रबंधन',
    'Animal Management': 'पशु प्रबंधन',
    'Rescue Requests': 'रेस्क्यू अनुरोध',
    'Emergency Report': 'आपातकालीन रिपोर्ट',
    'Hunting Reports': 'शिकार रिपोर्ट',
    'Volunteer Management': 'स्वयंसेवक प्रबंधन',
    'Rescue Team Management': 'रेस्क्यू टीम प्रबंधन',
    'Donation Management': 'दान प्रबंधन',
    'Medical Records': 'चिकित्सा रिकॉर्ड',
    'Location Management': 'स्थान प्रबंधन',
    'Notifications': 'सूचनाएं',
    'Reports & Analytics': 'रिपोर्ट और विश्लेषण',
    'Feedback': 'प्रतिक्रिया',
    'Settings': 'सेटिंग्स',
    'AI Animal Identification': 'एआई पशु पहचान',
    'Live Rescue Map': 'लाइव रेस्क्यू मैप',
    'Rescue Locations Map': 'रेस्क्यू स्थान मैप',
    'Emergency Notification': 'आपातकालीन सूचना',
    'AI Analytics': 'एआई एनालिटिक्स',
    'Operations': 'संचालन',
    'Care & Rehab': 'देखभाल और पुनर्वास',
    'Field Rescue': 'फील्ड रेस्क्यू',
    'Anti-Poaching': 'शिकार-रोधी',
    'People & Teams': 'लोग और टीमें',
    'Finance': 'वित्त',
    'Zones': 'क्षेत्र',
    'System': 'सिस्टम',
    'Insights': 'अंतर्दृष्टि',
    'Community': 'समुदाय',
    'Advanced AI': 'उन्नत एआई',
    'SOS Report': 'एसओएस रिपोर्ट',
    '+ Rescue Request': '+ रेस्क्यू अनुरोध',
    'Sign In': 'साइन इन',
    'Sign Out': 'साइन आउट',
    'Search species, rescues, reports, volunteers, locations...': 'प्रजाति, रेस्क्यू, रिपोर्ट, स्वयंसेवक, स्थान खोजें...',
    'Active Rescue Requests': 'सक्रिय रेस्क्यू अनुरोध',
    'Animals Under Care': 'देखभाल में पशु',
    'Active Emergencies': 'सक्रिय आपात स्थितियां',
    'Donation Pool': 'दान कोष',
    'Live Rescue Queue': 'लाइव रेस्क्यू कतार',
    'Recent AI & Field Alerts': 'हालिया एआई और फील्ड अलर्ट',
    'WILD ANIMAL CARE': 'वन्यजीव देखभाल'
  },
  Telugu: {
    'Wild Animal Care': 'వన్యప్రాణి సంరక్షణ',
    'Rescue & AI Command': 'రెస్క్యూ & AI కమాండ్',
    'Telemetry Online': 'టెలిమెట్రీ ఆన్‌లైన్',
    'Core Dashboard Options': 'ప్రధాన డాష్‌బోర్డ్ ఎంపికలు',
    'Advanced AI Features': 'అధునాతన AI ఫీచర్లు',
    'Dashboard Overview': 'డాష్‌బోర్డ్ అవలోకనం',
    'User Management': 'వినియోగదారుల నిర్వహణ',
    'Animal Management': 'జంతువుల నిర్వహణ',
    'Rescue Requests': 'రెస్క్యూ అభ్యర్థనలు',
    'Emergency Report': 'అత్యవసర నివేదిక',
    'Hunting Reports': 'వేట నివేదికలు',
    'Volunteer Management': 'వాలంటీర్ నిర్వహణ',
    'Rescue Team Management': 'రెస్క్యూ టీమ్ నిర్వహణ',
    'Donation Management': 'విరాళాల నిర్వహణ',
    'Medical Records': 'వైద్య రికార్డులు',
    'Location Management': 'ప్రాంతాల నిర్వహణ',
    'Notifications': 'నోటిఫికేషన్లు',
    'Reports & Analytics': 'నివేదికలు & విశ్లేషణ',
    'Feedback': 'అభిప్రాయం',
    'Settings': 'సెట్టింగ్‌లు',
    'AI Animal Identification': 'AI జంతు గుర్తింపు',
    'Live Rescue Map': 'లైవ్ రెస్క్యూ మ్యాప్',
    'Rescue Locations Map': 'రెస్క్యూ స్థానాల మ్యాప్',
    'Emergency Notification': 'అత్యవసర నోటిఫికేషన్',
    'AI Analytics': 'AI విశ్లేషణ',
    'Operations': 'కార్యకలాపాలు',
    'Care & Rehab': 'సంరక్షణ & పునరావాసం',
    'Field Rescue': 'ఫీల్డ్ రెస్క్యూ',
    'Anti-Poaching': 'వేట నిరోధక',
    'People & Teams': 'వ్యక్తులు & బృందాలు',
    'Finance': 'ఆర్థికం',
    'Zones': 'మండలాలు',
    'System': 'సిస్టమ్',
    'Insights': 'విశ్లేషణలు',
    'Community': 'కమ్యూనిటీ',
    'Advanced AI': 'అధునాతన AI',
    'SOS Report': 'SOS నివేదిక',
    '+ Rescue Request': '+ రెస్క్యూ అభ్యర్థన',
    'Sign In': 'సైన్ ఇన్',
    'Sign Out': 'సైన్ అవుట్',
    'Search species, rescues, reports, volunteers, locations...': 'జాతులు, రెస్క్యూలు, నివేదికలు, వాలంటీర్లు, ప్రాంతాలను వెతకండి...',
    'Active Rescue Requests': 'క్రియాశీల రెస్క్యూ అభ్యర్థనలు',
    'Animals Under Care': 'సంరక్షణలో ఉన్న జంతువులు',
    'Active Emergencies': 'క్రియాశీల అత్యవసర పరిస్థితులు',
    'Donation Pool': 'విరాళాల నిధి',
    'Live Rescue Queue': 'లైవ్ రెస్క్యూ క్యూ',
    'Recent AI & Field Alerts': 'తాజా AI & ఫీల్డ్ అలర్ట్‌లు',
    'WILD ANIMAL CARE': 'వన్యప్రాణి సంరక్షణ'
  },
  Tamil: {
    'Wild Animal Care': 'வனவிலங்கு பராமரிப்பு',
    'Rescue & AI Command': 'மீட்பு & AI கட்டளை',
    'Telemetry Online': 'டெலிமெட்ரி ஆன்லைன்',
    'Core Dashboard Options': 'முதன்மை டாஷ்போர்டு விருப்பங்கள்',
    'Advanced AI Features': 'மேம்பட்ட AI அம்சங்கள்',
    'Dashboard Overview': 'டாஷ்போர்டு கண்ணோட்டம்',
    'User Management': 'பயனர் மேலாண்மை',
    'Animal Management': 'விலங்கு மேலாண்மை',
    'Rescue Requests': 'மீட்பு கோரிக்கைகள்',
    'Emergency Report': 'அவசர அறிக்கை',
    'Hunting Reports': 'வேட்டை அறிக்கைகள்',
    'Volunteer Management': 'தன்னார்வலர் மேலாண்மை',
    'Rescue Team Management': 'மீட்புக் குழு மேலாண்மை',
    'Donation Management': 'நன்கொடை மேலாண்மை',
    'Medical Records': 'மருத்துவ பதிவுகள்',
    'Location Management': 'இட மேலாண்மை',
    'Notifications': 'அறிவிப்புகள்',
    'Reports & Analytics': 'அறிக்கைகள் & பகுப்பாய்வு',
    'Feedback': 'கருத்து',
    'Settings': 'அமைப்புகள்',
    'AI Animal Identification': 'AI விலங்கு அடையாளம்',
    'Live Rescue Map': 'நேரடி மீட்பு வரைபடம்',
    'Rescue Locations Map': 'மீட்பு இடங்களின் வரைபடம்',
    'Emergency Notification': 'அவசர அறிவிப்பு',
    'AI Analytics': 'AI பகுப்பாய்வு',
    'Operations': 'செயல்பாடுகள்',
    'Care & Rehab': 'பராமரிப்பு & மறுவாழ்வு',
    'Field Rescue': 'கள மீட்பு',
    'Anti-Poaching': 'வேட்டைத் தடுப்பு',
    'People & Teams': 'மக்கள் & குழுக்கள்',
    'Finance': 'நிதி',
    'Zones': 'மண்டலங்கள்',
    'System': 'அமைப்பு',
    'Insights': 'தகவல்கள்',
    'Community': 'சமூகம்',
    'Advanced AI': 'மேம்பட்ட AI',
    'SOS Report': 'SOS அறிக்கை',
    '+ Rescue Request': '+ மீட்பு கோரிக்கை',
    'Sign In': 'உள்நுழைக',
    'Sign Out': 'வெளியேறு',
    'Search species, rescues, reports, volunteers, locations...': 'இனங்கள், மீட்புகள், அறிக்கைகள், தன்னார்வலர்கள், இடங்களைத் தேடுங்கள்...',
    'Active Rescue Requests': 'செயலில் உள்ள மீட்பு கோரிக்கைகள்',
    'Animals Under Care': 'பராமரிப்பில் உள்ள விலங்குகள்',
    'Active Emergencies': 'செயலில் உள்ள அவசரநிலைகள்',
    'Donation Pool': 'நன்கொடை நிதி',
    'Live Rescue Queue': 'நேரடி மீட்பு வரிசை',
    'Recent AI & Field Alerts': 'சமீபத்திய AI & கள எச்சரிக்கைகள்',
    'WILD ANIMAL CARE': 'வனவிலங்கு பராமரிப்பு'
  },
  Odia: {
    'Wild Animal Care': 'ବନ୍ୟପ୍ରାଣୀ ସୁରକ୍ଷା',
    'Rescue & AI Command': 'ଉଦ୍ଧାର ଏବଂ AI କମାଣ୍ଡ',
    'Telemetry Online': 'ଟେଲିମେଟ୍ରି ଅନଲାଇନ୍',
    'Core Dashboard Options': 'ମୁଖ୍ୟ ଡ୍ୟାସବୋର୍ଡ ବିକଳ୍ପ',
    'Advanced AI Features': 'ଉନ୍ନତ AI ବୈଶିଷ୍ଟ୍ୟ',
    'Dashboard Overview': 'ଡ୍ୟାସବୋର୍ଡ ସାରାଂଶ',
    'User Management': 'ବ୍ୟବହାରକାରୀ ପରିଚାଳନା',
    'Animal Management': 'ପ୍ରାଣୀ ପରିଚାଳନା',
    'Rescue Requests': 'ଉଦ୍ଧାର ଅନୁରୋଧ',
    'Emergency Report': 'ଜରୁରୀକାଳୀନ ରିପୋର୍ଟ',
    'Hunting Reports': 'ଶିକାର ରିପୋର୍ଟ',
    'Volunteer Management': 'ସ୍ୱେଚ୍ଛାସେବୀ ପରିଚାଳନା',
    'Rescue Team Management': 'ଉଦ୍ଧାର ଦଳ ପରିଚାଳନା',
    'Donation Management': 'ଦାନ ପରିଚାଳନା',
    'Medical Records': 'ଚିକିତ୍ସା ରେକର୍ଡ',
    'Location Management': 'ସ୍ଥାନ ପରିଚାଳନା',
    'Notifications': 'ସୂଚନା',
    'Reports & Analytics': 'ରିପୋର୍ଟ ଏବଂ ବିଶ୍ଳେଷଣ',
    'Feedback': 'ମତାମତ',
    'Settings': 'ସେଟିଂସ୍',
    'AI Animal Identification': 'AI ପ୍ରାଣୀ ଚିହ୍ନଟ',
    'Live Rescue Map': 'ଲାଇଭ୍ ଉଦ୍ଧାର ମାନଚିତ୍ର',
    'Rescue Locations Map': 'ଉଦ୍ଧାର ସ୍ଥାନ ମାନଚିତ୍ର',
    'Emergency Notification': 'ଜରୁରୀକାଳୀନ ସୂଚନା',
    'AI Analytics': 'AI ବିଶ୍ଳେଷଣ',
    'Operations': 'କାର୍ଯ୍ୟକଳାପ',
    'Care & Rehab': 'ଯତ୍ନ ଏବଂ ପୁନର୍ବାସ',
    'Field Rescue': 'କ୍ଷେତ୍ର ଉଦ୍ଧାର',
    'Anti-Poaching': 'ଶିକାର ନିରୋଧୀ',
    'People & Teams': 'ଲୋକ ଏବଂ ଦଳ',
    'Finance': 'ଅର୍ଥ',
    'Zones': 'ଅଞ୍ଚଳ',
    'System': 'ସିଷ୍ଟମ୍',
    'Insights': 'ତଥ୍ୟ',
    'Community': 'ସମ୍ପ୍ରଦାୟ',
    'Advanced AI': 'ଉନ୍ନତ AI',
    'SOS Report': 'SOS ରିପୋର୍ଟ',
    '+ Rescue Request': '+ ଉଦ୍ଧାର ଅନୁରୋଧ',
    'Sign In': 'ସାଇନ୍ ଇନ୍',
    'Sign Out': 'ସାଇନ୍ ଆଉଟ୍',
    'Search species, rescues, reports, volunteers, locations...': 'ପ୍ରଜାତି, ଉଦ୍ଧାର, ରିପୋର୍ଟ, ସ୍ୱେଚ୍ଛାସେବୀ, ସ୍ଥାନ ଖୋଜନ୍ତୁ...',
    'Active Rescue Requests': 'ସକ୍ରିୟ ଉଦ୍ଧାର ଅନୁରୋଧ',
    'Animals Under Care': 'ଯତ୍ନରେ ଥିବା ପ୍ରାଣୀ',
    'Active Emergencies': 'ସକ୍ରିୟ ଜରୁରୀକାଳୀନ ସ୍ଥିତି',
    'Donation Pool': 'ଦାନ ପାଣ୍ଠି',
    'Live Rescue Queue': 'ଲାଇଭ୍ ଉଦ୍ଧାର ଧାଡ଼ି',
    'Recent AI & Field Alerts': 'ସାମ୍ପ୍ରତିକ AI ଏବଂ କ୍ଷେତ୍ର ସତର୍କତା',
    'WILD ANIMAL CARE': 'ବନ୍ୟପ୍ରାଣୀ ସୁରକ୍ଷା'
  },
  Kannada: {
    'Wild Animal Care': 'ವನ್ಯಜೀವಿ ಆರೈಕೆ',
    'Rescue & AI Command': 'ರಕ್ಷಣಾ ಮತ್ತು AI ಕಮಾಂಡ್',
    'Telemetry Online': 'ಟೆಲಿಮೆಟ್ರಿ ಆನ್‌ಲೈನ್',
    'Core Dashboard Options': 'ಮುಖ್ಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಆಯ್ಕೆಗಳು',
    'Advanced AI Features': 'ಸುಧಾರಿತ AI ವೈಶಿಷ್ಟ್ಯಗಳು',
    'Dashboard Overview': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಅವಲೋಕನ',
    'User Management': 'ಬಳಕೆದಾರರ ನಿರ್ವಹಣೆ',
    'Animal Management': 'ಪ್ರಾಣಿಗಳ ನಿರ್ವಹಣೆ',
    'Rescue Requests': 'ರಕ್ಷಣಾ ವಿನಂತಿಗಳು',
    'Emergency Report': 'ತುರ್ತು ವರದಿ',
    'Hunting Reports': 'ಬೇಟೆ ವರದಿಗಳು',
    'Volunteer Management': 'ಸ್ವಯಂಸೇವಕರ ನಿರ್ವಹಣೆ',
    'Rescue Team Management': 'ರಕ್ಷಣಾ ತಂಡದ ನಿರ್ವಹಣೆ',
    'Donation Management': 'ದೇಣಿಗೆ ನಿರ್ವಹಣೆ',
    'Medical Records': 'ವೈದ್ಯಕೀಯ ದಾಖಲೆಗಳು',
    'Location Management': 'ಸ್ಥಳ ನಿರ್ವಹಣೆ',
    'Notifications': 'ಅಧಿಸೂಚನೆಗಳು',
    'Reports & Analytics': 'ವರದಿಗಳು ಮತ್ತು ವಿಶ್ಲೇಷಣೆ',
    'Feedback': 'ಪ್ರತಿಕ್ರಿಯೆ',
    'Settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'AI Animal Identification': 'AI ಪ್ರಾಣಿ ಗುರುತಿಸುವಿಕೆ',
    'Live Rescue Map': 'ಲೈವ್ ರಕ್ಷಣಾ ನಕ್ಷೆ',
    'Rescue Locations Map': 'ರಕ್ಷಣಾ ಸ್ಥಳಗಳ ನಕ್ಷೆ',
    'Emergency Notification': 'ತುರ್ತು ಅಧಿಸೂಚನೆ',
    'AI Analytics': 'AI ವಿಶ್ಲೇಷಣೆ',
    'Operations': 'ಕಾರ್ಯಾಚರಣೆಗಳು',
    'Care & Rehab': 'ಆರೈಕೆ ಮತ್ತು ಪುನರ್ವಸತಿ',
    'Field Rescue': 'ಕ್ಷೇತ್ರ ರಕ್ಷಣೆ',
    'Anti-Poaching': 'ಬೇಟೆ ತಡೆ',
    'People & Teams': 'ಜನರು ಮತ್ತು ತಂಡಗಳು',
    'Finance': 'ಹಣಕಾಸು',
    'Zones': 'ವಲಯಗಳು',
    'System': 'ಸಿಸ್ಟಮ್',
    'Insights': 'ಒಳನೋಟಗಳು',
    'Community': 'ಸಮುದಾಯ',
    'Advanced AI': 'ಸುಧಾರಿತ AI',
    'SOS Report': 'SOS ವರದಿ',
    '+ Rescue Request': '+ ರಕ್ಷಣಾ ವಿನಂತಿ',
    'Sign In': 'ಸೈನ್ ಇನ್',
    'Sign Out': 'ಸೈನ್ ಔಟ್',
    'Search species, rescues, reports, volunteers, locations...': 'ಪ್ರಭೇದಗಳು, ರಕ್ಷಣೆಗಳು, ವರದಿಗಳು, ಸ್ವಯಂಸೇವಕರು, ಸ್ಥಳಗಳನ್ನು ಹುಡುಕಿ...',
    'Active Rescue Requests': 'ಸಕ್ರಿಯ ರಕ್ಷಣಾ ವಿನಂತಿಗಳು',
    'Animals Under Care': 'ಆರೈಕೆಯಲ್ಲಿರುವ ಪ್ರಾಣಿಗಳು',
    'Active Emergencies': 'ಸಕ್ರಿಯ ತುರ್ತು ಪರಿಸ್ಥಿತಿಗಳು',
    'Donation Pool': 'ದೇಣಿಗೆ ನಿಧಿ',
    'Live Rescue Queue': 'ಲೈವ್ ರಕ್ಷಣಾ ಸರತಿ',
    'Recent AI & Field Alerts': 'ಇತ್ತೀಚಿನ AI ಮತ್ತು ಕ್ಷೇತ್ರ ಎಚ್ಚರಿಕೆಗಳು',
    'WILD ANIMAL CARE': 'ವನ್ಯಜೀವಿ ಆರೈಕೆ'
  }
};

function t(text) {
  const language = appState?.settings?.primaryLanguage || 'English';
  if (language === 'English') return text;
  return (I18N[language] && I18N[language][text]) || text;
}

function applyLanguage() {
  const languageCodes = {
    English: 'en',
    Hindi: 'hi',
    Telugu: 'te',
    Tamil: 'ta',
    Odia: 'or',
    Kannada: 'kn'
  };
  const language = appState.settings.primaryLanguage || 'English';
  document.documentElement.setAttribute('lang', languageCodes[language] || 'en');

  const languageLabels = {
    English: 'EN',
    Hindi: 'हि',
    Telugu: 'తె',
    Tamil: 'த',
    Odia: 'ଓ',
    Kannada: 'ಕ'
  };
  const label = document.getElementById('languageButtonLabel');
  if (label) label.textContent = languageLabels[language] || 'EN';

  // Translate static navbar & sidebar chrome
  const brandTitle = document.querySelector('.brand-title');
  if (brandTitle) brandTitle.textContent = t('Wild Animal Care');
  const brandSub = document.querySelector('.brand-sub');
  if (brandSub) brandSub.textContent = t('Rescue & AI Command');
  const statusStrong = document.querySelector('.status-meta strong');
  if (statusStrong) statusStrong.textContent = t('Telemetry Online');
  const breadcrumbBrand = document.querySelector('.breadcrumb span:first-child');
  if (breadcrumbBrand) breadcrumbBrand.textContent = t('Wild Animal Care');

  const searchInput = document.getElementById('globalSearchInput');
  if (searchInput) searchInput.placeholder = t('Search species, rescues, reports, volunteers, locations...');

  const rescueBtn = document.getElementById('quickRescueBtn');
  if (rescueBtn) rescueBtn.textContent = t('+ Rescue Request');

  updateAuthUI();

  // Highlight active language in menu
  document.querySelectorAll('#languageMenu button').forEach(btn => {
    const isSelected = btn.textContent.trim().endsWith(language);
    btn.style.background = isSelected ? 'var(--brand-soft)' : '';
    btn.style.fontWeight = isSelected ? '700' : '';
  });
}

function toggleLanguageMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('languageMenu');
  const button = document.getElementById('languageButton');
  if (!menu || !button) return;
  const isOpen = !menu.classList.contains('hidden');
  menu.classList.toggle('hidden', isOpen);
  button.setAttribute('aria-expanded', String(!isOpen));
}

function setHeaderLanguage(language) {
  appState.settings.primaryLanguage = language;
  saveState();
  renderApp();
  applyLanguage();
  const menu = document.getElementById('languageMenu');
  const button = document.getElementById('languageButton');
  if (menu) menu.classList.add('hidden');
  if (button) button.setAttribute('aria-expanded', 'false');
  showToast(`Language changed to ${language}.`);
}

function updateAuthUI() {
  const btn = document.getElementById('signInBtn');
  const chip = document.getElementById('headerUserChip');
  const user = appState.currentUser;
  if (btn) {
    btn.textContent = user ? `🚪 ${t('Sign Out')}` : `🔐 ${t('Sign In')}`;
    btn.title = user ? `Signed in as ${user.name}` : 'Sign in to Wild Animal Care';
  }
  if (chip) {
    const nameEl = chip.querySelector('.user-chip-info strong');
    const roleEl = chip.querySelector('.user-chip-info span');
    const avatarEl = chip.querySelector('.avatar');
    if (user) {
      if (nameEl) nameEl.textContent = user.name;
      if (roleEl) roleEl.textContent = user.role;
      if (avatarEl) avatarEl.textContent = getInitials(user.name);
      chip.title = `Signed in as ${user.name} (${user.role})`;
    } else {
      if (nameEl) nameEl.textContent = 'Dr. Maya Lin';
      if (roleEl) roleEl.textContent = 'Chief Director';
      if (avatarEl) avatarEl.textContent = 'DR';
      chip.title = 'Guest / Demo Mode';
    }
  }
}

function handleAuthButtonClick() {
  if (appState.currentUser) {
    appState.currentUser = null;
    saveState();
    updateAuthUI();
    showToast('Signed out successfully.');
  } else {
    openSignInModal();
  }
}

function openSignInModal() {
  openModal('Sign In — Wild Animal Care', `
    <form class="form-grid" onsubmit="submitSignIn(event)">
      <div class="form-field full">
        <label>Full Name / Officer Name *</label>
        <input class="input" name="name" required placeholder="e.g. Dr. Maya Lin" value="Dr. Maya Lin" />
      </div>
      <div class="form-field full">
        <label>Email Address *</label>
        <input class="input" type="email" name="email" required placeholder="director@wildanimalcare.org" />
      </div>
      <div class="form-field">
        <label>Password *</label>
        <input class="input" type="password" name="password" required minlength="4" placeholder="••••••••" />
      </div>
      <div class="form-field">
        <label>Role</label>
        <select class="input" name="role">
          <option>Chief Director</option>
          <option>Wildlife Vet</option>
          <option>Field Ranger</option>
          <option>Dispatcher</option>
          <option>Volunteer</option>
        </select>
      </div>
      <div class="form-field full" style="display:flex;justify-content:flex-end;gap:10px;margin-top:6px">
        <button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button>
        <button type="submit" class="btn btn-primary">🔐 Sign In</button>
      </div>
    </form>
  `);
}

function submitSignIn(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const name = String(fd.get('name') || '').trim() || 'Dr. Maya Lin';
  const email = String(fd.get('email') || '').trim();
  const role = String(fd.get('role') || 'Chief Director');
  appState.currentUser = { name, email, role, signedInAt: new Date().toISOString() };
  saveState();
  closeModal();
  updateAuthUI();
  showToast(`Welcome, ${name} (${role})!`);
}

function toggleTheme() {
  appState.theme = appState.theme === 'dark' ? 'light' : 'dark';
  saveState();
  applyTheme();
  renderContent();
}

function renderSidebar() {
  const container = document.getElementById('sidebarNav');
  container.innerHTML = NAV_CONFIG.map(group => `
    <div class="nav-group-label">
      <span>${esc(t(group.section))}</span>
      <span class="${group.ai ? 'ai-pill' : ''}">${esc(group.tag)}</span>
    </div>
    ${group.items.map(item => {
      const active = appState.activeRoute === item.id;
      const badge = getBadgeCount(item.badgeKey);
      return `
        <button class="nav-item ${group.ai ? 'ai-item' : ''} ${active ? 'active' : ''}" onclick="navigateTo('${item.id}')">
          <span class="nav-icon">${item.icon}</span>
          <span class="nav-label">${esc(t(item.label))}</span>
          ${badge > 0 ? `<span class="nav-badge ${item.badgeType || ''}">${badge}</span>` : ''}
          ${item.aiPill ? `<span class="nav-badge ai">${item.aiPill}</span>` : ''}
        </button>
      `;
    }).join('')}
  `).join('');

  const deployedCount = appState.rescueTeams.filter(t => t.status === 'Deployed').length;
  const syncEl = document.getElementById('sidebarSyncText');
  if (syncEl) syncEl.textContent = `${deployedCount} Deployed • AI Active`;
}

function renderHeaderAndTicker() {
  let activeMeta = { label: 'Dashboard Overview', group: 'Operations' };
  for (const g of NAV_CONFIG) {
    const found = g.items.find(i => i.id === appState.activeRoute);
    if (found) { activeMeta = found; break; }
  }
  document.getElementById('headerTitle').textContent = t(activeMeta.label);
  document.getElementById('headerSectionTag').textContent = t(activeMeta.group);

  const unread = getBadgeCount('unreadNotifs');
  const badgeEl = document.getElementById('headerNotifCount');
  badgeEl.textContent = unread;
  badgeEl.style.display = unread > 0 ? 'grid' : 'none';

  const critical = appState.emergencyReports.filter(e => e.status !== 'Resolved' && e.severity === 'CRITICAL');
  const ticker = document.getElementById('emergencyTicker');
  if (critical.length > 0) {
    ticker.classList.remove('hidden');
    ticker.innerHTML = `
      <div class="ticker-left">
        <span class="pulse-dot white"></span>
        <span><strong>CRITICAL ALERT (${critical.length}):</strong> ${esc(critical[0].title)} — ${esc(critical[0].zone)}</span>
      </div>
      <div class="toolbar-group">
        <button class="btn btn-xs" style="background:#fff;color:#991b1b" onclick="navigateTo('emergency-notification')">Open SOS Console</button>
      </div>
    `;
  } else {
    ticker.classList.add('hidden');
  }
}

function renderContent() {
  const routes = {
    'dashboard-overview': renderDashboardOverview,
    'user-management': renderUserManagement,
    'animal-management': renderAnimalManagement,
    'rescue-requests': renderRescueRequests,
    'emergency-report': renderEmergencyReport,
    'hunting-reports': renderHuntingReports,
    'volunteer-management': renderVolunteerManagement,
    'rescue-team-management': renderRescueTeamManagement,
    'donation-management': renderDonationManagement,
    'medical-records': renderMedicalRecords,
    'location-management': renderLocationManagement,
    'notification': renderNotificationCenter,
    'reports-analytics': renderReportsAnalytics,
    'feedback': renderFeedback,
    'settings': renderSettings,
    'ai-animal-id': renderAIAnimalIdentification,
    'live-rescue-map': renderLiveRescueMap,
    'rescue-locations-map': renderRescueLocationsMap,
    'emergency-notification': renderEmergencyNotification,
    'ai-analytics': renderAIAnalytics
  };

  const renderer = routes[appState.activeRoute] || renderDashboardOverview;
  const mainEl = document.getElementById('mainContent');
  mainEl.innerHTML = renderer();

  // Translate key dashboard headings & KPI labels when non-English is active
  if ((appState.settings.primaryLanguage || 'English') !== 'English') {
    mainEl.querySelectorAll('.title-board-heading, .kpi-top span, .card-header h3, .section-banner h2').forEach(el => {
      const txt = el.textContent.trim();
      const translated = t(txt);
      if (translated !== txt) el.textContent = translated;
    });
  }
}

function renderApp() {
  renderSidebar();
  renderHeaderAndTicker();
  renderContent();
}

// Generic Delete
function deleteItem(collection, id, label) {
  appState[collection] = appState[collection].filter(x => x.id !== id);
  saveState();
  renderApp();
  showToast(`${label} ${id} removed.`, 'warning');
}

// --- User Actions ---
function openUserModal(id = null) {
  const u = id ? appState.users.find(x => x.id === id) : { name: '', email: '', role: 'Ranger', zone: 'Central HQ', status: 'Active' };
  openModal(id ? `Edit User (${id})` : 'Add New User', `
    <form onsubmit="saveUserForm(event, '${id || ''}')" class="form-grid">
      <div class="form-field"><label>Full Name</label><input class="input" name="name" value="${esc(u.name)}" required /></div>
      <div class="form-field"><label>Email</label><input class="input" type="email" name="email" value="${esc(u.email)}" required /></div>
      <div class="form-field"><label>Role</label><select name="role">${['Admin', 'Veterinarian', 'Ranger Lead', 'Ranger', 'Dispatcher', 'Volunteer', 'Donor'].map(r => `<option ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
      <div class="form-field"><label>Zone</label><input class="input" name="zone" value="${esc(u.zone)}" required /></div>
      <div class="form-field full"><label>Status</label><select name="status">${['Active', 'Pending', 'Suspended'].map(s => `<option ${u.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Save User</button></div>
    </form>
  `);
}

function saveUserForm(e, id) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const payload = Object.fromEntries(fd.entries());
  if (id) {
    Object.assign(appState.users.find(u => u.id === id), payload);
    showToast('User updated.');
  } else {
    appState.users.unshift({ id: uid('USR'), ...payload, lastActive: 'Just now' });
    showToast('New user added.');
  }
  saveState();
  closeModal();
  renderApp();
}

function toggleUserStatus(id) {
  const u = appState.users.find(x => x.id === id);
  if (!u) return;
  u.status = u.status === 'Active' ? 'Suspended' : 'Active';
  saveState();
  renderApp();
  showToast(`${u.name} is now ${u.status}.`, 'info');
}

// --- Animal Actions ---
function openAnimalModal(id = null) {
  const a = id ? appState.animals.find(x => x.id === id) : { name: '', species: '', scientific: '', category: 'Mammals', emoji: '🦊', age: '2 yrs', sex: 'Female', conservation: 'Vulnerable', health: 'Recovering', location: 'Central Sanctuary', weight: '14 kg', notes: '' };
  openModal(id ? `Edit Animal (${id})` : 'Register Rescued Animal', `
    <form onsubmit="saveAnimalForm(event, '${id || ''}')" class="form-grid">
      <div class="form-field"><label>Name</label><input class="input" name="name" value="${esc(a.name)}" required /></div>
      <div class="form-field"><label>Species</label><input class="input" name="species" value="${esc(a.species)}" required /></div>
      <div class="form-field"><label>Scientific Name</label><input class="input" name="scientific" value="${esc(a.scientific)}" /></div>
      <div class="form-field"><label>Icon Emoji</label><input class="input" name="emoji" value="${esc(a.emoji)}" required /></div>
      <div class="form-field"><label>Category</label><select name="category">${['Mammals', 'Birds', 'Reptiles', 'Amphibians'].map(c => `<option ${a.category === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <div class="form-field"><label>Conservation Status</label><select name="conservation">${['Endangered', 'Vulnerable', 'Least Concern'].map(c => `<option ${a.conservation === c ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <div class="form-field"><label>Health Status</label><select name="health">${['Critical', 'Recovering', 'Healthy', 'Released'].map(h => `<option ${a.health === h ? 'selected' : ''}>${h}</option>`).join('')}</select></div>
      <div class="form-field"><label>Age</label><input class="input" name="age" value="${esc(a.age)}" /></div>
      <div class="form-field"><label>Sex</label><select name="sex">${['Male', 'Female', 'Unknown'].map(s => `<option ${a.sex === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
      <div class="form-field"><label>Weight</label><input class="input" name="weight" value="${esc(a.weight)}" /></div>
      <div class="form-field full"><label>Enclosure / Location</label><input class="input" name="location" value="${esc(a.location)}" required /></div>
      <div class="form-field full"><label>Care Notes</label><textarea name="notes" rows="2">${esc(a.notes)}</textarea></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Save Animal</button></div>
    </form>
  `);
}

function saveAnimalForm(e, id) {
  e.preventDefault();
  const payload = Object.fromEntries(new FormData(e.target).entries());
  if (id) {
    Object.assign(appState.animals.find(x => x.id === id), payload);
    showToast('Animal profile updated.');
  } else {
    appState.animals.unshift({ id: uid('ANM'), ...payload });
    addNotification('Medical', `New animal registered: ${payload.name}`, `${payload.species} admitted to ${payload.location}.`, 'animal-management');
    showToast(`${payload.name} registered.`);
  }
  saveState();
  closeModal();
  renderApp();
}

function jumpToMedical(animalId) {
  uiFilters.medicalAnimal = animalId;
  navigateTo('medical-records');
}

function exportAnimalsCSV() {
  downloadCSV('wild-animal-care-animals.csv', ['ID', 'Name', 'Species', 'Category', 'Conservation', 'Health', 'Location'],
    appState.animals.map(a => [a.id, a.name, a.species, a.category, a.conservation, a.health, a.location]));
}

// --- Rescue Requests ---
function openRescueModal(prefill = {}) {
  openModal('Create Rescue Request', `
    <form onsubmit="saveRescueForm(event)" class="form-grid">
      <div class="form-field"><label>Animal / Species</label><input class="input" name="species" value="${esc(prefill.species || '')}" placeholder="e.g., Bengal Tiger" required /></div>
      <div class="form-field"><label>Emoji</label><input class="input" name="emoji" value="${esc(prefill.emoji || '🐾')}" /></div>
      <div class="form-field"><label>Urgency</label><select name="urgency"><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></div>
      <div class="form-field"><label>Count</label><input class="input" type="number" min="1" name="count" value="1" /></div>
      <div class="form-field full"><label>Location Name</label><input class="input" name="locationName" value="${esc(prefill.locationName || '')}" placeholder="e.g., East Tea Estate Gate" required /></div>
      <div class="form-field"><label>Reporter Name</label><input class="input" name="reporter" value="${esc(prefill.reporter || 'Field Ranger')}" required /></div>
      <div class="form-field"><label>Phone / Contact</label><input class="input" name="phone" value="+1 555-0188" /></div>
      <div class="form-field full"><label>Situation Notes</label><textarea name="notes" rows="2" required>${esc(prefill.notes || '')}</textarea></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Dispatch Request</button></div>
    </form>
  `);
}

function saveRescueForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  const x = Math.round(180 + Math.random() * 640);
  const y = Math.round(110 + Math.random() * 340);
  const req = {
    id: uid('REQ'),
    ...p,
    count: Number(p.count || 1),
    status: 'Pending',
    teamId: '',
    coords: `26.${Math.floor(480 + Math.random() * 140)}°N, 93.${Math.floor(110 + Math.random() * 150)}°E`,
    x, y,
    createdAt: 'Just now'
  };
  appState.rescueRequests.unshift(req);
  addNotification('Rescue', `New Rescue Request: ${req.species}`, `${req.urgency} urgency at ${req.locationName}`, 'rescue-requests');
  saveState();
  closeModal();
  renderApp();
  showToast(`Rescue request ${req.id} created.`);
}

function assignTeamToRequest(reqId, teamId) {
  const r = appState.rescueRequests.find(x => x.id === reqId);
  if (!r) return;
  r.teamId = teamId;
  if (teamId) {
    r.status = 'Assigned';
    const t = appState.rescueTeams.find(x => x.id === teamId);
    if (t) {
      t.status = 'Deployed';
      t.assignedTo = reqId;
      t.tx = r.x;
      t.ty = r.y;
      t.eta = '9 mins';
    }
    addNotification('Rescue', `${t ? t.name : 'Team'} assigned to ${reqId}`, `En route to ${r.locationName}.`, 'live-rescue-map');
  }
  saveState();
  renderApp();
  showToast(`Team assignment updated for ${reqId}.`, 'info');
}

function advanceRescueStatus(reqId) {
  const order = ['Pending', 'Assigned', 'En Route', 'Rescued', 'Closed'];
  const r = appState.rescueRequests.find(x => x.id === reqId);
  if (!r) return;
  const idx = order.indexOf(r.status);
  r.status = order[Math.min(order.length - 1, idx + 1)];
  saveState();
  renderApp();
  showToast(`${reqId} status → ${r.status}`);
}

// --- Emergencies, Hunting, Volunteers, Teams, Donations, Medical, Locations, Feedback, Settings ---
function openEmergencyModal() {
  openModal('Log Emergency Report', `
    <form onsubmit="saveEmergencyForm(event)" class="form-grid">
      <div class="form-field full"><label>Emergency Headline</label><input class="input" name="title" required placeholder="e.g., Highway Elephant Herd Blockage" /></div>
      <div class="form-field"><label>Severity</label><select name="severity"><option>CRITICAL</option><option>HIGH</option><option>MODERATE</option></select></div>
      <div class="form-field"><label>Zone</label><input class="input" name="zone" required value="North Pine Ridge" /></div>
      <div class="form-field full"><label>Affected Species</label><input class="input" name="affectedSpecies" required placeholder="e.g., Asian Elephant" /></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-emergency">Log &amp; Alert</button></div>
    </form>
  `);
}

function saveEmergencyForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  const item = {
    id: uid('EMG'),
    ...p,
    coords: '26.582°N, 93.164°E',
    x: Math.round(200 + Math.random() * 600),
    y: Math.round(110 + Math.random() * 340),
    status: 'Active',
    reportedBy: 'Command Desk',
    timeAgo: 'Just now',
    channels: ['SMS Rangers', 'Siren/Radio', 'Push App'],
    slaMins: 15
  };
  appState.emergencyReports.unshift(item);
  addNotification('Emergency', `${item.severity}: ${item.title}`, `Zone: ${item.zone}`, 'emergency-notification');
  saveState();
  closeModal();
  renderApp();
  showToast('Emergency report logged & broadcast!', 'error');
}

function updateEmergencyStatus(id, status) {
  const e = appState.emergencyReports.find(x => x.id === id);
  if (!e) return;
  e.status = status;
  if (status === 'Resolved') e.slaMins = 0;
  saveState();
  renderApp();
  showToast(`${id} marked ${status}.`);
}

function openHuntingModal() {
  openModal('Report Illegal Hunting / Poaching', `
    <form onsubmit="saveHuntingForm(event)" class="form-grid">
      <div class="form-field"><label>Incident Type</label><input class="input" name="type" placeholder="Wire Snare / Gunshot / Trespass" required /></div>
      <div class="form-field"><label>Threat Level</label><select name="threat"><option>Critical</option><option>High</option><option>Medium</option></select></div>
      <div class="form-field full"><label>Location</label><input class="input" name="location" required /></div>
      <div class="form-field full"><label>Evidence / Sensor Note</label><input class="input" name="evidence" required /></div>
      <div class="form-field full"><label>Assign Patrol</label><input class="input" name="patrol" value="Delta Anti-Poach Unit" required /></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Submit Report</button></div>
    </form>
  `);
}

function saveHuntingForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  appState.huntingReports.unshift({
    id: uid('HNT'),
    ...p,
    coords: '26.551°N, 93.102°E',
    x: Math.round(160 + Math.random() * 640),
    y: Math.round(120 + Math.random() * 320),
    status: 'Investigating',
    reportedAt: 'Just now'
  });
  addNotification('Anti-Poaching', `New Hunting Report: ${p.type}`, `${p.location} • ${p.patrol}`, 'hunting-reports');
  saveState();
  closeModal();
  renderApp();
  showToast('Anti-poaching report filed.', 'warning');
}

function cycleHuntingStatus(id) {
  const seq = ['Investigating', 'Patrol Dispatched', 'Case Filed', 'Cleared'];
  const h = appState.huntingReports.find(x => x.id === id);
  if (!h) return;
  h.status = seq[(seq.indexOf(h.status) + 1) % seq.length];
  saveState();
  renderApp();
}

function openVolunteerModal() {
  openModal('Add Volunteer', `
    <form onsubmit="saveVolunteerForm(event)" class="form-grid">
      <div class="form-field"><label>Full Name</label><input class="input" name="name" required /></div>
      <div class="form-field"><label>Phone</label><input class="input" name="phone" value="+1 555-0299" required /></div>
      <div class="form-field"><label>Specialty</label><select name="skill"><option>Wildlife First Aid</option><option>Animal Transport</option><option>Drone Operator</option><option>Habitat Rehab</option><option>Community Outreach</option></select></div>
      <div class="form-field"><label>Assigned Zone</label><input class="input" name="zone" value="Central HQ" required /></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Add Volunteer</button></div>
    </form>
  `);
}

function saveVolunteerForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  appState.volunteers.unshift({ id: uid('VOL'), ...p, hours: 0, availability: 'Available', status: 'Approved' });
  saveState();
  closeModal();
  renderApp();
  showToast('Volunteer added to roster.');
}

function approveVolunteer(id) {
  const v = appState.volunteers.find(x => x.id === id);
  if (v) { v.status = 'Approved'; saveState(); renderApp(); showToast(`${v.name} approved.`); }
}

function logVolunteerHours(id) {
  const v = appState.volunteers.find(x => x.id === id);
  if (v) { v.hours += 4; saveState(); renderApp(); showToast(`Logged +4 hrs for ${v.name}.`); }
}

function openTeamModal() {
  openModal('Create Rescue Team', `
    <form onsubmit="saveTeamForm(event)" class="form-grid">
      <div class="form-field"><label>Team Name</label><input class="input" name="name" required placeholder="e.g., Echo Ridge Squad" /></div>
      <div class="form-field"><label>Team Lead</label><input class="input" name="lead" required /></div>
      <div class="form-field"><label>Members</label><input class="input" type="number" min="1" name="members" value="4" /></div>
      <div class="form-field"><label>Vehicle</label><input class="input" name="vehicle" value="4x4 Rescue Rig" required /></div>
      <div class="form-field full"><label>Specialization</label><input class="input" name="specialization" required /></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Create Team</button></div>
    </form>
  `);
}

function saveTeamForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  appState.rescueTeams.push({ id: uid('TEAM'), ...p, members: Number(p.members || 4), status: 'Available', assignedTo: '', x: 465, y: 265, tx: 465, ty: 265, eta: 'Standby' });
  saveState();
  closeModal();
  renderApp();
  showToast('Rescue team created.');
}

function cycleTeamStatus(id) {
  const seq = ['Available', 'Deployed', 'Returning', 'Maintenance'];
  const t = appState.rescueTeams.find(x => x.id === id);
  if (!t) return;
  t.status = seq[(seq.indexOf(t.status) + 1) % seq.length];
  if (t.status === 'Available') { t.eta = 'Standby'; t.assignedTo = ''; }
  saveState();
  renderApp();
}

function openDonationModal() {
  openModal('Record Donation', `
    <form onsubmit="saveDonationForm(event)" class="form-grid">
      <div class="form-field"><label>Donor Name</label><input class="input" name="donor" required /></div>
      <div class="form-field"><label>Amount (USD)</label><input class="input" type="number" min="5" name="amount" required /></div>
      <div class="form-field"><label>Campaign</label><select name="campaign"><option>Emergency Vet Fund</option><option>Anti-Poaching Drones</option><option>Habitat Restoration</option></select></div>
      <div class="form-field"><label>Method</label><select name="method"><option>Card</option><option>Bank Transfer</option><option>UPI / Wallet</option><option>Grant</option></select></div>
      <div class="form-field full"><label>Frequency</label><select name="frequency"><option>One-Time</option><option>Monthly</option></select></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Record Contribution</button></div>
    </form>
  `);
}

function saveDonationForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  appState.donations.unshift({ id: uid('DON'), ...p, amount: Number(p.amount), date: new Date().toISOString().slice(0, 10) });
  addNotification('Donations', `New Donation: $${Number(p.amount).toLocaleString()}`, `${p.donor} supported ${p.campaign}.`, 'donation-management');
  saveState();
  closeModal();
  renderApp();
  showToast('Donation recorded!');
}

function exportDonationsCSV() {
  downloadCSV('wild-animal-care-donations.csv', ['ID', 'Donor', 'Campaign', 'Amount', 'Method', 'Frequency', 'Date'],
    appState.donations.map(d => [d.id, d.donor, d.campaign, d.amount, d.method, d.frequency, d.date]));
}

function openMedicalModal() {
  openModal('Add Veterinary Medical Record', `
    <form onsubmit="saveMedicalForm(event)" class="form-grid">
      <div class="form-field"><label>Animal Patient</label><select name="animalId">${appState.animals.map(a => `<option value="${esc(a.id)}">${esc(a.name)} (${esc(a.species)})</option>`).join('')}</select></div>
      <div class="form-field"><label>Treatment Type</label><select name="type"><option>Wound Care</option><option>Surgery</option><option>Vaccination</option><option>Quarantine</option><option>Rehab Checkup</option></select></div>
      <div class="form-field"><label>Veterinarian</label><input class="input" name="vet" value="Dr. Arjun Verma" required /></div>
      <div class="form-field"><label>Next Checkup</label><input class="input" type="date" name="nextCheckup" value="2026-12-03" required /></div>
      <div class="form-field full"><label>Diagnosis</label><input class="input" name="diagnosis" required /></div>
      <div class="form-field full"><label>Treatment &amp; Medication</label><input class="input" name="treatment" required /></div>
      <div class="form-field full"><label>Vitals</label><input class="input mono" name="vitals" value="HR 82 bpm • Temp 38.1°C" /></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Save Record</button></div>
    </form>
  `);
}

function saveMedicalForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  const a = appState.animals.find(x => x.id === p.animalId);
  appState.medicalRecords.unshift({
    id: uid('MED'),
    ...p,
    animalName: a ? `${a.name} (${a.species})` : p.animalId,
    date: new Date().toISOString().slice(0, 10)
  });
  saveState();
  closeModal();
  renderApp();
  showToast('Medical record added.');
}

function openLocationModal(prefillCoords = null) {
  openModal('Add Sanctuary / Rescue Zone', `
    <form onsubmit="saveLocationForm(event)" class="form-grid">
      <div class="form-field"><label>Location Name</label><input class="input" name="name" required /></div>
      <div class="form-field"><label>Type</label><select name="type"><option>Rescue Shelter</option><option>Vet Hospital</option><option>Release Zone</option><option>Poaching Hotspot</option><option>Waterhole & Sensor</option></select></div>
      <div class="form-field"><label>Biome</label><input class="input" name="biome" value="Mixed Forest" required /></div>
      <div class="form-field"><label>Risk Level</label><select name="risk"><option>Low</option><option>Medium</option><option>High</option></select></div>
      <div class="form-field"><label>Capacity (0 for field)</label><input class="input" type="number" min="0" name="capacity" value="20" /></div>
      <div class="form-field"><label>Lead Ranger</label><input class="input" name="ranger" value="Elena Vance" required /></div>
      <input type="hidden" name="x" value="${prefillCoords ? prefillCoords.x : Math.round(160 + Math.random() * 680)}" />
      <input type="hidden" name="y" value="${prefillCoords ? prefillCoords.y : Math.round(100 + Math.random() * 340)}" />
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Save Location</button></div>
    </form>
  `);
}

function saveLocationForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  const loc = {
    id: uid('LOC'),
    ...p,
    capacity: Number(p.capacity || 0),
    occupied: 0,
    x: Number(p.x),
    y: Number(p.y),
    coords: `26.${Math.floor(480 + Math.random() * 140)}°N, 93.${Math.floor(110 + Math.random() * 150)}°E`
  };
  appState.locations.push(loc);
  uiFilters.locMap.selectedLocId = loc.id;
  uiFilters.locMap.addingPinMode = false;
  saveState();
  closeModal();
  renderApp();
  showToast(`Location "${loc.name}" added.`);
}

function markNotifRead(id) {
  const n = appState.notifications.find(x => x.id === id);
  if (n) { n.read = true; saveState(); renderApp(); }
}

function markAllNotificationsRead() {
  appState.notifications.forEach(n => { n.read = true; });
  saveState();
  renderApp();
  showToast('All notifications marked as read.', 'info');
}

function clearReadNotifications() {
  appState.notifications = appState.notifications.filter(n => !n.read);
  saveState();
  renderApp();
}

function exportFullOperationsCSV() {
  downloadCSV('wild-animal-care-rescue-ops.csv', ['Request ID', 'Species', 'Urgency', 'Status', 'Location', 'Team'],
    appState.rescueRequests.map(r => [r.id, r.species, r.urgency, r.status, r.locationName, r.teamId || 'Unassigned']));
}

function openFeedbackModal() {
  openModal('Submit Feedback', `
    <form onsubmit="saveFeedbackForm(event)" class="form-grid">
      <div class="form-field"><label>Your Name</label><input class="input" name="author" required /></div>
      <div class="form-field"><label>Category</label><select name="category"><option>Rescue Speed</option><option>Volunteer Coordination</option><option>Donor Transparency</option><option>App Experience</option></select></div>
      <div class="form-field full"><label>Rating (1-5)</label><select name="rating"><option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option><option value="2">2 ★</option><option value="1">1 ★</option></select></div>
      <div class="form-field full"><label>Message</label><textarea name="message" rows="3" required></textarea></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Submit</button></div>
    </form>
  `);
}

function saveFeedbackForm(e) {
  e.preventDefault();
  const p = Object.fromEntries(new FormData(e.target).entries());
  appState.feedbacks.unshift({ id: uid('FB'), ...p, role: 'Community', rating: Number(p.rating), date: new Date().toISOString().slice(0, 10), status: 'Open', reply: '' });
  saveState();
  closeModal();
  renderApp();
  showToast('Feedback submitted!');
}

function replyFeedbackModal(id) {
  const f = appState.feedbacks.find(x => x.id === id);
  if (!f) return;
  openModal(`Reply to ${f.author}`, `
    <form onsubmit="saveFeedbackReply(event, '${id}')" class="form-grid">
      <div class="form-field full"><label>Response Message</label><textarea name="reply" rows="3" required>${esc(f.reply)}</textarea></div>
      <div class="form-actions full"><button type="button" class="btn btn-outline" onclick="closeModal()">Cancel</button><button type="submit" class="btn btn-primary">Send &amp; Resolve</button></div>
    </form>
  `);
}

function saveFeedbackReply(e, id) {
  e.preventDefault();
  const f = appState.feedbacks.find(x => x.id === id);
  if (f) {
    f.reply = new FormData(e.target).get('reply');
    f.status = 'Resolved';
    saveState();
  }
  closeModal();
  renderApp();
  showToast('Feedback resolved.');
}

function saveSettingsForm(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  appState.settings.orgName = fd.get('orgName');
  appState.settings.hotline = fd.get('hotline');
  appState.settings.hqCoords = fd.get('hqCoords');
  appState.settings.primaryLanguage = fd.get('primaryLanguage');
  appState.settings.supportedLanguages = fd.getAll('supportedLanguages');
  appState.settings.aiConfidenceThreshold = Number(fd.get('aiConfidenceThreshold'));
  appState.settings.autoDispatchNearest = fd.has('autoDispatchNearest');
  appState.settings.smsBroadcastEnabled = fd.has('smsBroadcastEnabled');
  appState.settings.poachingAcousticAlerts = fd.has('poachingAcousticAlerts');
  saveState();
  applyLanguage();
  renderApp();
  showToast('Settings saved.');
}

function toggleMapSim() {
  appState.settings.liveMapSimulation = !appState.settings.liveMapSimulation;
  saveState();
  renderContent();
}

function exportFullJSON() {
  const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wild-animal-care-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Full JSON backup downloaded.', 'info');
}

// --- Advanced AI & Map Handlers ---
function selectAIPreset(key) {
  uiFilters.aiPreset = key;
  uiFilters.aiUploadedUrl = null;
  uiFilters.aiUploadedName = '';
  uiFilters.aiResult = null;
  renderContent();
}

function handleAIFileUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    uiFilters.aiUploadedUrl = reader.result;
    uiFilters.aiUploadedName = file.name;
    uiFilters.aiResult = null;
    renderContent();
  };
  reader.readAsDataURL(file);
}

function runAISpeciesScan() {
  uiFilters.aiScanning = true;
  renderContent();
  setTimeout(() => {
    uiFilters.aiScanning = false;
    let res;
    if (uiFilters.aiUploadedUrl) {
      const name = uiFilters.aiUploadedName.toLowerCase();
      const matchKey = Object.keys(AI_PRESET_CATALOG).find(k => name.includes(k)) || 'tiger';
      res = { ...AI_PRESET_CATALOG[matchKey], source: `Upload (${uiFilters.aiUploadedName})` };
    } else {
      res = { ...AI_PRESET_CATALOG[uiFilters.aiPreset], source: 'Camera-Trap Preset' };
    }
    uiFilters.aiResult = res;
    appState.aiIdentifications.unshift({
      id: uid('AI'),
      species: res.species,
      scientific: res.scientific,
      confidence: res.confidence,
      status: res.status,
      injury: res.injury,
      source: res.source,
      time: 'Just now'
    });
    saveState();
    renderContent();
    showToast(`AI identified ${res.species} (${res.confidence}% confidence)!`, 'info');
  }, 1050);
}

function createAnimalFromAI() {
  const r = uiFilters.aiResult;
  if (!r) return;
  appState.animals.unshift({
    id: uid('ANM'),
    name: `${r.species.split(' ')[0]}-${Math.floor(10 + Math.random() * 89)}`,
    species: r.species,
    scientific: r.scientific,
    category: r.category,
    emoji: r.emoji,
    age: 'Adult',
    sex: 'Unknown',
    conservation: r.status,
    health: 'Recovering',
    location: 'North Vet ICU #1',
    weight: 'TBD',
    notes: `AI Scan Note: ${r.injury}`
  });
  saveState();
  showToast(`${r.species} added to Animal Management!`);
  navigateTo('animal-management');
}

function createRescueFromAI() {
  const r = uiFilters.aiResult;
  if (!r) return;
  openRescueModal({
    species: r.species,
    emoji: r.emoji,
    locationName: r.zone,
    reporter: 'AI Vision Classifier',
    notes: `${r.injury}. ${r.risk}`
  });
}

function toggleLiveLayer(layer) {
  uiFilters.liveMap.layers[layer] = !uiFilters.liveMap.layers[layer];
  renderContent();
}

function zoomLiveMap(delta) {
  uiFilters.liveMap.zoom = Math.max(0.7, Math.min(2.2, +(uiFilters.liveMap.zoom + delta).toFixed(2)));
  renderContent();
}

function resetLiveMap() {
  uiFilters.liveMap.zoom = 1;
  uiFilters.liveMap.panX = 0;
  uiFilters.liveMap.panY = 0;
  renderContent();
}

function selectLivePin(kind, id) {
  uiFilters.liveMap.selectedPin = kind ? { kind, id } : null;
  renderContent();
}

function setLocMapFilter(t) {
  uiFilters.locMap.filterType = t;
  renderContent();
}

function selectLocationOnMap(id) {
  uiFilters.locMap.selectedLocId = id;
  renderContent();
}

function toggleAddLocationPinMode() {
  uiFilters.locMap.addingPinMode = !uiFilters.locMap.addingPinMode;
  renderContent();
}

function handleLocMapClick(e) {
  if (!uiFilters.locMap.addingPinMode) return;
  const svg = e.currentTarget;
  const rect = svg.getBoundingClientRect();
  const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000);
  const y = Math.round(((e.clientY - rect.top) / rect.height) * 560);
  openLocationModal({ x, y });
}

function rebroadcastSOS(id) {
  const em = appState.emergencyReports.find(x => x.id === id);
  if (!em) return;
  addNotification('Emergency', `SOS Re-Broadcast: ${em.title}`, `Sent to ${em.channels.join(', ')}`, 'emergency-notification');
  saveState();
  renderApp();
  showToast(`SOS ${id} re-broadcast to all active channels!`, 'error');
}

function sendEmergencyBroadcast(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const channels = fd.getAll('ch');
  const item = {
    id: uid('EMG'),
    title: fd.get('title'),
    severity: fd.get('severity'),
    zone: fd.get('zone'),
    affectedSpecies: fd.get('affectedSpecies'),
    coords: '26.591°N, 93.172°E',
    x: Math.round(220 + Math.random() * 540),
    y: Math.round(120 + Math.random() * 320),
    status: 'Active',
    reportedBy: 'SOS Broadcast Console',
    timeAgo: 'Just now',
    channels: channels.length ? channels : ['Push App'],
    slaMins: 12
  };
  appState.emergencyReports.unshift(item);
  addNotification('Emergency', `${item.severity} BROADCAST: ${item.title}`, `Dispatched via ${item.channels.join(', ')}`, 'emergency-notification');
  saveState();
  renderApp();
  showToast('SOS Emergency Broadcast sent!', 'error');
}

function generateAIResponse(prompt) {
  const q = prompt.toLowerCase();
  const critAnimals = appState.animals.filter(a => a.health === 'Critical');
  const openReqs = appState.rescueRequests.filter(r => !['Rescued', 'Closed'].includes(r.status));
  const availTeams = appState.rescueTeams.filter(t => t.status === 'Available');
  const activeHunt = appState.huntingReports.filter(h => h.status !== 'Cleared');

  if (q.includes('critical') || q.includes('animal') || q.includes('icu')) {
    return `ICU Summary: ${critAnimals.length} critical animal(s) (${critAnimals.map(a => `${a.name} the ${a.species}`).join(', ') || 'None'}). Total ${appState.animals.length} animals tracked; ${appState.animals.filter(a => a.health === 'Recovering').length} are recovering.`;
  }
  if (q.includes('team') || q.includes('available') || q.includes('readiness')) {
    return `Team Readiness: ${availTeams.length} unit(s) on standby (${availTeams.map(t => t.name).join(', ') || 'None'}). ${appState.rescueTeams.filter(t => t.status === 'Deployed').length} unit(s) currently deployed across ${openReqs.length} open rescue case(s).`;
  }
  if (q.includes('poach') || q.includes('hunt') || q.includes('snare')) {
    return `Anti-Poaching Intel: ${activeHunt.length} active incident(s). Highest threat in ${activeHunt[0] ? activeHunt[0].location : 'West Boundary'} (${activeHunt[0] ? activeHunt[0].type : 'No active threats'}). Recommend nocturnal thermal drone sweep.`;
  }
  return `Operational AI Brief: You have ${openReqs.length} open rescue request(s), ${appState.emergencyReports.filter(e => e.status !== 'Resolved').length} active emergency alert(s), and ${availTeams.length} available rescue team(s). Priority action: monitor ${openReqs[0] ? `${openReqs[0].species} at ${openReqs[0].locationName}` : 'all sanctuary sectors'}.`;
}

function askQuickAI(q) {
  uiFilters.aiChatHistory.push({ role: 'user', text: q });
  uiFilters.aiChatHistory.push({ role: 'bot', text: generateAIResponse(q) });
  renderContent();
}

function submitAIChat(e) {
  e.preventDefault();
  const input = document.getElementById('aiChatInput');
  const q = input.value.trim();
  if (!q) return;
  askQuickAI(q);
}

// --- Global Search & Mobile Drawer ---
function setupGlobalSearch() {
  const input = document.getElementById('globalSearchInput');
  const pop = document.getElementById('globalSearchResults');
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { pop.classList.add('hidden'); return; }
    const hits = [];
    appState.animals.filter(a => `${a.name} ${a.species} ${a.location}`.toLowerCase().includes(q))
      .slice(0, 3).forEach(a => hits.push({ label: `${a.emoji} ${a.name} (${a.species})`, sub: 'Animal Management', route: 'animal-management' }));
    appState.rescueRequests.filter(r => `${r.species} ${r.locationName} ${r.id}`.toLowerCase().includes(q))
      .slice(0, 3).forEach(r => hits.push({ label: `🚑 ${r.id}: ${r.species}`, sub: r.locationName, route: 'rescue-requests' }));
    appState.volunteers.filter(v => `${v.name} ${v.skill}`.toLowerCase().includes(q))
      .slice(0, 2).forEach(v => hits.push({ label: `🤝 ${v.name}`, sub: v.skill, route: 'volunteer-management' }));
    appState.locations.filter(l => `${l.name} ${l.type}`.toLowerCase().includes(q))
      .slice(0, 2).forEach(l => hits.push({ label: `📍 ${l.name}`, sub: l.type, route: 'location-management' }));

    pop.innerHTML = hits.length
      ? hits.map(h => `<div class="search-hit" onclick="navigateTo('${h.route}'); document.getElementById('globalSearchResults').classList.add('hidden');"><span>${esc(h.label)}</span><small>${esc(h.sub)}</small></div>`).join('')
      : `<div class="search-hit muted">No matches for "${esc(q)}"</div>`;
    pop.classList.remove('hidden');
  });

  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.global-search-wrap')) pop.classList.add('hidden');
  });
}

function openMobileSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarBackdrop').classList.add('open');
}

function closeMobileSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarBackdrop').classList.remove('open');
}

// Live Rescue Team Map Animation Loop
setInterval(() => {
  if (!appState.settings.liveMapSimulation) return;
  let moved = false;
  appState.rescueTeams.forEach(t => {
    if (t.status === 'Deployed' || t.status === 'Returning') {
      const dx = t.tx - t.x;
      const dy = t.ty - t.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 4) {
        t.x += (dx / dist) * 2.5;
        t.y += (dy / dist) * 2.5;
        moved = true;
      }
    }
  });
  if (moved && appState.activeRoute === 'live-rescue-map') {
    renderContent();
  }
}, 2400);

// Boot
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  applyLanguage();
  renderApp();
  setupGlobalSearch();

  document.getElementById('mobileMenuBtn').addEventListener('click', openMobileSidebar);
  document.getElementById('sidebarCloseBtn').addEventListener('click', closeMobileSidebar);
  document.getElementById('sidebarBackdrop').addEventListener('click', closeMobileSidebar);
  document.getElementById('themeToggleBtn').addEventListener('click', toggleTheme);
  document.getElementById('languageButton').addEventListener('click', toggleLanguageMenu);
  document.addEventListener('click', (e) => {
    const selector = document.getElementById('languageSelector');
    if (selector && !selector.contains(e.target)) {
      document.getElementById('languageMenu').classList.add('hidden');
      document.getElementById('languageButton').setAttribute('aria-expanded', 'false');
    }
  });
  document.getElementById('headerNotifBtn').addEventListener('click', () => navigateTo('notification'));
  document.getElementById('quickRescueBtn').addEventListener('click', () => openRescueModal());
  document.getElementById('signInBtn').addEventListener('click', handleAuthButtonClick);
  updateAuthUI();
  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
});
