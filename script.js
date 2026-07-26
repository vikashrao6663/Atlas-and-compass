const translations = {
  en: { dir:"ltr", app_title:"Atlas & Compass", app_tagline:"World Tourist Explorer",
    name_label:"Name", email_label:"Email", pass_label:"Password", login_btn:"Enter",
    switch_text_login:"New here?", switch_btn_login:"Create an account",
    switch_text_signup:"Already have an account?", switch_btn_signup:"Log in",
    guest:"Continue as guest →", greeting:"Welcome, {name}", logout:"Log out",
    search_eyebrow:"Type any place on Earth", search_placeholder:"City, landmark, village, address…",
    search_btn:"Explore", radius_label:"Radius", sort_distance:"Nearest first", sort_name:"A–Z",
    tab_explore:"Explore", tab_favorites:"Favorites", empty_explore:"Search a place above to discover nearby tourist attractions.",
    footer:"Place & attraction data © OpenStreetMap contributors (Nominatim & Overpass API). Distances are approximate.",
    loading:"Locating place…", loading_attractions:"Finding tourist spots nearby…",
    no_results:"No tourist attractions found in this radius — try widening it.",
    error_place:"Couldn't find that place. Try a different spelling.",
    error_generic:"Something went wrong. Please try again.",
    fav_empty:"No favorites yet. Tap ♡ on any place to save it here.",
    view_map:"View on map", directions:"Directions", save:"Save", saved:"Saved",
    login_error:"Please enter a name, email and password.",
  },
  hi: { dir:"ltr", app_title:"एटलस एंड कम्पास", app_tagline:"विश्व पर्यटन खोजकर्ता",
    name_label:"नाम", email_label:"ईमेल", pass_label:"पासवर्ड", login_btn:"प्रवेश करें",
    switch_text_login:"नए हैं?", switch_btn_login:"खाता बनाएं",
    switch_text_signup:"पहले से खाता है?", switch_btn_signup:"लॉग इन करें",
    guest:"गेस्ट के रूप में जारी रखें →", greeting:"स्वागत है, {name}", logout:"लॉग आउट",
    search_eyebrow:"धरती पर कोई भी जगह टाइप करें", search_placeholder:"शहर, स्थान, गाँव, पता…",
    search_btn:"खोजें", radius_label:"दायरा", sort_distance:"निकटतम पहले", sort_name:"ए–ज़ेड",
    tab_explore:"खोजें", tab_favorites:"पसंदीदा", empty_explore:"आस-पास के पर्यटन स्थल खोजने के लिए ऊपर कोई स्थान खोजें।",
    footer:"स्थान डेटा © OpenStreetMap योगदानकर्ता। दूरी अनुमानित है।",
    loading:"स्थान खोजा जा रहा है…", loading_attractions:"पास के पर्यटन स्थल खोजे जा रहे हैं…",
    no_results:"इस दायरे में कोई पर्यटन स्थल नहीं मिला — दायरा बढ़ाएं।",
    error_place:"यह स्थान नहीं मिला। दूसरी वर्तनी आज़माएं।",
    error_generic:"कुछ गलत हो गया। फिर से कोशिश करें।",
    fav_empty:"अभी कोई पसंदीदा नहीं। सेव करने के लिए ♡ दबाएं।",
    view_map:"मानचित्र पर देखें", directions:"दिशा-निर्देश", save:"सेव करें", saved:"सेव हो गया",
    login_error:"कृपया नाम, ईमेल और पासवर्ड दर्ज करें।",
  },
  es: { dir:"ltr", app_title:"Atlas y Brújula", app_tagline:"Explorador Turístico Mundial",
    name_label:"Nombre", email_label:"Correo", pass_label:"Contraseña", login_btn:"Entrar",
    switch_text_login:"¿Nuevo aquí?", switch_btn_login:"Crear cuenta",
    switch_text_signup:"¿Ya tienes cuenta?", switch_btn_signup:"Iniciar sesión",
    guest:"Continuar como invitado →", greeting:"Bienvenido, {name}", logout:"Cerrar sesión",
    search_eyebrow:"Escribe cualquier lugar del mundo", search_placeholder:"Ciudad, monumento, pueblo, dirección…",
    search_btn:"Explorar", radius_label:"Radio", sort_distance:"Más cercano primero", sort_name:"A–Z",
    tab_explore:"Explorar", tab_favorites:"Favoritos", empty_explore:"Busca un lugar arriba para descubrir atracciones cercanas.",
    footer:"Datos © colaboradores de OpenStreetMap. Las distancias son aproximadas.",
    loading:"Localizando lugar…", loading_attractions:"Buscando atracciones cercanas…",
    no_results:"No se encontraron atracciones en este radio — amplíalo.",
    error_place:"No se encontró ese lugar. Prueba otra ortografía.",
    error_generic:"Algo salió mal. Intenta de nuevo.",
    fav_empty:"Sin favoritos aún. Toca ♡ para guardar un lugar.",
    view_map:"Ver en el mapa", directions:"Cómo llegar", save:"Guardar", saved:"Guardado",
    login_error:"Ingresa nombre, correo y contraseña.",
  },
  fr: { dir:"ltr", app_title:"Atlas & Boussole", app_tagline:"Explorateur Touristique Mondial",
    name_label:"Nom", email_label:"E-mail", pass_label:"Mot de passe", login_btn:"Entrer",
    switch_text_login:"Nouveau ici ?", switch_btn_login:"Créer un compte",
    switch_text_signup:"Déjà un compte ?", switch_btn_signup:"Se connecter",
    guest:"Continuer en invité →", greeting:"Bienvenue, {name}", logout:"Déconnexion",
    search_eyebrow:"Tapez n'importe quel lieu au monde", search_placeholder:"Ville, monument, village, adresse…",
    search_btn:"Explorer", radius_label:"Rayon", sort_distance:"Plus proche d'abord", sort_name:"A–Z",
    tab_explore:"Explorer", tab_favorites:"Favoris", empty_explore:"Recherchez un lieu ci-dessus pour découvrir les attractions proches.",
    footer:"Données © contributeurs OpenStreetMap. Distances approximatives.",
    loading:"Localisation du lieu…", loading_attractions:"Recherche d'attractions à proximité…",
    no_results:"Aucune attraction trouvée dans ce rayon — élargissez-le.",
    error_place:"Lieu introuvable. Essayez une autre orthographe.",
    error_generic:"Une erreur est survenue. Réessayez.",
    fav_empty:"Aucun favori. Appuyez sur ♡ pour enregistrer un lieu.",
    view_map:"Voir sur la carte", directions:"Itinéraire", save:"Enregistrer", saved:"Enregistré",
    login_error:"Veuillez entrer nom, e-mail et mot de passe.",
  },
  de: { dir:"ltr", app_title:"Atlas & Kompass", app_tagline:"Weltweiter Reiseführer",
    name_label:"Name", email_label:"E-Mail", pass_label:"Passwort", login_btn:"Eintreten",
    switch_text_login:"Neu hier?", switch_btn_login:"Konto erstellen",
    switch_text_signup:"Schon ein Konto?", switch_btn_signup:"Anmelden",
    guest:"Als Gast fortfahren →", greeting:"Willkommen, {name}", logout:"Abmelden",
    search_eyebrow:"Gib einen beliebigen Ort ein", search_placeholder:"Stadt, Sehenswürdigkeit, Dorf, Adresse…",
    search_btn:"Erkunden", radius_label:"Radius", sort_distance:"Nächstes zuerst", sort_name:"A–Z",
    tab_explore:"Erkunden", tab_favorites:"Favoriten", empty_explore:"Suche oben einen Ort, um Attraktionen in der Nähe zu finden.",
    footer:"Daten © OpenStreetMap-Mitwirkende. Entfernungen sind ungefähr.",
    loading:"Ort wird gesucht…", loading_attractions:"Attraktionen in der Nähe werden gesucht…",
    no_results:"Keine Attraktionen in diesem Radius gefunden — vergrößern Sie ihn.",
    error_place:"Ort nicht gefunden. Andere Schreibweise versuchen.",
    error_generic:"Etwas ist schiefgelaufen. Bitte erneut versuchen.",
    fav_empty:"Noch keine Favoriten. Tippe auf ♡, um einen Ort zu speichern.",
    view_map:"Auf Karte ansehen", directions:"Route", save:"Speichern", saved:"Gespeichert",
    login_error:"Bitte Name, E-Mail und Passwort eingeben.",
  },
  ja: { dir:"ltr", app_title:"アトラス＆コンパス", app_tagline:"世界観光エクスプローラー",
    name_label:"名前", email_label:"メール", pass_label:"パスワード", login_btn:"入る",
    switch_text_login:"はじめてですか？", switch_btn_login:"アカウント作成",
    switch_text_signup:"アカウントをお持ちですか？", switch_btn_signup:"ログイン",
    guest:"ゲストとして続ける →", greeting:"ようこそ、{name}さん", logout:"ログアウト",
    search_eyebrow:"世界のどこでも入力してください", search_placeholder:"都市、名所、村、住所…",
    search_btn:"探す", radius_label:"半径", sort_distance:"近い順", sort_name:"A–Z",
    tab_explore:"探す", tab_favorites:"お気に入り", empty_explore:"上で場所を検索して近くの観光地を見つけましょう。",
    footer:"データ © OpenStreetMap 提供者。距離は概算です。",
    loading:"場所を検索中…", loading_attractions:"近くの観光スポットを検索中…",
    no_results:"この範囲に観光地が見つかりません。範囲を広げてください。",
    error_place:"その場所が見つかりません。別の綴りをお試しください。",
    error_generic:"問題が発生しました。もう一度お試しください。",
    fav_empty:"お気に入りはまだありません。♡をタップして保存してください。",
    view_map:"地図で見る", directions:"経路", save:"保存", saved:"保存済み",
    login_error:"名前、メール、パスワードを入力してください。",
  },
  zh: { dir:"ltr", app_title:"地图与指南针", app_tagline:"世界旅游探索者",
    name_label:"姓名", email_label:"邮箱", pass_label:"密码", login_btn:"进入",
    switch_text_login:"新用户？", switch_btn_login:"创建账户",
    switch_text_signup:"已有账户？", switch_btn_signup:"登录",
    guest:"以访客身份继续 →", greeting:"欢迎，{name}", logout:"退出登录",
    search_eyebrow:"输入世界上任何地方", search_placeholder:"城市、地标、村庄、地址…",
    search_btn:"探索", radius_label:"半径", sort_distance:"最近优先", sort_name:"A–Z",
    tab_explore:"探索", tab_favorites:"收藏", empty_explore:"在上方搜索一个地点以发现附近的旅游景点。",
    footer:"数据 © OpenStreetMap 贡献者。距离为近似值。",
    loading:"正在定位地点…", loading_attractions:"正在查找附近景点…",
    no_results:"此范围内未找到景点 — 请扩大范围。",
    error_place:"未找到该地点，请尝试其他拼写。",
    error_generic:"出错了，请重试。",
    fav_empty:"暂无收藏。点击 ♡ 保存地点。",
    view_map:"在地图上查看", directions:"路线", save:"保存", saved:"已保存",
    login_error:"请输入姓名、邮箱和密码。",
  },
  ar: { dir:"rtl", app_title:"أطلس وبوصلة", app_tagline:"مستكشف السياحة العالمي",
    name_label:"الاسم", email_label:"البريد الإلكتروني", pass_label:"كلمة المرور", login_btn:"دخول",
    switch_text_login:"جديد هنا؟", switch_btn_login:"إنشاء حساب",
    switch_text_signup:"لديك حساب بالفعل؟", switch_btn_signup:"تسجيل الدخول",
    guest:"المتابعة كضيف ←", greeting:"مرحباً، {name}", logout:"تسجيل الخروج",
    search_eyebrow:"اكتب أي مكان على وجه الأرض", search_placeholder:"مدينة، معلم، قرية، عنوان…",
    search_btn:"استكشف", radius_label:"نصف القطر", sort_distance:"الأقرب أولاً", sort_name:"أ-ي",
    tab_explore:"استكشاف", tab_favorites:"المفضلة", empty_explore:"ابحث عن مكان أعلاه لاكتشاف المعالم السياحية القريبة.",
    footer:"البيانات © مساهمو OpenStreetMap. المسافات تقريبية.",
    loading:"جارٍ تحديد الموقع…", loading_attractions:"جارٍ البحث عن معالم قريبة…",
    no_results:"لم يتم العثور على معالم في هذا النطاق — وسّع النطاق.",
    error_place:"لم يتم العثور على هذا المكان. جرّب تهجئة مختلفة.",
    error_generic:"حدث خطأ ما. حاول مرة أخرى.",
    fav_empty:"لا توجد مفضلات بعد. اضغط ♡ لحفظ مكان.",
    view_map:"عرض على الخريطة", directions:"الاتجاهات", save:"حفظ", saved:"تم الحفظ",
    login_error:"يرجى إدخال الاسم والبريد الإلكتروني وكلمة المرور.",
  },
  pt: { dir:"ltr", app_title:"Atlas & Bússola", app_tagline:"Explorador Turístico Mundial",
    name_label:"Nome", email_label:"E-mail", pass_label:"Senha", login_btn:"Entrar",
    switch_text_login:"Novo por aqui?", switch_btn_login:"Criar conta",
    switch_text_signup:"Já tem conta?", switch_btn_signup:"Entrar",
    guest:"Continuar como convidado →", greeting:"Bem-vindo, {name}", logout:"Sair",
    search_eyebrow:"Digite qualquer lugar do mundo", search_placeholder:"Cidade, ponto turístico, vila, endereço…",
    search_btn:"Explorar", radius_label:"Raio", sort_distance:"Mais próximo primeiro", sort_name:"A–Z",
    tab_explore:"Explorar", tab_favorites:"Favoritos", empty_explore:"Pesquise um lugar acima para descobrir atrações próximas.",
    footer:"Dados © colaboradores do OpenStreetMap. Distâncias são aproximadas.",
    loading:"Localizando lugar…", loading_attractions:"Procurando atrações próximas…",
    no_results:"Nenhuma atração encontrada neste raio — amplie-o.",
    error_place:"Lugar não encontrado. Tente outra grafia.",
    error_generic:"Algo deu errado. Tente novamente.",
    fav_empty:"Nenhum favorito ainda. Toque em ♡ para salvar.",
    view_map:"Ver no mapa", directions:"Direções", save:"Salvar", saved:"Salvo",
    login_error:"Informe nome, e-mail e senha.",
  },
  ru: { dir:"ltr", app_title:"Атлас и Компас", app_tagline:"Мировой гид для туристов",
    name_label:"Имя", email_label:"Эл. почта", pass_label:"Пароль", login_btn:"Войти",
    switch_text_login:"Впервые здесь?", switch_btn_login:"Создать аккаунт",
    switch_text_signup:"Уже есть аккаунт?", switch_btn_signup:"Войти",
    guest:"Продолжить как гость →", greeting:"Добро пожаловать, {name}", logout:"Выйти",
    search_eyebrow:"Введите любое место на Земле", search_placeholder:"Город, достопримечательность, деревня, адрес…",
    search_btn:"Исследовать", radius_label:"Радиус", sort_distance:"Сначала ближайшие", sort_name:"А–Я",
    tab_explore:"Исследовать", tab_favorites:"Избранное", empty_explore:"Найдите место выше, чтобы открыть ближайшие достопримечательности.",
    footer:"Данные © участники OpenStreetMap. Расстояния приблизительны.",
    loading:"Поиск места…", loading_attractions:"Поиск достопримечательностей поблизости…",
    no_results:"В этом радиусе достопримечательностей не найдено — увеличьте радиус.",
    error_place:"Место не найдено. Попробуйте другое написание.",
    error_generic:"Что-то пошло не так. Попробуйте снова.",
    fav_empty:"Пока нет избранного. Нажмите ♡, чтобы сохранить место.",
    view_map:"Показать на карте", directions:"Маршрут", save:"Сохранить", saved:"Сохранено",
    login_error:"Введите имя, почту и пароль.",
  }
};
const langNames = {en:"English",hi:"हिन्दी",es:"Español",fr:"Français",de:"Deutsch",ja:"日本語",zh:"中文",ar:"العربية",pt:"Português",ru:"Русский"};
let currentLang = "en";

/* ---------------- App state ---------------- */
let currentUser = null;      // {name, email}
let isSignupMode = false;
let map, markersLayer;
let currentPlaces = [];      // last fetched attractions
let favorites = [];          // in-memory favorites list
let radiusKm = 8;
let activeCategories = new Set(["all"]);
let sortMode = "distance";

const categoryDefs = [
  {key:"all", labelKey:null, label:"All"},
  {key:"museum", label:"Museums", overpass:"tourism=museum"},
  {key:"attraction", label:"Attractions", overpass:"tourism=attraction"},
  {key:"monument", label:"Monuments", overpass:"historic=monument"},
  {key:"viewpoint", label:"Viewpoints", overpass:"tourism=viewpoint"},
  {key:"nature", label:"Nature", overpass:"natural=peak"},
  {key:"religious", label:"Religious Sites", overpass:"amenity=place_of_worship"},
  {key:"castle", label:"Castles & Ruins", overpass:"historic=castle"},
  {key:"gallery", label:"Galleries", overpass:"tourism=gallery"},
];

/* ---------------- i18n helpers ---------------- */
function t(key){
  const d = translations[currentLang];
  return (d && d[key]) || translations.en[key] || key;
}
function applyTranslations(){
  const d = translations[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = d.dir;
  document.getElementById('t-app-title').textContent = t('app_title');
  document.getElementById('t-app-tagline').textContent = t('app_tagline');
  document.getElementById('t-name-label').textContent = t('name_label');
  document.getElementById('t-email-label').textContent = t('email_label');
  document.getElementById('t-pass-label').textContent = t('pass_label');
  document.getElementById('t-login-btn').textContent = t('login_btn');
  document.getElementById('switch-mode-btn').textContent = isSignupMode ? t('switch_btn_signup') : t('switch_btn_login');
  document.getElementById('t-switch-text').textContent = isSignupMode ? t('switch_text_signup') : t('switch_text_login');
  document.getElementById('guest-btn').textContent = t('guest');

  document.getElementById('t-app-title2').textContent = t('app_title');
  document.getElementById('t-app-tagline2').textContent = t('app_tagline');
  document.getElementById('t-logout').textContent = t('logout');
  document.getElementById('t-search-eyebrow').textContent = t('search_eyebrow');
  document.getElementById('place-input').placeholder = t('search_placeholder');
  document.getElementById('t-search-btn').textContent = t('search_btn');
  document.getElementById('t-radius-label').textContent = t('radius_label');
  document.getElementById('t-sort-distance').textContent = t('sort_distance');
  document.getElementById('t-sort-name').textContent = t('sort_name');
  document.getElementById('t-tab-explore').textContent = t('tab_explore');
  document.getElementById('t-tab-favorites').childNodes[0].textContent = t('tab_favorites') + ' ';
  document.getElementById('t-empty-explore').textContent = t('empty_explore');
  document.getElementById('t-footer').textContent = t('footer');

  if(currentUser){
    document.getElementById('user-greeting').textContent = t('greeting').replace('{name}', currentUser.name);
  }
  renderCategoryChips();
  if(currentPlaces.length) renderResults();
  else renderFavorites(); // keep favorites view in sync with language if active
}

function initLangSelect(){
  const sel = document.getElementById('lang-select');
  Object.keys(langNames).forEach(code=>{
    const opt = document.createElement('option');
    opt.value = code; opt.textContent = langNames[code];
    sel.appendChild(opt);
  });
  sel.value = currentLang;
  sel.addEventListener('change', ()=>{
    currentLang = sel.value;
    applyTranslations();
  });
}

/* ---------------- Theme ---------------- */
function initTheme(){
  const btn = document.getElementById('theme-toggle');
  btn.addEventListener('click', ()=>{
    const body = document.body;
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    btn.textContent = isDark ? '🌙' : '☀️';
  });
}

/* ---------------- Login ---------------- */
function initLogin(){
  const form = document.getElementById('login-form');
  const switchBtn = document.getElementById('switch-mode-btn');
  const guestBtn = document.getElementById('guest-btn');
  const errorBox = document.getElementById('login-error');

  switchBtn.addEventListener('click', ()=>{
    isSignupMode = !isSignupMode;
    applyTranslations();
  });

  guestBtn.addEventListener('click', ()=>{
    currentUser = {name:"Guest Explorer", email:""};
    enterApp();
  });

  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('login-name').value.trim();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-pass').value.trim();
    if(!name || !email || !pass){
      errorBox.textContent = t('login_error');
      errorBox.style.display = 'block';
      return;
    }
    errorBox.style.display = 'none';
    currentUser = {name, email};
    enterApp();
  });
}

function enterApp(){
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('app').style.display = 'block';
  document.getElementById('user-greeting').textContent = t('greeting').replace('{name}', currentUser.name);
  if(!map) initMap();
}

document.getElementById('logout-btn')?.addEventListener?.('click', ()=>{});
function initLogout(){
  document.getElementById('logout-btn').addEventListener('click', ()=>{
    currentUser = null;
    document.getElementById('app').style.display = 'none';
    document.getElementById('login-screen').style.display = 'flex';
    document.getElementById('login-form').reset();
  });
}

/* ---------------- Map ---------------- */
function initMap(){
  map = L.map('map').setView([20, 0], 2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19
  }).addTo(map);
  markersLayer = L.layerGroup().addTo(map);
}

/* ---------------- Geocoding (Nominatim) ---------------- */
let suggestTimer = null;
function initSearch(){
  const input = document.getElementById('place-input');
  const suggestBox = document.getElementById('suggestions');

  input.addEventListener('input', ()=>{
    clearTimeout(suggestTimer);
    const q = input.value.trim();
    if(q.length < 3){ suggestBox.style.display='none'; return; }
    suggestTimer = setTimeout(()=>fetchSuggestions(q), 400);
  });

  document.addEventListener('click', (e)=>{
    if(!suggestBox.contains(e.target) && e.target !== input){
      suggestBox.style.display = 'none';
    }
  });

  document.getElementById('search-btn').addEventListener('click', ()=>{
    const q = input.value.trim();
    if(q) geocodeAndSearch(q);
  });
  input.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
      suggestBox.style.display='none';
      const q = input.value.trim();
      if(q) geocodeAndSearch(q);
    }
  });

  document.getElementById('radius-slider').addEventListener('input', (e)=>{
    radiusKm = parseInt(e.target.value, 10);
    document.getElementById('radius-val').textContent = radiusKm + ' km';
  });
  document.getElementById('radius-slider').addEventListener('change', ()=>{
    if(lastCenter) fetchAttractions(lastCenter.lat, lastCenter.lon);
  });

  document.getElementById('sort-select').addEventListener('change', (e)=>{
    sortMode = e.target.value;
    renderResults();
  });
}

async function fetchSuggestions(q){
  const box = document.getElementById('suggestions');
  try{
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=6&addressdetails=1`;
    const res = await fetch(url, {headers:{'Accept-Language': currentLang}});
    const data = await res.json();
    if(!data.length){ box.style.display='none'; return; }
    box.innerHTML = '';
    data.forEach(place=>{
      const div = document.createElement('div');
      div.textContent = place.display_name;
      div.addEventListener('click', ()=>{
        document.getElementById('place-input').value = place.display_name;
        box.style.display = 'none';
        selectPlace(parseFloat(place.lat), parseFloat(place.lon), place.display_name);
      });
      box.appendChild(div);
    });
    box.style.display = 'block';
  }catch(err){
    box.style.display = 'none';
  }
}

let lastCenter = null;
async function geocodeAndSearch(query){
  showResultsStatus(t('loading'), true);
  try{
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
    const res = await fetch(url, {headers:{'Accept-Language': currentLang}});
    const data = await res.json();
    if(!data.length){
      showResultsStatus(t('error_place'), false);
      return;
    }
    selectPlace(parseFloat(data[0].lat), parseFloat(data[0].lon), data[0].display_name);
  }catch(err){
    showResultsStatus(t('error_generic'), false);
  }
}

function selectPlace(lat, lon, label){
  lastCenter = {lat, lon, label};
  map.setView([lat, lon], 13);
  markersLayer.clearLayers();
  const centerIcon = L.divIcon({
    className:'', html: '<div style="background:#C1622D;width:14px;height:14px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 2px #C1622D;"></div>',
    iconSize:[14,14], iconAnchor:[7,7]
  });
  L.marker([lat, lon], {icon: centerIcon}).addTo(markersLayer).bindPopup(label);
  fetchAttractions(lat, lon);
}

/* ---------------- Overpass (nearby attractions) ---------------- */
function haversine(lat1, lon1, lat2, lon2){
  const R = 6371;
  const dLat = (lat2-lat1) * Math.PI/180;
  const dLon = (lon2-lon1) * Math.PI/180;
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function buildOverpassQuery(lat, lon, radiusMeters){
  const filters = [
    'node["tourism"~"attraction|museum|viewpoint|gallery|artwork|zoo|theme_park|aquarium"]',
    'way["tourism"~"attraction|museum|viewpoint|gallery|artwork|zoo|theme_park|aquarium"]',
    'node["historic"~"monument|castle|ruins|memorial|archaeological_site|fort"]',
    'way["historic"~"monument|castle|ruins|memorial|archaeological_site|fort"]',
    'node["amenity"="place_of_worship"]',
    'node["natural"~"peak|waterfall"]',
  ];
  const clauses = filters.map(f=>`${f}(around:${radiusMeters},${lat},${lon});`).join('\n');
  return `[out:json][timeout:25];(${clauses});out center 60;`;
}

async function fetchAttractions(lat, lon){
  showResultsStatus(t('loading_attractions'), true);
  try{
    const query = buildOverpassQuery(lat, lon, radiusKm*1000);
    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method:'POST',
      body: 'data=' + encodeURIComponent(query)
    });
    const data = await res.json();
    const places = (data.elements || []).map(el=>{
      const elat = el.lat || (el.center && el.center.lat);
      const elon = el.lon || (el.center && el.center.lon);
      if(elat == null || elon == null) return null;
      const tags = el.tags || {};
      const name = tags.name || tags['name:en'] || null;
      if(!name) return null;
      let category = 'attraction';
      if(tags.tourism === 'museum') category='museum';
      else if(tags.tourism === 'viewpoint') category='viewpoint';
      else if(tags.tourism === 'gallery') category='gallery';
      else if(tags.historic === 'castle' || tags.historic==='ruins' || tags.historic==='fort') category='castle';
      else if(tags.historic) category='monument';
      else if(tags.amenity === 'place_of_worship') category='religious';
      else if(tags.natural) category='nature';
      return {
        id: el.type + el.id,
        name,
        category,
        lat: elat, lon: elon,
        distance: haversine(lat, lon, elat, elon),
        website: tags.website || tags['contact:website'] || null,
        wikipedia: tags.wikipedia || null,
      };
    }).filter(Boolean);

    // de-dupe by name+rounded coords
    const seen = new Set();
    currentPlaces = places.filter(p=>{
      const key = p.name + '_' + p.lat.toFixed(3) + '_' + p.lon.toFixed(3);
      if(seen.has(key)) return false;
      seen.add(key);
      return true;
    });

    renderResults();
  }catch(err){
    showResultsStatus(t('error_generic'), false);
  }
}

/* ---------------- Category chips ---------------- */
function renderCategoryChips(){
  const wrap = document.getElementById('category-chips');
  wrap.innerHTML = '';
  categoryDefs.forEach(cat=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = cat.key === 'all' ? '● ' + (currentLang==='en' ? 'All' : cat.label) : cat.label;
    btn.className = activeCategories.has(cat.key) ? 'active' : '';
    btn.addEventListener('click', ()=>{
      if(cat.key === 'all'){
        activeCategories = new Set(['all']);
      } else {
        activeCategories.delete('all');
        if(activeCategories.has(cat.key)) activeCategories.delete(cat.key);
        else activeCategories.add(cat.key);
        if(activeCategories.size === 0) activeCategories.add('all');
      }
      renderCategoryChips();
      renderResults();
    });
    wrap.appendChild(btn);
  });
}

/* ---------------- Rendering results ---------------- */
function showResultsStatus(msg, loading){
  const col = document.getElementById('results-col');
  col.innerHTML = `<div class="status-msg">${loading ? '<div class="spinner"></div>' : ''}${msg}</div>`;
}

function categoryLabel(key){
  const found = categoryDefs.find(c=>c.key===key);
  return found ? found.label : key;
}

function renderResults(){
  const col = document.getElementById('results-col');
  let list = currentPlaces.slice();
  if(!activeCategories.has('all')){
    list = list.filter(p=>activeCategories.has(p.category));
  }
  if(sortMode === 'distance') list.sort((a,b)=>a.distance-b.distance);
  else list.sort((a,b)=>a.name.localeCompare(b.name));

  markersLayer.eachLayer(l=>{ if(l.options && l.options._poi) markersLayer.removeLayer(l); });
  // redraw center marker + poi markers
  markersLayer.clearLayers();
  if(lastCenter){
    const centerIcon = L.divIcon({
      className:'', html: '<div style="background:#C1622D;width:14px;height:14px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 2px #C1622D;"></div>',
      iconSize:[14,14], iconAnchor:[7,7]
    });
    L.marker([lastCenter.lat, lastCenter.lon], {icon: centerIcon}).addTo(markersLayer).bindPopup(lastCenter.label);
  }

  if(list.length === 0){
    col.innerHTML = `<div class="status-msg">${t('no_results')}</div>`;
    return;
  }

  col.innerHTML = '';
  list.forEach(place=>{
    const poiIcon = L.divIcon({
      className:'', html: '<div style="background:#1B4B43;width:10px;height:10px;border-radius:50%;border:2px solid #fff;"></div>',
      iconSize:[10,10], iconAnchor:[5,5]
    });
    L.marker([place.lat, place.lon], {icon: poiIcon, _poi:true}).addTo(markersLayer).bindPopup(place.name);

    const isFav = favorites.some(f=>f.id === place.id);
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="row-top">
        <div>
          <span class="tag">${categoryLabel(place.category)}</span>
          <h3>${escapeHtml(place.name)}</h3>
          <div class="meta mono">${place.distance.toFixed(1)} km away</div>
        </div>
        <button class="fav-btn" aria-label="${isFav ? t('saved') : t('save')}" data-id="${place.id}">${isFav ? '♥' : '♡'}</button>
      </div>
      <div class="card-actions">
        <button class="fly-btn" data-lat="${place.lat}" data-lon="${place.lon}">${t('view_map')}</button>
        <a href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}" target="_blank" rel="noopener">${t('directions')}</a>
      </div>
    `;
    col.appendChild(card);
  });

  col.querySelectorAll('.fav-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.dataset.id;
      const place = currentPlaces.find(p=>p.id===id);
      toggleFavorite(place);
    });
  });
  col.querySelectorAll('.fly-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      map.setView([parseFloat(btn.dataset.lat), parseFloat(btn.dataset.lon)], 16);
    });
  });
}

function escapeHtml(str){
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ---------------- Favorites ---------------- */
function toggleFavorite(place){
  const idx = favorites.findIndex(f=>f.id===place.id);
  if(idx >= 0) favorites.splice(idx,1);
  else favorites.push(place);
  document.getElementById('fav-count').textContent = favorites.length;
  renderResults();
  renderFavorites();
}

function renderFavorites(){
  const wrap = document.getElementById('favorites-list');
  if(!wrap) return;
  if(favorites.length === 0){
    wrap.innerHTML = `<div class="status-msg">${t('fav_empty')}</div>`;
    return;
  }
  wrap.innerHTML = '';
  favorites.forEach(place=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <div class="row-top">
        <div>
          <span class="tag">${categoryLabel(place.category)}</span>
          <h3>${escapeHtml(place.name)}</h3>
        </div>
        <button class="fav-btn" data-id="${place.id}">♥</button>
      </div>
      <div class="card-actions">
        <a href="https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lon}" target="_blank" rel="noopener">${t('directions')}</a>
      </div>
    `;
    wrap.appendChild(card);
  });
  wrap.querySelectorAll('.fav-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const id = btn.dataset.id;
      const place = favorites.find(p=>p.id===id);
      toggleFavorite(place);
    });
  });
}

/* ---------------- Tabs ---------------- */
function initTabs(){
  document.querySelectorAll('.tabs button').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.getElementById('explore-view').style.display = tab==='explore' ? 'block':'none';
      document.getElementById('favorites-view').style.display = tab==='favorites' ? 'block':'none';
      if(tab==='favorites') renderFavorites();
    });
  });
}

/* ---------------- Init ---------------- */
function init(){
  initLangSelect();
  initTheme();
  initLogin();
  initLogout();
  initSearch();
  initTabs();
  applyTranslations();
}
init();