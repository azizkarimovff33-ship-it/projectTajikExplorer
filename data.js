// ═══════════════════════════════════════════════════════════
//  TAJIKISTAN PLACES DATABASE
// ═══════════════════════════════════════════════════════════

const PLACES = [
  // ── RESTAURANTS ────────────────────────────────────────
  {
    id: 1, type: 'restaurant', name: 'Ресторан Серена',
    lat: 38.5598, lng: 68.7738,
    address: 'ул. Айни 14, Душанбе',
    rating: 4.8, reviews_count: 312,
    desc: 'Фешенебельный ресторан с таджикской и европейской кухней. Идеальное место для деловых встреч и романтических ужинов.',
    phone: '+992 37 221-5999',
    hours: '12:00 – 00:00',
    photos: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800',
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800'
    ],
    prices: [
      { item: 'Плов Таджикский', price: '35 TJS' },
      { item: 'Шашлык (порция)', price: '45 TJS' },
      { item: 'Лагман', price: '28 TJS' },
      { item: 'Самбуса (4 шт)', price: '20 TJS' },
      { item: 'Чай (чайник)', price: '12 TJS' },
      { item: 'Бизнес-ланч', price: '60 TJS' }
    ],
    reviews: [
      { name: 'Алекс М.', flag: '🇩🇪', stars: 5, text: 'Великолепная кухня! Плов просто восхитительный. Обязательно вернусь!' },
      { name: 'Sarah J.', flag: '🇬🇧', stars: 5, text: 'Best restaurant in Dushanbe. Amazing traditional food and great service!' },
      { name: 'Мухаммад А.', flag: '🇹🇯', stars: 4, text: 'Очень вкусно, обслуживание отличное. Цены немного высокие, но оно того стоит.' }
    ]
  },
  {
    id: 2, type: 'restaurant', name: 'Чайхона Рохат',
    lat: 38.5612, lng: 68.7701,
    address: 'пр. Рудаки 84, Душанбе',
    rating: 4.6, reviews_count: 528,
    desc: 'Традиционная таджикская чайхона в самом центре Душанбе. Отличное место для знакомства с национальной кухней по доступным ценам.',
    phone: '+992 37 227-3342',
    hours: '08:00 – 23:00',
    photos: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
      'https://images.unsplash.com/photo-1547592180-85f173990554?w=800',
      'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=800'
    ],
    prices: [
      { item: 'Плов', price: '18 TJS' },
      { item: 'Шурпо', price: '22 TJS' },
      { item: 'Манту (8 шт)', price: '25 TJS' },
      { item: 'Чай зелёный', price: '8 TJS' },
      { item: 'Лепёшка', price: '5 TJS' },
      { item: 'Кабоб', price: '35 TJS' }
    ],
    reviews: [
      { name: 'Дмитрий К.', flag: '🇷🇺', stars: 5, text: 'Лучший плов в жизни! Атмосфера восточная, персонал приветливый.' },
      { name: 'Wang Li', flag: '🇨🇳', stars: 4, text: '非常美味的传统菜肴！强烈推荐。价格实惠。' },
      { name: 'Fatima H.', flag: '🇮🇷', stars: 5, text: 'غذاهای سنتی عالی! محیط زیبا و خدمات خوب.' }
    ]
  },
  {
    id: 3, type: 'restaurant', name: 'Pizza Luna',
    lat: 38.5570, lng: 68.7790,
    address: 'ул. Бохтар 12, Душанбе',
    rating: 4.3, reviews_count: 189,
    desc: 'Популярная пиццерия с широким выбором пицц, пасты и европейских блюд. Любимое место молодёжи.',
    phone: '+992 55 500-1234',
    hours: '11:00 – 23:00',
    photos: [
      'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800',
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800'
    ],
    prices: [
      { item: 'Пицца Маргарита (32см)', price: '55 TJS' },
      { item: 'Пицца 4 сыра', price: '70 TJS' },
      { item: 'Паста Карбонара', price: '45 TJS' },
      { item: 'Бургер', price: '40 TJS' },
      { item: 'Кола 0.5л', price: '12 TJS' }
    ],
    reviews: [
      { name: 'Emily R.', flag: '🇺🇸', stars: 4, text: 'Great pizza! Nice place to relax after sightseeing.' },
      { name: 'Ольга Н.', flag: '🇷🇺', stars: 4, text: 'Хорошая пицца, уютная атмосфера. Для Душанбе очень достойно!' }
    ]
  },

  // ── HOTELS ─────────────────────────────────────────────
  {
    id: 4, type: 'hotel', name: 'Отель Хаят Ридженси Душанбе',
    lat: 38.5640, lng: 68.7760,
    address: 'ул. Айни 2, Душанбе',
    rating: 4.9, reviews_count: 876,
    desc: 'Пятизвёздочный отель в самом сердце Душанбе. Роскошные номера, спа-центр, несколько ресторанов и конференц-залы.',
    phone: '+992 37 221-1234',
    hours: 'Круглосуточно',
    photos: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800'
    ],
    prices: [
      { item: 'Стандартный номер', price: 'от 350 USD/ночь' },
      { item: 'Делюкс номер', price: 'от 480 USD/ночь' },
      { item: 'Люкс', price: 'от 750 USD/ночь' },
      { item: 'Президентский люкс', price: 'от 1500 USD/ночь' }
    ],
    reviews: [
      { name: 'James W.', flag: '🇬🇧', stars: 5, text: 'Absolutely stunning hotel! Best in Central Asia without doubt.' },
      { name: 'Анна С.', flag: '🇷🇺', stars: 5, text: 'Превосходный сервис, роскошные номера. Лучший отель в Душанбе!' },
      { name: 'Ahmed K.', flag: '🇦🇪', stars: 5, text: 'فندق رائع! الخدمة ممتازة والغرف فخمة جداً.' }
    ]
  },
  {
    id: 5, type: 'hotel', name: 'Отель Авесто',
    lat: 38.5580, lng: 68.7710,
    address: 'пр. Рудаки 36, Душанбе',
    rating: 4.4, reviews_count: 234,
    desc: 'Комфортабельный отель среднего класса в центре города. Отличное соотношение цены и качества для туристов.',
    phone: '+992 37 227-9090',
    hours: 'Круглосуточно',
    photos: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800'
    ],
    prices: [
      { item: 'Одноместный номер', price: 'от 80 USD/ночь' },
      { item: 'Двухместный номер', price: 'от 110 USD/ночь' },
      { item: 'Апартаменты', price: 'от 160 USD/ночь' }
    ],
    reviews: [
      { name: 'Marco B.', flag: '🇮🇹', stars: 4, text: 'Good hotel, great location. Staff very helpful and friendly.' },
      { name: 'Светлана Р.', flag: '🇺🇦', stars: 4, text: 'Неплохой отель, удобное расположение, чисто и уютно.' }
    ]
  },
  {
    id: 6, type: 'hotel', name: 'Гостевой дом Памир',
    lat: 38.5555, lng: 68.7680,
    address: 'ул. Путовского 22, Душанбе',
    rating: 4.2, reviews_count: 156,
    desc: 'Уютный и бюджетный гостевой дом для туристов. Домашняя атмосфера, вкусный завтрак включён.',
    phone: '+992 90 700-3456',
    hours: 'Круглосуточно',
    photos: [
      'https://images.unsplash.com/photo-1586611292717-f828b167408c?w=800',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800'
    ],
    prices: [
      { item: 'Место в хостеле', price: 'от 15 USD/ночь' },
      { item: 'Частная комната', price: 'от 35 USD/ночь' },
      { item: 'Завтрак включён', price: 'Бесплатно' }
    ],
    reviews: [
      { name: 'Lisa T.', flag: '🇺🇸', stars: 5, text: 'Perfect for backpackers! Clean, friendly, amazing breakfast.' },
      { name: 'Игорь В.', flag: '🇷🇺', stars: 4, text: 'Отличный вариант для бюджетных путешественников.' }
    ]
  },

  // ── SHOPS ───────────────────────────────────────────────
  {
    id: 7, type: 'shop', name: 'Торговый центр Дюти Фри',
    lat: 38.5622, lng: 68.7825,
    address: 'ул. Лохути 5, Душанбе',
    rating: 4.1, reviews_count: 445,
    desc: 'Крупный торговый центр с широким выбором одежды, электроники и товаров ведущих мировых брендов.',
    phone: '+992 37 222-7788',
    hours: '10:00 – 22:00',
    photos: [
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800',
      'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=800'
    ],
    prices: [
      { item: 'Мужская рубашка', price: '80–200 TJS' },
      { item: 'Джинсы', price: '150–400 TJS' },
      { item: 'Платье женское', price: '120–500 TJS' },
      { item: 'Кроссовки', price: '250–800 TJS' },
      { item: 'Куртка', price: '300–1000 TJS' }
    ],
    reviews: [
      { name: 'Мадина Ю.', flag: '🇹🇯', stars: 4, text: 'Хороший выбор одежды, приятные цены по сравнению с рынком.' },
      { name: 'Carlos M.', flag: '🇪🇸', stars: 3, text: 'Decent mall, some international brands available.' }
    ]
  },
  {
    id: 8, type: 'shop', name: 'Базар Зелёный рынок',
    lat: 38.5540, lng: 68.7660,
    address: 'ул. Зелёный рынок, Душанбе',
    rating: 4.5, reviews_count: 892,
    desc: 'Главный продуктовый рынок Душанбе. Свежие фрукты, овощи, специи, сухофрукты и многое другое.',
    phone: '',
    hours: '07:00 – 19:00',
    photos: [
      'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=800',
      'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800'
    ],
    prices: [
      { item: 'Гранат (1 кг)', price: '8–12 TJS' },
      { item: 'Виноград (1 кг)', price: '10–15 TJS' },
      { item: 'Дыня (1 шт)', price: '20–40 TJS' },
      { item: 'Специи (100г)', price: '5–20 TJS' },
      { item: 'Курага (1 кг)', price: '35–50 TJS' },
      { item: 'Инжир (1 кг)', price: '25–40 TJS' }
    ],
    reviews: [
      { name: 'Petra K.', flag: '🇩🇪', stars: 5, text: 'Amazing market! Best fruits I have ever tasted. Must visit!' },
      { name: 'Нодира Х.', flag: '🇹🇯', stars: 5, text: 'Всегда свежие продукты по отличным ценам!' }
    ]
  },

  // ── SUPERMARKETS ────────────────────────────────────────
  {
    id: 9, type: 'supermarket', name: 'Супермаркет Carrefour',
    lat: 38.5590, lng: 68.7850,
    address: 'ТЦ Dushanbe City, ул. Айни',
    rating: 4.3, reviews_count: 671,
    desc: 'Крупнейший международный супермаркет в Душанбе. Огромный выбор продуктов питания, бытовой химии и товаров для дома.',
    phone: '+992 37 223-5500',
    hours: '09:00 – 23:00',
    photos: [
      'https://images.unsplash.com/photo-1506617564039-2f3b650b7010?w=800',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800'
    ],
    prices: [
      { item: 'Хлеб (нарезной)', price: '6 TJS' },
      { item: 'Молоко 1л', price: '10 TJS' },
      { item: 'Яйца (10 шт)', price: '18 TJS' },
      { item: 'Курица (1 кг)', price: '28 TJS' },
      { item: 'Рис (1 кг)', price: '12 TJS' }
    ],
    reviews: [
      { name: 'Michael S.', flag: '🇺🇸', stars: 4, text: 'Great supermarket, everything you need. Clean and organized.' },
      { name: 'Татьяна Б.', flag: '🇷🇺', stars: 4, text: 'Хороший выбор, приятные цены, всё очень чисто.' }
    ]
  },

  // ── PARKS ───────────────────────────────────────────────
  {
    id: 10, type: 'park', name: 'Парк Рудаки',
    lat: 38.5630, lng: 68.7750,
    address: 'пр. Рудаки, Душанбе',
    rating: 4.7, reviews_count: 1240,
    desc: 'Главный парк города, названный в честь великого таджикского поэта. Красивые аллеи, фонтаны и скульптуры.',
    phone: '',
    hours: 'Круглосуточно',
    photos: [
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800'
    ],
    prices: [
      { item: 'Вход', price: 'Бесплатно' },
      { item: 'Аттракционы', price: '5–15 TJS' },
      { item: 'Аренда велосипеда', price: '20 TJS/час' }
    ],
    reviews: [
      { name: 'Yuki T.', flag: '🇯🇵', stars: 5, text: 'Beautiful park in the heart of Dushanbe. Perfect for evening walks!' },
      { name: 'Комил Н.', flag: '🇹🇯', stars: 5, text: 'Прекрасное место для отдыха всей семьёй!' }
    ]
  },
  {
    id: 11, type: 'park', name: 'Национальный парк Таджикистана',
    lat: 38.4800, lng: 69.0000,
    address: 'Национальный парк, Таджикистан',
    rating: 4.9, reviews_count: 567,
    desc: 'Объект всемирного наследия ЮНЕСКО. Включает горы Памир, ледники и уникальную флору и фауну.',
    phone: '+992 37 221-0000',
    hours: '08:00 – 18:00',
    photos: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800'
    ],
    prices: [
      { item: 'Входной билет', price: '20 TJS' },
      { item: 'Экскурсия (группа)', price: '150 TJS' },
      { item: 'Трекинг-маршрут', price: '50 TJS' }
    ],
    reviews: [
      { name: 'Franz H.', flag: '🇦🇹', stars: 5, text: 'Absolutely breathtaking! One of the most beautiful places on Earth.' },
      { name: 'Sofia R.', flag: '🇮🇹', stars: 5, text: 'Incredibile! Le montagne più belle che abbia mai visto.' }
    ]
  },

  // ── ATTRACTIONS ─────────────────────────────────────────
  {
    id: 12, type: 'attraction', name: 'Музей Национальных древностей',
    lat: 38.5618, lng: 68.7700,
    address: 'ул. Айни 14, Душанбе',
    rating: 4.6, reviews_count: 389,
    desc: 'Крупнейший музей Таджикистана. Здесь хранится знаменитая статуя лежащего Будды длиной 13 метров и тысячи экспонатов.',
    phone: '+992 37 221-3600',
    hours: '10:00 – 18:00 (Пн-выходной)',
    photos: [
      'https://images.unsplash.com/photo-1565060169194-19fabf63012c?w=800',
      'https://images.unsplash.com/photo-1551966775-a4ddc8df052b?w=800'
    ],
    prices: [
      { item: 'Взрослый билет', price: '15 TJS' },
      { item: 'Детский билет', price: '8 TJS' },
      { item: 'Фотосъёмка', price: '10 TJS' },
      { item: 'Экскурсия', price: '50 TJS' }
    ],
    reviews: [
      { name: 'Rebecca M.', flag: '🇨🇦', stars: 5, text: 'Incredible museum! The Buddha statue is absolutely magnificent.' },
      { name: 'Хасан А.', flag: '🇹🇯', stars: 5, text: 'Гордость нашей страны! Обязателен к посещению.' }
    ]
  },
  {
    id: 13, type: 'attraction', name: 'Проспект Рудаки',
    lat: 38.5610, lng: 68.7750,
    address: 'пр. Рудаки, Душанбе',
    rating: 4.8, reviews_count: 2100,
    desc: 'Главная улица Душанбе — «Таджикский Елисейские поля». Красивейшие здания, фонтаны, кафе и магазины.',
    phone: '',
    hours: 'Круглосуточно',
    photos: [
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800',
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800'
    ],
    prices: [
      { item: 'Вход', price: 'Бесплатно' }
    ],
    reviews: [
      { name: 'Hans M.', flag: '🇩🇪', stars: 5, text: 'Beautiful boulevard! Perfect for evening walks and people-watching.' },
      { name: 'Зарина А.', flag: '🇹🇯', stars: 5, text: 'Лучшее место для прогулок! Особенно красиво вечером.' }
    ]
  },
  {
    id: 14, type: 'attraction', name: 'Флагшток (Самый высокий в мире)',
    lat: 38.5580, lng: 68.7756,
    address: 'Центр Душанбе',
    rating: 4.5, reviews_count: 876,
    desc: 'Один из самых высоких флагштоков мира (165 метров). Национальный символ гордости Таджикистана. Занесён в Книгу рекордов Гиннесса.',
    phone: '',
    hours: 'Круглосуточно (снаружи)',
    photos: [
      'https://images.unsplash.com/photo-1467803738586-46b7eb7b16a1?w=800',
      'https://images.unsplash.com/photo-1551801841-ecad875a5142?w=800'
    ],
    prices: [
      { item: 'Осмотр снаружи', price: 'Бесплатно' },
      { item: 'Фотосессия', price: 'Бесплатно' }
    ],
    reviews: [
      { name: 'Tom H.', flag: '🇦🇺', stars: 5, text: 'Impressive! One of the world\'s tallest flagpoles. Must see!' },
      { name: 'Камила Р.', flag: '🇹🇯', stars: 5, text: 'Гордость всего Таджикистана!' }
    ]
  },

  // ── SCHOOLS ─────────────────────────────────────────────
  {
    id: 15, type: 'school', name: 'Таджикский Национальный Университет',
    lat: 38.5596, lng: 68.7847,
    address: 'пр. Рудаки 17, Душанбе',
    rating: 4.3, reviews_count: 234,
    desc: 'Крупнейший университет Таджикистана. Основан в 1948 году. Обучает более 30 000 студентов по всем направлениям.',
    phone: '+992 37 221-0043',
    hours: '08:00 – 17:00',
    photos: [
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800'
    ],
    prices: [
      { item: 'Бакалавриат', price: 'от 1500 USD/год' },
      { item: 'Магистратура', price: 'от 2000 USD/год' }
    ],
    reviews: [
      { name: 'Фируз Д.', flag: '🇹🇯', stars: 4, text: 'Хороший университет с богатой историей и традициями.' }
    ]
  }
];

// Make globally accessible
window.PLACES = PLACES;
