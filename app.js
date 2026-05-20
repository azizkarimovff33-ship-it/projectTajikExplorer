// ═══════════════════════════════════════════════════════════
//  TAJEXPLORE — Main Application
// ═══════════════════════════════════════════════════════════

let map, routeMap, directionsService, directionsRenderer;
let markers = [], userMarker = null;
let currentFilter = 'all';
let currentPlace = null;
let transportMode = 'WALKING';
let userPosition = null;
let mapInitialized = false;

const TYPE_COLORS = {
  restaurant:   { bg: '#FF6B6B', icon: '🍽️' },
  hotel:        { bg: '#4ECDC4', icon: '🏨' },
  shop:         { bg: '#FFE66D', icon: '🛍️' },
  park:         { bg: '#A8E6CF', icon: '🌳' },
  school:       { bg: '#C39BD3', icon: '🎓' },
  supermarket:  { bg: '#F0A500', icon: '🏪' },
  attraction:   { bg: '#85C1E9', icon: '🏛️' }
};

// ── SPLASH SCREEN ──────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash');
    if (splash) {
      splash.style.opacity = '0';
      splash.style.transform = 'scale(1.05)';
      setTimeout(() => splash.style.display = 'none', 600);
    }
  }, 2200);
  renderPlacesGrid();
});

// ── GOOGLE MAPS INIT ───────────────────────────────────────
function initMap() {
  mapInitialized = true;

  // Main map
  map = new google.maps.Map(document.getElementById('map'), {
    center: { lat: 38.5598, lng: 68.7738 },
    zoom: 13,
    mapTypeId: 'roadmap',
    styles: darkMapStyle(),
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: true,
    fullscreenControl: true,
    gestureHandling: 'greedy'
  });

  // Route map
  routeMap = new google.maps.Map(document.getElementById('route-map'), {
    center: { lat: 38.5598, lng: 68.7738 },
    zoom: 13,
    styles: darkMapStyle(),
    mapTypeControl: false,
    gestureHandling: 'greedy'
  });

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer({
    map: routeMap,
    suppressMarkers: false,
    polylineOptions: { strokeColor: '#00D4FF', strokeWeight: 5, strokeOpacity: 0.9 }
  });

  addAllMarkers();
}

function darkMapStyle() {
  return [
    { elementType: 'geometry', stylers: [{ color: '#1a1f2e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#1a1f2e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#8a9bb0' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#2c3e50' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#3d5a73' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0d47a1' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1b3a2c' }] },
    { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
    { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#d4a843' }] },
    { featureType: 'transit', stylers: [{ color: '#2d4a6e' }] }
  ];
}

// ── MARKERS ────────────────────────────────────────────────
function addAllMarkers() {
  PLACES.forEach(place => addMarker(place));
}

function addMarker(place) {
  const cfg = TYPE_COLORS[place.type] || { bg: '#aaa', icon: '📍' };

  const svgIcon = `
    <svg width="44" height="54" viewBox="0 0 44 54" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="rgba(0,0,0,0.5)"/>
        </filter>
      </defs>
      <path d="M22 0C10 0 0 10 0 22C0 36 22 54 22 54C22 54 44 36 44 22C44 10 34 0 22 0Z"
            fill="${cfg.bg}" filter="url(#shadow)"/>
      <circle cx="22" cy="22" r="14" fill="white" opacity="0.95"/>
      <text x="22" y="27" text-anchor="middle" font-size="14">${cfg.icon}</text>
    </svg>
  `;

  const marker = new google.maps.Marker({
    position: { lat: place.lat, lng: place.lng },
    map: map,
    title: place.name,
    icon: {
      url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgIcon),
      scaledSize: new google.maps.Size(44, 54),
      anchor: new google.maps.Point(22, 54)
    },
    animation: google.maps.Animation.DROP,
    placeData: place
  });

  const infoWindow = new google.maps.InfoWindow({
    content: `
      <div style="background:#1a1f2e;color:#fff;padding:12px 16px;border-radius:10px;min-width:180px;font-family:'Exo 2',sans-serif;">
        <div style="font-size:1.2em;margin-bottom:4px;">${cfg.icon} <strong>${place.name}</strong></div>
        <div style="color:#aaa;font-size:0.85em;">${place.address}</div>
        <div style="margin-top:6px;">
          <span style="color:#FFD700">${'★'.repeat(Math.round(place.rating))}</span>
          <span style="color:#aaa;font-size:0.8em;"> ${place.rating} (${place.reviews_count})</span>
        </div>
        <button onclick="openPlace(${place.id})" style="
          margin-top:10px;width:100%;padding:7px;
          background:linear-gradient(135deg,#00D4FF,#7B2FBE);
          border:none;border-radius:8px;color:white;
          cursor:pointer;font-size:0.85em;font-weight:600;
        ">Подробнее →</button>
      </div>
    `
  });

  marker.addListener('click', () => {
    infoWindow.open(map, marker);
    setTimeout(() => openPlace(place.id), 400);
  });

  markers.push({ marker, place });
}

// ── FILTER ─────────────────────────────────────────────────
function filterMap(type) {
  currentFilter = type;
  markers.forEach(({ marker, place }) => {
    marker.setVisible(type === 'all' || place.type === type);
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.type === type);
  });
}

// ── SECTIONS ───────────────────────────────────────────────
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('section-' + name).classList.add('active');
  document.querySelector(`[data-section="${name}"]`).classList.add('active');
}

// ── SETTINGS TOGGLE ────────────────────────────────────────
function toggleSettings() {
  document.getElementById('settings-panel').classList.toggle('hidden');
}

// ── GEOLOCATION ────────────────────────────────────────────
function getUserLocation() {
  if (!navigator.geolocation) {
    showNotification('⚠️ ' + t('error_geo'), 3000);
    return;
  }
  showNotification('📡 Определяем геолокацию...', 2000);
  navigator.geolocation.getCurrentPosition(pos => {
    userPosition = { lat: pos.coords.latitude, lng: pos.coords.longitude };
    if (map) {
      map.panTo(userPosition);
      map.setZoom(15);
      if (userMarker) userMarker.setMap(null);
      userMarker = new google.maps.Marker({
        position: userPosition,
        map: map,
        title: 'Ваше местоположение',
        icon: {
          path: google.maps.SymbolPath.CIRCLE,
          scale: 14,
          fillColor: '#00D4FF',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 3
        },
        animation: google.maps.Animation.BOUNCE,
        zIndex: 999
      });
      setTimeout(() => userMarker.setAnimation(null), 2100);
      showNotification('📍 Геолокация определена!', 2000);
    }
  }, () => {
    showNotification('⚠️ Не удалось определить геолокацию', 3000);
  });
}

function showNearby() {
  if (!userPosition) {
    getUserLocation();
    showNotification('📡 Сначала определите геолокацию', 2500);
    return;
  }
  // Sort by distance
  const sorted = [...PLACES].map(p => {
    const d = getDistance(userPosition.lat, userPosition.lng, p.lat, p.lng);
    return { ...p, distance: d };
  }).sort((a, b) => a.distance - b.distance).slice(0, 6);

  showSection('places');
  renderPlacesGrid(sorted);
  showNotification(`📍 Показаны ${sorted.length} ближайших мест`, 2000);
  document.getElementById('settings-panel').classList.add('hidden');
}

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

// ── PLACES GRID ────────────────────────────────────────────
function renderPlacesGrid(places) {
  const grid = document.getElementById('places-grid');
  if (!grid) return;
  const list = places || PLACES;
  grid.innerHTML = list.map(p => {
    const cfg = TYPE_COLORS[p.type] || { bg: '#aaa', icon: '📍' };
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
    const distText = p.distance !== undefined ? `<span class="place-dist">${p.distance.toFixed(1)} km</span>` : '';
    return `
      <div class="place-card" onclick="openPlace(${p.id})">
        <div class="place-img" style="background:url('${p.photos[0]}') center/cover no-repeat,${cfg.bg}">
          <div class="place-badge" style="background:${cfg.bg}">${cfg.icon} ${t('type_' + p.type) || p.type}</div>
          ${distText}
        </div>
        <div class="place-body">
          <h3>${p.name}</h3>
          <p class="place-addr">${p.address}</p>
          <div class="place-meta">
            <span class="place-stars">${stars}</span>
            <span class="place-rev">${p.rating} (${p.reviews_count})</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// ── MODAL ──────────────────────────────────────────────────
function openPlace(id) {
  const place = PLACES.find(p => p.id === id);
  if (!place) return;
  currentPlace = place;
  const cfg = TYPE_COLORS[place.type] || { bg: '#aaa', icon: '📍' };

  document.getElementById('modal-title').textContent = place.name;
  document.getElementById('modal-address').textContent = '📍 ' + place.address;
  document.getElementById('modal-badge').textContent = cfg.icon + ' ' + (t('type_' + place.type) || place.type);
  document.getElementById('modal-badge').style.background = cfg.bg;
  document.getElementById('modal-desc').textContent = place.desc;

  const stars = Array.from({length:5}, (_,i) =>
    `<i class="fas fa-star" style="color:${i < Math.round(place.rating) ? '#FFD700' : '#444'}"></i>`
  ).join('');
  document.getElementById('modal-rating').innerHTML = stars + ` <span style="color:#aaa;font-size:0.85em">${place.rating} · ${place.reviews_count} ${t('reviews_count')}</span>`;

  // Gallery
  const gal = document.getElementById('modal-gallery');
  gal.innerHTML = place.photos.map((ph, i) =>
    `<img src="${ph}" alt="фото ${i+1}" onclick="this.parentElement.querySelectorAll('img').forEach(x=>x.classList.remove('active'));this.classList.add('active');" class="${i===0?'active':''}" loading="lazy"/>`
  ).join('');

  // Details
  document.getElementById('modal-details').innerHTML = `
    <div class="detail-item"><i class="fas fa-phone"></i> ${place.phone || 'Не указан'}</div>
    <div class="detail-item"><i class="fas fa-clock"></i> ${place.hours}</div>
  `;

  // Prices
  document.getElementById('modal-prices').innerHTML = place.prices.map(pr =>
    `<div class="price-item"><span>${pr.item}</span><strong>${pr.price}</strong></div>`
  ).join('');

  // Reviews
  document.getElementById('modal-reviews').innerHTML = place.reviews.map(rv =>
    `<div class="review-item">
      <div class="review-head">
        <span class="review-flag">${rv.flag}</span>
        <strong>${rv.name}</strong>
        <span class="review-stars">${'★'.repeat(rv.stars)}</span>
      </div>
      <p>${rv.text}</p>
    </div>`
  ).join('');

  // Show tab info by default
  showTab('info');
  document.getElementById('place-modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('place-modal').classList.add('hidden');
  document.body.style.overflow = '';
}

function showTab(name) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  event.target.classList.add('active');
}

function routeToPlace() {
  if (!currentPlace) return;
  closeModal();
  showSection('route');
  document.getElementById('route-to').value = currentPlace.name + ', ' + currentPlace.address;
}

function askAiAboutPlace() {
  if (!currentPlace) return;
  closeModal();
  showSection('chat');
  const q = `Расскажи подробнее о ${currentPlace.name}: цены, рекомендации, что лучше попробовать или посмотреть.`;
  document.getElementById('chat-input').value = q;
  sendMessage();
}

// ── SEARCH ─────────────────────────────────────────────────
function searchPlaces(query) {
  const box = document.getElementById('search-results');
  if (!query.trim()) { box.classList.add('hidden'); return; }
  const q = query.toLowerCase();
  const results = PLACES.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.address.toLowerCase().includes(q) ||
    p.type.includes(q) ||
    p.desc.toLowerCase().includes(q)
  ).slice(0, 8);

  if (results.length === 0) {
    box.innerHTML = `<div class="search-empty">${t('no_results')}</div>`;
  } else {
    const cfg = results.map(p => TYPE_COLORS[p.type] || { bg:'#aaa', icon:'📍' });
    box.innerHTML = results.map((p, i) => `
      <div class="search-item" onclick="selectSearchResult(${p.id})">
        <span class="si-icon">${cfg[i].icon}</span>
        <div>
          <div class="si-name">${p.name}</div>
          <div class="si-addr">${p.address}</div>
        </div>
        <span class="si-rating">⭐ ${p.rating}</span>
      </div>
    `).join('');
  }
  box.classList.remove('hidden');
}

function selectSearchResult(id) {
  clearSearch();
  const place = PLACES.find(p => p.id === id);
  if (place && map) {
    showSection('map');
    map.panTo({ lat: place.lat, lng: place.lng });
    map.setZoom(16);
    setTimeout(() => openPlace(id), 400);
  }
}

function clearSearch() {
  document.getElementById('search-input').value = '';
  document.getElementById('search-results').classList.add('hidden');
}

document.addEventListener('click', e => {
  if (!e.target.closest('#search-bar')) clearSearch();
});

// ── ROUTING ────────────────────────────────────────────────
function setTransport(mode, btn) {
  transportMode = mode;
  document.querySelectorAll('.transport-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function buildRoute() {
  const from = document.getElementById('route-from').value.trim();
  const to = document.getElementById('route-to').value.trim();
  if (!from || !to) {
    showNotification('⚠️ ' + t('route_error'), 2500);
    return;
  }
  if (!directionsService) {
    showNotification('⚠️ Карта ещё загружается...', 2000);
    return;
  }

  const geocoder = new google.maps.Geocoder();
  const resolveLocation = (input) => {
    // Check if it matches a known place name
    const found = PLACES.find(p => input.toLowerCase().includes(p.name.toLowerCase()));
    if (found) return Promise.resolve({ lat: found.lat, lng: found.lng });
    return new Promise((res, rej) => {
      geocoder.geocode({ address: input + ', Tajikistan' }, (results, status) => {
        if (status === 'OK') res(results[0].geometry.location);
        else rej(status);
      });
    });
  };

  showNotification('🗺️ Строим маршрут...', 2000);

  Promise.all([resolveLocation(from), resolveLocation(to)]).then(([origin, destination]) => {
    directionsService.route({
      origin,
      destination,
      travelMode: google.maps.TravelMode[transportMode],
      provideRouteAlternatives: true
    }, (result, status) => {
      if (status === 'OK') {
        directionsRenderer.setDirections(result);
        const leg = result.routes[0].legs[0];
        const infoDiv = document.getElementById('route-info');
        infoDiv.innerHTML = `
          <div class="ri-item"><i class="fas fa-road"></i><span>${t('route_distance')}:</span><strong>${leg.distance.text}</strong></div>
          <div class="ri-item"><i class="fas fa-clock"></i><span>${t('route_time')}:</span><strong>${leg.duration.text}</strong></div>
          <div class="ri-item"><i class="fas fa-map-marker-alt"></i><span>От:</span><strong>${leg.start_address.split(',')[0]}</strong></div>
          <div class="ri-item"><i class="fas fa-flag-checkered"></i><span>До:</span><strong>${leg.end_address.split(',')[0]}</strong></div>
        `;
        infoDiv.classList.remove('hidden');
        showNotification('✅ ' + t('route_success'), 2000);
      } else {
        showNotification('⚠️ Не удалось построить маршрут. Попробуйте другой адрес.', 3000);
      }
    });
  }).catch(() => {
    showNotification('⚠️ Адрес не найден', 2500);
  });
}

// ── AI CHAT ────────────────────────────────────────────────
const SYSTEM_PROMPT = `Ты TajBot — умный AI-гид по Таджикистану. 
Ты знаешь всё о Таджикистане: рестораны, отели, магазины, достопримечательности, культуру, традиции, цены, маршруты, природу.
Данные о местах (для справки):
${JSON.stringify(PLACES.map(p => ({ name: p.name, type: p.type, address: p.address, rating: p.rating, desc: p.desc })), null, 2)}

Отвечай кратко, дружелюбно, с эмодзи. Давай практичные советы. Если спрашивают на другом языке — отвечай на том же языке.`;

let chatHistory = [];

async function sendMessage() {
  const input = document.getElementById('chat-input');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';

  appendMessage('user', text);
  chatHistory.push({ role: 'user', content: text });

  // Thinking indicator
  const thinkId = 'think-' + Date.now();
  appendMessage('bot', `<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>`, thinkId);

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${window.OPENROUTER_API_KEY}`,
        'HTTP-Referer': window.location.href,
        'X-Title': 'TajExplore'
      },
      body: JSON.stringify({
        model: 'openai/gpt-3.5-turbo',
        max_tokens: 600,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...chatHistory.slice(-10)
        ]
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || 'Извините, не могу ответить прямо сейчас. Попробуйте позже.';
    chatHistory.push({ role: 'assistant', content: reply });
    updateMessage(thinkId, reply);
  } catch (err) {
    updateMessage(thinkId, '⚠️ Ошибка соединения. Проверьте интернет и попробуйте снова.');
  }
}

function sendSuggestion(btn) {
  document.getElementById('chat-input').value = btn.textContent.trim();
  sendMessage();
}

function appendMessage(role, html, id) {
  const msgs = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${role}`;
  if (id) div.id = id;
  div.innerHTML = `
    ${role === 'bot' ? '<div class="msg-avatar"><i class="fas fa-robot"></i></div>' : ''}
    <div class="msg-bubble">${html}</div>
    ${role === 'user' ? '<div class="msg-avatar user-av"><i class="fas fa-user"></i></div>' : ''}
  `;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function updateMessage(id, text) {
  const el = document.getElementById(id);
  if (el) {
    el.querySelector('.msg-bubble').textContent = text;
  }
}

// ── NOTIFICATION ───────────────────────────────────────────
function showNotification(msg, duration = 2500) {
  const n = document.getElementById('notification');
  n.textContent = msg;
  n.classList.remove('hidden');
  n.classList.add('show');
  setTimeout(() => {
    n.classList.remove('show');
    setTimeout(() => n.classList.add('hidden'), 400);
  }, duration);
}

// ── GLOBAL EXPORTS ─────────────────────────────────────────
window.initMap = initMap;
window.showSection = showSection;
window.toggleSettings = toggleSettings;
window.filterMap = filterMap;
window.getUserLocation = getUserLocation;
window.showNearby = showNearby;
window.openPlace = openPlace;
window.closeModal = closeModal;
window.showTab = showTab;
window.routeToPlace = routeToPlace;
window.askAiAboutPlace = askAiAboutPlace;
window.searchPlaces = searchPlaces;
window.clearSearch = clearSearch;
window.selectSearchResult = selectSearchResult;
window.setTransport = setTransport;
window.buildRoute = buildRoute;
window.sendMessage = sendMessage;
window.sendSuggestion = sendSuggestion;
window.renderPlacesGrid = renderPlacesGrid;
