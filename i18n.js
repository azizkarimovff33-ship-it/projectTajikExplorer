// ═══════════════════════════════════════════════════════════
//  TRANSLATIONS — i18n
// ═══════════════════════════════════════════════════════════

const TRANSLATIONS = {
  ru: {
    nav_map: 'Карта', nav_places: 'Места', nav_route: 'Маршрут', nav_ai: 'AI Советник',
    settings: 'Настройки', lang_select: 'Язык / Language', filter_label: 'Фильтр мест',
    my_location: 'Моя геолокация', nearby: 'Ближайшие места',
    f_all: 'Все', f_rest: 'Рестораны', f_hotel: 'Отели', f_shop: 'Магазины',
    f_park: 'Парки', f_school: 'Школы', f_super: 'Супермаркеты', f_attr: 'Достопримечательности',
    places_title: 'Популярные места', places_sub: 'Откройте лучшее в Таджикистане',
    route_title: 'Построить маршрут',
    from_placeholder: 'Откуда...', to_placeholder: 'Куда...',
    walk: 'Пешком', drive: 'Машина', bike: 'Велосипед', transit: 'Транспорт',
    build_route: 'Построить маршрут',
    ai_name: 'TajBot — AI Советник', ai_online: 'Онлайн • Отвечу мгновенно',
    chat_placeholder: 'Спросите что-нибудь...',
    sug1: '🍽️ Лучшие рестораны', sug2: '🏨 Дешевые отели', sug3: '🏔️ Что посмотреть?', sug4: '💰 Цены в магазинах',
    tab_info: 'Информация', tab_prices: 'Цены', tab_reviews: 'Отзывы',
    go_there: 'Маршрут', ask_ai: 'Спросить AI',
    search_placeholder: 'Поиск мест в Таджикистане...',
    loading_map: 'Загрузка карты...', route_distance: 'Расстояние', route_time: 'Время',
    no_results: 'Ничего не найдено', error_geo: 'Геолокация недоступна',
    nearby_title: 'Ближайшие к вам места',
    type_restaurant: 'Ресторан', type_hotel: 'Отель', type_shop: 'Магазин',
    type_park: 'Парк', type_school: 'Школа', type_supermarket: 'Супермаркет', type_attraction: 'Достопримечательность',
    reviews_count: 'отзывов', open_now: 'Открыто сейчас', view_more: 'Подробнее',
    route_error: 'Введите начальную и конечную точки', route_success: 'Маршрут построен!',
    ai_thinking: 'TajBot думает...',
    welcome_msg: 'Привет! 👋 Я TajBot — ваш личный гид по Таджикистану! Спрашивайте о ресторанах, отелях, достопримечательностях, ценах и маршрутах. Я помогу вам открыть красоту этой страны! 🏔️'
  },
  en: {
    nav_map: 'Map', nav_places: 'Places', nav_route: 'Route', nav_ai: 'AI Guide',
    settings: 'Settings', lang_select: 'Language', filter_label: 'Filter places',
    my_location: 'My Location', nearby: 'Nearby Places',
    f_all: 'All', f_rest: 'Restaurants', f_hotel: 'Hotels', f_shop: 'Shops',
    f_park: 'Parks', f_school: 'Schools', f_super: 'Supermarkets', f_attr: 'Attractions',
    places_title: 'Popular Places', places_sub: 'Discover the best of Tajikistan',
    route_title: 'Build a Route',
    from_placeholder: 'From...', to_placeholder: 'To...',
    walk: 'Walk', drive: 'Drive', bike: 'Bicycle', transit: 'Transit',
    build_route: 'Build Route',
    ai_name: 'TajBot — AI Guide', ai_online: 'Online • Reply instantly',
    chat_placeholder: 'Ask me anything...',
    sug1: '🍽️ Best Restaurants', sug2: '🏨 Cheap Hotels', sug3: '🏔️ What to see?', sug4: '💰 Shop Prices',
    tab_info: 'Info', tab_prices: 'Prices', tab_reviews: 'Reviews',
    go_there: 'Directions', ask_ai: 'Ask AI',
    search_placeholder: 'Search places in Tajikistan...',
    loading_map: 'Loading map...', route_distance: 'Distance', route_time: 'Duration',
    no_results: 'No results found', error_geo: 'Geolocation unavailable',
    nearby_title: 'Nearby Places',
    type_restaurant: 'Restaurant', type_hotel: 'Hotel', type_shop: 'Shop',
    type_park: 'Park', type_school: 'School', type_supermarket: 'Supermarket', type_attraction: 'Attraction',
    reviews_count: 'reviews', open_now: 'Open now', view_more: 'View more',
    route_error: 'Please enter start and end points', route_success: 'Route built!',
    ai_thinking: 'TajBot is thinking...',
    welcome_msg: 'Hello! 👋 I\'m TajBot — your personal guide to Tajikistan! Ask me about restaurants, hotels, attractions, prices and routes. Let me help you discover this beautiful country! 🏔️'
  },
  tg: {
    nav_map: 'Харита', nav_places: 'Ҷойҳо', nav_route: 'Масир', nav_ai: 'AI Маслиҳатгар',
    settings: 'Танзимот', lang_select: 'Забон', filter_label: 'Филтри ҷойҳо',
    my_location: 'Ҷойгиршавии ман', nearby: 'Ҷойҳои наздик',
    f_all: 'Ҳама', f_rest: 'Тарабхонаҳо', f_hotel: 'Меҳмонхонаҳо', f_shop: 'Дӯконҳо',
    f_park: 'Боғҳо', f_school: 'Мактабҳо', f_super: 'Супермаркетҳо', f_attr: 'Ёдгориҳо',
    places_title: 'Ҷойҳои машҳур', places_sub: 'Тоҷикистонро кашф кунед',
    route_title: 'Масир сохтан',
    from_placeholder: 'Аз куҷо...', to_placeholder: 'Ба куҷо...',
    walk: 'Пиёда', drive: 'Мошин', bike: 'Велосипед', transit: 'Нақлиёт',
    build_route: 'Масир сохтан',
    ai_name: 'TajBot — AI Маслиҳатгар', ai_online: 'Онлайн • Ҷавоб медиҳам',
    chat_placeholder: 'Чизе бипурсед...',
    sug1: '🍽️ Беҳтарин тарабхонаҳо', sug2: '🏨 Меҳмонхонаҳои арзон', sug3: '🏔️ Чиро бубинем?', sug4: '💰 Нархҳо',
    tab_info: 'Иттилоот', tab_prices: 'Нархҳо', tab_reviews: 'Баррасиҳо',
    go_there: 'Масир', ask_ai: 'Аз AI пурсидан',
    search_placeholder: 'Ҷустуҷӯи ҷойҳо дар Тоҷикистон...',
    type_restaurant: 'Тарабхона', type_hotel: 'Меҳмонхона', type_shop: 'Дӯкон',
    type_park: 'Боғ', type_school: 'Мактаб', type_supermarket: 'Супермаркет', type_attraction: 'Ёдгорӣ',
    reviews_count: 'баррасиҳо', open_now: 'Кушода', view_more: 'Бештар',
    route_error: 'Нуқтаи оғоз ва поёнро ворид кунед', route_success: 'Масир сохта шуд!',
    ai_thinking: 'TajBot фикр мекунад...',
    welcome_msg: 'Салом! 👋 Ман TajBot ҳастам — роҳбалади шахсии шумо дар Тоҷикистон! Дар бораи тарабхонаҳо, меҳмонхонаҳо, нархҳо ва масирҳо бипурсед! 🏔️'
  },
  zh: {
    nav_map: '地图', nav_places: '地点', nav_route: '路线', nav_ai: 'AI顾问',
    settings: '设置', lang_select: '语言', filter_label: '筛选地点',
    my_location: '我的位置', nearby: '附近地点',
    f_all: '全部', f_rest: '餐厅', f_hotel: '酒店', f_shop: '商店',
    f_park: '公园', f_school: '学校', f_super: '超市', f_attr: '景点',
    places_title: '热门地点', places_sub: '探索塔吉克斯坦最美的地方',
    route_title: '规划路线',
    from_placeholder: '出发地...', to_placeholder: '目的地...',
    walk: '步行', drive: '驾车', bike: '骑行', transit: '公交',
    build_route: '规划路线',
    ai_name: 'TajBot — AI顾问', ai_online: '在线 • 即时回复',
    chat_placeholder: '请问我任何问题...',
    sug1: '🍽️ 最佳餐厅', sug2: '🏨 便宜酒店', sug3: '🏔️ 必看景点', sug4: '💰 商店价格',
    tab_info: '信息', tab_prices: '价格', tab_reviews: '评价',
    go_there: '导航', ask_ai: '问AI',
    search_placeholder: '搜索塔吉克斯坦的地点...',
    type_restaurant: '餐厅', type_hotel: '酒店', type_shop: '商店',
    type_park: '公园', type_school: '学校', type_supermarket: '超市', type_attraction: '景点',
    reviews_count: '条评价', open_now: '现在营业', view_more: '查看更多',
    route_error: '请输入起点和终点', route_success: '路线已规划!',
    ai_thinking: 'TajBot正在思考...',
    welcome_msg: '你好！👋 我是TajBot——您在塔吉克斯坦的私人向导！询问餐厅、酒店、景点、价格和路线。让我帮您发现这个美丽的国家！🏔️'
  },
  ar: {
    nav_map: 'الخريطة', nav_places: 'الأماكن', nav_route: 'المسار', nav_ai: 'مستشار AI',
    settings: 'الإعدادات', lang_select: 'اللغة', filter_label: 'تصفية الأماكن',
    my_location: 'موقعي', nearby: 'الأماكن القريبة',
    f_all: 'الكل', f_rest: 'المطاعم', f_hotel: 'الفنادق', f_shop: 'المتاجر',
    f_park: 'الحدائق', f_school: 'المدارس', f_super: 'السوبرماركت', f_attr: 'المعالم',
    places_title: 'الأماكن الشعبية', places_sub: 'اكتشف أجمل ما في طاجيكستان',
    route_title: 'بناء مسار',
    from_placeholder: 'من...', to_placeholder: 'إلى...',
    walk: 'مشياً', drive: 'بالسيارة', bike: 'بالدراجة', transit: 'المواصلات',
    build_route: 'بناء المسار',
    ai_name: 'TajBot — مستشار AI', ai_online: 'متصل • رد فوري',
    chat_placeholder: 'اسألني أي شيء...',
    sug1: '🍽️ أفضل المطاعم', sug2: '🏨 فنادق رخيصة', sug3: '🏔️ ماذا تشاهد؟', sug4: '💰 أسعار المتاجر',
    tab_info: 'معلومات', tab_prices: 'الأسعار', tab_reviews: 'التقييمات',
    go_there: 'اتجاهات', ask_ai: 'اسأل AI',
    search_placeholder: 'ابحث عن أماكن في طاجيكستان...',
    type_restaurant: 'مطعم', type_hotel: 'فندق', type_shop: 'متجر',
    type_park: 'حديقة', type_school: 'مدرسة', type_supermarket: 'سوبرماركت', type_attraction: 'معلم سياحي',
    reviews_count: 'تقييمات', open_now: 'مفتوح الآن', view_more: 'عرض المزيد',
    route_error: 'أدخل نقطة البداية والنهاية', route_success: 'تم بناء المسار!',
    ai_thinking: 'TajBot يفكر...',
    welcome_msg: 'مرحباً! 👋 أنا TajBot — مرشدك الشخصي في طاجيكستان! اسأل عن المطاعم والفنادق والمعالم والأسعار والمسارات! 🏔️'
  },
  de: {
    nav_map: 'Karte', nav_places: 'Orte', nav_route: 'Route', nav_ai: 'KI-Berater',
    settings: 'Einstellungen', lang_select: 'Sprache', filter_label: 'Orte filtern',
    my_location: 'Mein Standort', nearby: 'Orte in der Nähe',
    f_all: 'Alle', f_rest: 'Restaurants', f_hotel: 'Hotels', f_shop: 'Geschäfte',
    f_park: 'Parks', f_school: 'Schulen', f_super: 'Supermärkte', f_attr: 'Sehenswürdigkeiten',
    places_title: 'Beliebte Orte', places_sub: 'Entdecken Sie das Beste Tadschikistans',
    route_title: 'Route erstellen',
    from_placeholder: 'Von...', to_placeholder: 'Nach...',
    walk: 'Zu Fuß', drive: 'Auto', bike: 'Fahrrad', transit: 'Transit',
    build_route: 'Route erstellen',
    ai_name: 'TajBot — KI-Berater', ai_online: 'Online • Sofortige Antwort',
    chat_placeholder: 'Stellen Sie eine Frage...',
    sug1: '🍽️ Beste Restaurants', sug2: '🏨 Günstige Hotels', sug3: '🏔️ Was besichtigen?', sug4: '💰 Preise',
    tab_info: 'Info', tab_prices: 'Preise', tab_reviews: 'Bewertungen',
    go_there: 'Route', ask_ai: 'KI fragen',
    search_placeholder: 'Orte in Tadschikistan suchen...',
    type_restaurant: 'Restaurant', type_hotel: 'Hotel', type_shop: 'Geschäft',
    type_park: 'Park', type_school: 'Schule', type_supermarket: 'Supermarkt', type_attraction: 'Sehenswürdigkeit',
    reviews_count: 'Bewertungen', open_now: 'Geöffnet', view_more: 'Mehr',
    route_error: 'Start- und Endpunkt eingeben', route_success: 'Route erstellt!',
    ai_thinking: 'TajBot denkt nach...',
    welcome_msg: 'Hallo! 👋 Ich bin TajBot — Ihr persönlicher Reiseführer für Tadschikistan! Fragen Sie mich über Restaurants, Hotels, Sehenswürdigkeiten und Preise! 🏔️'
  },
  fr: {
    nav_map: 'Carte', nav_places: 'Lieux', nav_route: 'Itinéraire', nav_ai: 'Conseiller IA',
    settings: 'Paramètres', lang_select: 'Langue', filter_label: 'Filtrer les lieux',
    my_location: 'Ma position', nearby: 'Lieux à proximité',
    f_all: 'Tous', f_rest: 'Restaurants', f_hotel: 'Hôtels', f_shop: 'Boutiques',
    f_park: 'Parcs', f_school: 'Écoles', f_super: 'Supermarchés', f_attr: 'Attractions',
    places_title: 'Lieux populaires', places_sub: 'Découvrez le meilleur du Tadjikistan',
    route_title: 'Créer un itinéraire',
    from_placeholder: 'De...', to_placeholder: 'Vers...',
    walk: 'À pied', drive: 'En voiture', bike: 'À vélo', transit: 'Transports',
    build_route: 'Créer l\'itinéraire',
    ai_name: 'TajBot — Conseiller IA', ai_online: 'En ligne • Réponse instantanée',
    chat_placeholder: 'Posez une question...',
    sug1: '🍽️ Meilleurs restaurants', sug2: '🏨 Hôtels pas chers', sug3: '🏔️ Que voir?', sug4: '💰 Prix boutiques',
    tab_info: 'Info', tab_prices: 'Prix', tab_reviews: 'Avis',
    go_there: 'Itinéraire', ask_ai: 'Demander à l\'IA',
    search_placeholder: 'Rechercher des lieux au Tadjikistan...',
    type_restaurant: 'Restaurant', type_hotel: 'Hôtel', type_shop: 'Boutique',
    type_park: 'Parc', type_school: 'École', type_supermarket: 'Supermarché', type_attraction: 'Attraction',
    reviews_count: 'avis', open_now: 'Ouvert', view_more: 'Voir plus',
    route_error: 'Entrez les points de départ et d\'arrivée', route_success: 'Itinéraire créé!',
    ai_thinking: 'TajBot réfléchit...',
    welcome_msg: 'Bonjour! 👋 Je suis TajBot — votre guide personnel au Tadjikistan! Posez vos questions sur les restaurants, hôtels, prix et itinéraires! 🏔️'
  },
  tr: {
    nav_map: 'Harita', nav_places: 'Yerler', nav_route: 'Rota', nav_ai: 'AI Danışman',
    settings: 'Ayarlar', lang_select: 'Dil', filter_label: 'Yerleri filtrele',
    my_location: 'Konumum', nearby: 'Yakın Yerler',
    f_all: 'Tümü', f_rest: 'Restoranlar', f_hotel: 'Oteller', f_shop: 'Mağazalar',
    f_park: 'Parklar', f_school: 'Okullar', f_super: 'Marketler', f_attr: 'Turistik Yerler',
    places_title: 'Popüler Yerler', places_sub: 'Tacikistan\'ın en iyilerini keşfedin',
    route_title: 'Rota Oluştur',
    from_placeholder: 'Nereden...', to_placeholder: 'Nereye...',
    walk: 'Yürüyüş', drive: 'Araba', bike: 'Bisiklet', transit: 'Toplu Taşıma',
    build_route: 'Rota Oluştur',
    ai_name: 'TajBot — AI Danışman', ai_online: 'Çevrimiçi • Anında yanıt',
    chat_placeholder: 'Bir şeyler sorun...',
    sug1: '🍽️ En İyi Restoranlar', sug2: '🏨 Ucuz Oteller', sug3: '🏔️ Neyi görmeli?', sug4: '💰 Mağaza Fiyatları',
    tab_info: 'Bilgi', tab_prices: 'Fiyatlar', tab_reviews: 'Yorumlar',
    go_there: 'Yol Tarifi', ask_ai: 'AI\'ya Sor',
    search_placeholder: 'Tacikistan\'da yer arayın...',
    type_restaurant: 'Restoran', type_hotel: 'Otel', type_shop: 'Mağaza',
    type_park: 'Park', type_school: 'Okul', type_supermarket: 'Market', type_attraction: 'Turistik Yer',
    reviews_count: 'yorum', open_now: 'Açık', view_more: 'Daha fazla',
    route_error: 'Başlangıç ve bitiş noktalarını girin', route_success: 'Rota oluşturuldu!',
    ai_thinking: 'TajBot düşünüyor...',
    welcome_msg: 'Merhaba! 👋 Ben TajBot — Tacikistan\'daki kişisel rehberinizim! Restoranlar, oteller, fiyatlar ve rotalar hakkında sorun! 🏔️'
  }
};

let currentLang = 'ru';

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) ||
         (TRANSLATIONS['ru'] && TRANSLATIONS['ru'][key]) || key;
}

function setLanguage(lang) {
  currentLang = lang;
  const isRTL = lang === 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

  // Update all i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Highlight active lang button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.includes(getLangFlag(lang)));
  });

  // Update welcome message
  const wm = document.getElementById('welcome-msg');
  if (wm) wm.textContent = t('welcome_msg');

  // Close settings
  document.getElementById('settings-panel').classList.add('hidden');
  showNotification('🌐 ' + lang.toUpperCase(), 1500);
}

function getLangFlag(lang) {
  const flags = { ru:'🇷🇺', en:'🇬🇧', tg:'🇹🇯', zh:'🇨🇳', ar:'🇸🇦', de:'🇩🇪', fr:'🇫🇷', tr:'🇹🇷' };
  return flags[lang] || '';
}

window.TRANSLATIONS = TRANSLATIONS;
window.t = t;
window.currentLang = currentLang;
window.setLanguage = setLanguage;
