(function() {
  'use strict';

  const tabList = document.querySelector('.tab-list');
  const addTabBtn = document.getElementById('add-tab-btn');
  const urlInput = document.getElementById('url-input');
  const goBtn = document.getElementById('go-btn');
  const frame = document.getElementById('content-frame');
  const bookmarksToggleBtn = document.getElementById('bookmarks-toggle-btn');
  const bookmarksPanel = document.getElementById('bookmarks-panel');
  const closeBookmarksBtn = document.getElementById('close-bookmarks-btn');
  const bookmarksList = document.getElementById('bookmarks-list');
  const addCurrentBookmarkBtn = document.getElementById('add-current-bookmark-btn');
  const autocompleteDropdown = document.getElementById('autocomplete-dropdown');
  const autocompleteList = document.getElementById('autocomplete-list');
  const contextMenu = document.getElementById('custom-context-menu');
  const menuTranslate = document.getElementById('menu-translate');
  const menuTranslateYandex = document.getElementById('menu-translate-yandex');
  const translatorPanel = document.getElementById('translator-panel');
  const transOriginal = document.getElementById('trans-original');
  const transResult = document.getElementById('trans-result');
  const closeTranslatorBtn = document.getElementById('close-translator-btn');
  const backBtn = document.getElementById('nav-back-btn');
  const forwardBtn = document.getElementById('nav-forward-btn');

  // --- Данные ---
  let tabCounter = 1;

  const SITE_ALIASES = {
    'google': 'https://www.google.com',
    'гугл': 'https://www.google.com',
    'youtube': 'https://www.youtube.com',
    'ютуб': 'https://www.youtube.com',
    'ю': 'https://www.youtube.com',
    'ют': 'https://www.youtube.com',
    'юту': 'https://www.youtube.com',
    'яндекс': 'https://ya.ru',
    'yandex': 'https://ya.ru',
    'я': 'https://ya.ru',
    'ян': 'https://ya.ru',
    'янде': 'https://ya.ru',
    'яндек': 'https://ya.ru',
    'mail': 'https://mail.ru',
    'майл': 'https://mail.ru',
    'vk': 'https://vk.com',
    'вконтакте': 'https://vk.com',
    'в': 'https://vk.com',
    'вк': 'https://vk.com',
    'яндекс почта': 'https://mail.yandex.ru',
    'ян почта': 'https://mail.yandex.ru',
    'озон': 'https://www.ozon.ru',
    'о': 'https://www.ozon.ru',
    'вайлдберриз': 'https://www.wildberries.ru',
    'вайлдб': 'https://www.wildberries.ru',
    'маркет': 'https://market.yandex.ru'
  };

  const ALIAS_LABELS = {
    'google': 'Google',
    'youtube': 'YouTube',
    'yandex': 'Яндекс',
    'mail': 'Mail.ru',
    'vk': 'ВКонтакте'
  };
	
	const DICTIONARY = {
  'hello': 'привет',
  'world': 'мир',
  'browser': 'браузер',
  'tab': 'вкладка',
  'bookmark': 'закладка',
  'translate': 'перевести',
  'download': 'скачать',
  'settings': 'настройки',
  'search': 'поиск',
  'login': 'вход',
  'абрикос': 'apricot',
'автобус': 'bus',
'автомобиль': 'car',
'автор': 'author',
'адрес': 'address',
'адвокат': 'lawyer',
'аквариум': 'aquarium',
'актёр': 'actor',
'акцент': 'accent',
'алгебра': 'algebra',
'алмаз': 'diamond',
'аллея': 'alley',
'альбом': 'album',
'алкоголь': 'alcohol',
'аллергия': 'allergy',
'альпинист': 'mountaineer',
'амбар': 'barn',
'амбиция': 'ambition',
'амбулатория': 'outpatient clinic',
'анализ': 'analysis',
'ангел': 'angel',
'анкета': 'questionnaire',
'ансамбль': 'ensemble',
'антибиотик': 'antibiotic',
'аппетит': 'appetite',
'аппликация': 'application',
'аптека': 'pharmacy',
'апрель': 'April',
'арбуз': 'watermelon',
'арена': 'arena',
'архив': 'archive',
'архитектор': 'architect',
'армия': 'army',
'артист': 'artist',
'аромат': 'aroma',
'асфальт': 'asphalt',
'атака': 'attack',
'атлас': 'atlas',
'атмосфера': 'atmosphere',
'атом': 'atom',
'аудитория': 'audience',
'аура': 'aura',
'август': 'August',
'аукцион': 'auction',
'аэропорт': 'airport',
'аэроплан': 'aeroplane',
'академия': 'academy',
'аккумулятор': 'battery',
'аккорд': 'chord',
'активность': 'activity',
'актуальность': 'relevance',
'адаптация': 'adaptation',
'адекватность': 'adequacy',
'администратор': 'administrator',
'адреналин': 'adrenaline',
'ажиотаж': 'hype',
'айфон': 'iPhone',
'аккуратный': 'neat',
'акустика': 'acoustics',
'алгоритм': 'algorithm',
'альтернатива': 'alternative',
'амплитуда': 'amplitude',
'ананас': 'pineapple',
'анестезия': 'anesthesia',
'анимация': 'animation',
'антенна': 'antenna',
'апельсин': 'orange',
'аппарат': 'device',
'аппендикс': 'appendix',
'аргумент': 'argument',
'ассоциация': 'association',
'астрономия': 'astronomy',
'атлет': 'athlete',
'аттестат': 'certificate',
'аудио': 'audio',
'автомат': 'automatic machine',
'агрегат': 'unit',
'агент': 'agent',
'агроном': 'agronomist',
'айсберг': 'iceberg',
'аквамарин': 'aquamarine',
'аксиома': 'axiom',
'амазонка': 'Amazon',
'амфитеатр': 'amphitheater',
'ангар': 'hangar',
'анкета': 'form',
'аорта': 'aorta',
'ареал': 'area',
'арка': 'arch',
'арт-объект': 'art object',
'аспект': 'aspect',
'ассистент': 'assistant',
'атаман': 'ataman',
'аттракцион': 'attraction',
'бабочка': 'butterfly',
'багаж': 'luggage',
'базар': 'market',
'балкон': 'balcony',
'баллон': 'cylinder',
'бамбук': 'bamboo',
'бандана': 'bandana',
'банк': 'bank',
'банкир': 'banker',
'барабан': 'drum',
'барьер': 'barrier',
'бассейн': 'pool',
'батарея': 'battery',
'батон': 'loaf',
'бахрома': 'fringe',
'башня': 'tower',
'бегун': 'runner',
'бег': 'running',
'бедро': 'thigh',
'бездельник': 'idler',
'безопасность': 'safety',
'бежевый': 'beige',
'бейдж': 'badge',
'бекон': 'bacon',
'бетон': 'concrete',
'библиотека': 'library',
'библия': 'Bible',
'билет': 'ticket',
'бинокль': 'binoculars',
'биография': 'biography',
'биология': 'biology',
'биржа': 'exchange',
'битва': 'battle',
'благо': 'benefit',
'благодарность': 'gratitude',
'бланк': 'form',
'блеск': 'shine',
'блок': 'block',
'блоха': 'flea',
'блюдо': 'dish',
'бокал': 'glass',
'боец': 'fighter',
'бокс': 'boxing',
'болт': 'bolt',
'боль': 'pain',
'болезнь': 'disease',
'бомба': 'bomb',
'бор': 'pine forest',
'борьба': 'struggle',
'борт': 'side',
'ботаника': 'botany',
'ботва': 'tops',
'бочка': 'barrel',
'браслет': 'bracelet',
'брак': 'marriage',
'брелок': 'keychain',
'бриллиант': 'diamond',
'бритва': 'razor',
'брови': 'eyebrows',
'бронза': 'bronze',
'броня': 'armor',
'брусок': 'block',
'брюки': 'trousers',
'бугор': 'bump',
'будильник': 'alarm clock',
'буква': 'letter',
'букет': 'bouquet',
'булка': 'bun',
'бульвар': 'boulevard',
'бумеранг': 'boomerang',
'бункер': 'bunker',
'бур': 'drill',
'буря': 'storm',
'бутылка': 'bottle',
'бык': 'bull',
'былина': 'epic tale',
'быт': 'everyday life',
'бытие': 'existence',
'бюллетень': 'bulletin',
'бюро': 'bureau',
'бюджет': 'budget',
'бюст': 'bust',
'байт': 'byte',
'база': 'base',
'бак': 'tank',
'балет': 'ballet',
'балл': 'point',
'бар': 'bar',
'бас': 'bass',
'батут': 'trampoline',
'белка': 'squirrel',
'берег': 'shore',
'берёза': 'birch',
'бинт': 'bandage',
'бирка': 'tag',
'блин': 'pancake',
'боб': 'bean',
'богатырь': 'hero',
'бой': 'fight',
'бок': 'side',
'болван': 'blockhead',
'болт': 'bolt',
'бомж': 'homeless person',
'бонсай': 'bonsai',
'борщ': 'borscht',
'бот': 'bot',
'боулинг': 'bowling',
'брус': 'beam',
'бублик': 'bagel',
'будка': 'booth',
'бумажник': 'wallet',
'бумага': 'paper',
'буран': 'blizzard',
'бусы': 'beads',
'бык': 'ox',
'бытовой': 'household',
'бюстгальтер': 'bra',
'вагон': 'carriage',
'вакуум': 'vacuum',
'вал': 'shaft',
'валик': 'roller',
'вальс': 'waltz',
'ванна': 'bath',
'вариант': 'option',
'варежка': 'mitt',
'варенье': 'jam',
'варьировать': 'to vary',
'вахта': 'watch',
'вектор': 'vector',
'веер': 'fan',
'ведро': 'bucket',
'ведьма': 'witch',
'веко': 'eyelid',
'великан': 'giant',
'величина': 'quantity',
'велосипед': 'bicycle',
'вена': 'vein',
'вентиль': 'valve',
'вентилятор': 'fan',
'вера': 'faith',
'верблюд': 'camel',
'верёвка': 'rope',
'версия': 'version',
'вертикаль': 'vertical',
'вершина': 'peak',
'вес': 'weight',
'весна': 'spring',
'вестник': 'messenger',
'ветер': 'wind',
'ветеран': 'veteran',
'ветка': 'branch',
'ветеринар': 'veterinarian',
'вечер': 'evening',
'вещество': 'substance',
'взвод': 'platoon',
'взгляд': 'look',
'взрыв': 'explosion',
'вибрация': 'vibration',
'вид': 'view',
'видео': 'video',
'визитка': 'business card',
'винил': 'vinyl',
'вино': 'wine',
'винт': 'screw',
'вирус': 'virus',
'витрина': 'showcase',
'вкус': 'taste',
'владелец': 'owner',
'власть': 'power',
'влага': 'moisture',
'внимание': 'attention',
'внук': 'grandson',
'вода': 'water',
'водопад': 'waterfall',
'возврат': 'return',
'воздух': 'air',
'возраст': 'age',
'вокзал': 'railway station',
'волк': 'wolf',
'волна': 'wave',
'волос': 'hair',
'вопрос': 'question',
'восход': 'sunrise',
'восток': 'east',
'восприятие': 'perception',
'воспитание': 'upbringing',
'воск': 'wax',
'восемь': 'eight',
'волейбол': 'volleyball',
'вор': 'thief',
'воронка': 'funnel',
'ворота': 'gate',
'врач': 'doctor',
'время': 'time',
'вход': 'entrance',
'вывод': 'conclusion',
'вывоз': 'export',
'выбор': 'choice',
'выставка': 'exhibition',
'выход': 'exit',
'высота': 'height',
'вышка': 'tower',
'вьюга': 'blizzard',
'вяз': 'elm',
'вялость': 'lethargy',
'валюта': 'currency',
'вакансия': 'vacancy',
'вакцина': 'vaccine',
'валёк': 'roller',
'вампир': 'vampire',
'вандализм': 'vandalism',
'варево': 'brew',
'варяг': 'Varangian',
'ватт': 'watt',
'вегетарианец': 'vegetarian',
'ведомость': 'statement',
'вёдро': 'pail',
'веник': 'broom',
'верстак': 'workbench',
'весло': 'oar',
'визит': 'visit',
'вихрь': 'whirlwind',
'включать': 'to turn on',
'влиять': 'to influence',
'внутри': 'inside',
'воображение': 'imagination',
'вооружение': 'armament',
'воплощение': 'embodiment',
'враг': 'enemy',
'врата': 'gates',
'вред': 'harm',
'вручать': 'to hand over',
'вспышка': 'flash',
'вторник': 'Tuesday',
'вулкан': 'volcano',
'гавань': 'harbor',
'газ': 'gas',
'газон': 'lawn',
'галерея': 'gallery',
'галстук': 'tie',
'гамма': 'gamma',
'гараж': 'garage',
'гардероб': 'wardrobe',
'гармония': 'harmony',
'гитара': 'guitar',
'гигант': 'giant',
'гимнастика': 'gymnastics',
'гимн': 'anthem',
'гиппопотам': 'hippopotamus',
'гирлянда': 'garland',
'глагол': 'verb',
'глаз': 'eye',
'глобус': 'globe',
'глубина': 'depth',
'глупость': 'foolishness',
'голос': 'voice',
'гол': 'goal',
'голова': 'head',
'горизонт': 'horizon',
'гора': 'mountain',
'гордость': 'pride',
'город': 'city',
'горох': 'pea',
'горячий': 'hot',
'гостиница': 'hotel',
'гость': 'guest',
'гравий': 'gravel',
'градус': 'degree',
'график': 'schedule',
'грамота': 'certificate',
'грань': 'edge',
'граф': 'count',
'грач': 'rook',
'гребень': 'comb',
'грех': 'sin',
'гриб': 'mushroom',
'гром': 'thunder',
'гроза': 'storm',
'грубость': 'rudeness',
'группа': 'group',
'груз': 'cargo',
'грусть': 'sadness',
'губка': 'sponge',
'гудеть': 'to hum',
'гулять': 'to walk',
'гусь': 'goose',
'габарит': 'dimension',
'гаджет': 'gadget',
'галоп': 'gallop',
'гамак': 'hammock',
'гарантия': 'guarantee',
'генератор': 'generator',
'гелий': 'helium',
'ген': 'gene',
'география': 'geography',
'герб': 'coat of arms',
'герой': 'hero',
'гибрид': 'hybrid',
'гид': 'guide',
'гильза': 'cartridge',
'гиперзвук': 'hypersonic',
'гладить': 'to iron',
'гласность': 'openness',
'глина': 'clay',
'глотать': 'to swallow',
'глоток': 'sip',
'глянец': 'gloss',
'гнездо': 'nest',
'гнать': 'to drive',
'говор': 'dialect',
'год': 'year',
'гольф': 'golf',
'гонщик': 'racer',
'горб': 'hump',
'горчица': 'mustard',
'госслужащий': 'civil servant',
'государство': 'state',
'готовность': 'readiness',
'грабить': 'to rob',
'гравюра': 'engraving',
'гранит': 'granite',
'граница': 'border',
'гребец': 'rower',
'гречка': 'buckwheat',
'грифель': 'lead (of a pencil)',
'грохот': 'rumble',
'грудь': 'chest',
'грузчик': 'loader',
'грызун': 'rodent',
'гуманизм': 'humanism',
'гурман': 'gourmet',
'гуттаперча': 'gutta-percha',
'галера': 'galley',
'галоген': 'halogen',
'гамак': 'hammock',
'гантель': 'dumbbell',
'гарпун': 'harpoon',
'гастроль': 'tour',
'геометрия': 'geometry',
'герметик': 'sealant',
'гипотеза': 'hypothesis',
'глазурь': 'glaze',
'глиссер': 'glider',
'гномон': 'gnomon',
'гобой': 'oboe',
'голограмма': 'hologram',
'гомеостаз': 'homeostasis',
'гормон': 'hormone',
'гравитация': 'gravity',
'грейпфрут': 'grapefruit',
'грильяж': 'brittle',
'гротеск': 'grotesque',
'гумус': 'humus',
'да': 'yes',
'давность': 'statute of limitations',
'давление': 'pressure',
'датчик': 'sensor',
'дача': 'dacha',
'двор': 'yard',
'дворец': 'palace',
'дебаты': 'debates',
'девиз': 'motto',
'декабрь': 'December',
'декан': 'dean',
'декорация': 'decoration',
'дело': 'case',
'деньги': 'money',
'деревня': 'village',
'дерево': 'tree',
'дизайн': 'design',
'диагноз': 'diagnosis',
'диалог': 'dialogue',
'диаметр': 'diameter',
'диван': 'sofa',
'дизель': 'diesel',
'диктант': 'dictation',
'директор': 'director',
'диск': 'disk',
'дисциплина': 'discipline',
'дисплей': 'display',
'длина': 'length',
'доверие': 'trust',
'дождь': 'rain',
'доктор': 'doctor',
'долг': 'debt',
'доля': 'share',
'дом': 'house',
'домик': 'cottage',
'донор': 'donor',
'дорога': 'road',
'доска': 'board',
'досье': 'dossier',
'драгоценность': 'jewel',
'драма': 'drama',
'древесина': 'wood',
'дрожь': 'shiver',
'друг': 'friend',
'дуб': 'oak',
'дубль': 'duplicate',
'духовность': 'spirituality',
'душ': 'shower',
'душа': 'soul',
'дымка': 'haze',
'дыхание': 'breathing',
'дым': 'smoke',
'дядя': 'uncle',
'датчик': 'transducer',
'движение': 'movement',
'двигатель': 'engine',
'девочка': 'girl',
'декор': 'decor',
'демон': 'demon',
'денёк': 'day',
'депрессия': 'depression',
'дерзость': 'boldness',
'деталь': 'detail',
'дети': 'children',
'джем': 'jam',
'джинсы': 'jeans',
'джоуль': 'joule',
'джунгли': 'jungle',
'диплом': 'diploma',
'динамо': 'dynamo',
'диод': 'diode',
'дисконт': 'discount',
'дирижёр': 'conductor',
'добро': 'goodness',
'договор': 'agreement',
'доклад': 'report',
'доступ': 'access',
'досуг': 'leisure',
'достоинство': 'dignity',
'драка': 'fight',
'дренаж': 'drainage',
'дружба': 'friendship',
'дубина': 'club',
'дудка': 'pipe',
'дупло': 'hollow',
'дуршлаг': 'colander',
'дюна': 'dune',
'дартс': 'darts',
'дата': 'date',
'дегустация': 'tasting',
'деликатес': 'delicacy',
'дельфин': 'dolphin',
'демонтаж': 'dismantling',
'дендрарий': 'arboretum',
'депо': 'depot',
'десерт': 'dessert',
'дефект': 'defect',
'дефицит': 'shortage',
'джип': 'jeep',
'динамика': 'dynamics',
'дистанция': 'distance',
'доброта': 'kindness',
'документация': 'documentation',
'дополнение': 'addition',
'допрос': 'interrogation',
'драгоценный': 'precious',
'дрель': 'drill',
'дрозд': 'thrush',
'дуэт': 'duet',
'дыра': 'hole',
'дьявол': 'devil',
};

function normalizeForDictionary(text) {
  return text.trim().toLowerCase();
}
	

  const BOOKMARKS_KEY = 'my-browser-bookmarks';
  let bookmarks = [];
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) bookmarks = parsed;
    }
  } catch (e) {
    console.error('Bookmarks data corrupted, resetting', e);
    bookmarks = [];
    localStorage.removeItem(BOOKMARKS_KEY);
  }

  // --- Безопасная валидация URL ---
  function sanitizeUrl(input) {
    const trimmed = input.trim();
    if (!trimmed) return null;

    // Алиасы
    const alias = SITE_ALIASES[trimmed.toLowerCase()];
    if (alias) return alias;

    // Парсим и проверяем протокол
    try {
      const url = new URL(trimmed);
      if (!['http:', 'https:'].includes(url.protocol)) return null;
      return url.href;
    } catch (e) {
      try {
        const url = new URL('https://' + trimmed);
        if (!['http:', 'https:'].includes(url.protocol)) return null;
        return url.href;
      } catch (e2) {
        return null;
      }
    }
  }

  // --- Вкладки ---
  function createTab(url, isActive = false) {
    const tab = document.createElement('div');
    tab.className = 'tab';
    if (isActive) tab.classList.add('active');

    const title = document.createElement('span');
    title.className = 'tab-title';
    // Безопаснее показывать домен, а не весь URL
    if (url) {
      try {
        title.textContent = new URL(url).hostname;
      } catch (e) {
        title.textContent = url;
      }
    } else {
      title.textContent = 'Новая вкладка';
    }

    const close = document.createElement('span');
    close.className = 'tab-close';
    close.textContent = '×';
    close.onclick = (e) => {
      e.stopPropagation();
      closeTab(tab);
    };

    tab.appendChild(title);
    tab.appendChild(close);
    tab.onclick = () => activateTab(tab);
    tabList.appendChild(tab);
    return tab;
  }

  function activateTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const titleEl = tab.querySelector('.tab-title');
    if (titleEl) {
      urlInput.value = titleEl.textContent;
    }
  }

  function closeTab(tab) {
    const tabs = Array.from(document.querySelectorAll('.tab'));
    const index = tabs.indexOf(tab);
    if (tabs.length === 1) {
      tab.remove();
      createTab('', true);
      return;
    }
    tab.remove();
    const newActiveIndex = index === 0 ? 0 : index - 1;
    tabs[newActiveIndex].classList.add('active');
  }

  addTabBtn.addEventListener('click', () => {
    createTab('', true);
  });

  createTab('https://starget007.github.io/rabochiy/', true);

  // --- Навигация (отключена для кросс‑доменных сайтов) ---
  function updateNavButtons() {
    backBtn.classList.add('disabled');
    forwardBtn.classList.add('disabled');
    backBtn.disabled = true;
    forwardBtn.disabled = true;
  }

  backBtn.addEventListener('click', () => {
    // Не пытаемся управлять историей чужого домена
  });

  forwardBtn.addEventListener('click', () => {
    // Не пытаемся управлять историей чужого домена
  });

  updateNavButtons();

  // --- Загрузка URL ---
  function loadUrl(rawInput) {
    const targetUrl = sanitizeUrl(rawInput);
    if (!targetUrl) {
      alert('Некорректный адрес. Используйте http/https или алиас (google, yandex и т.п.).');
      return;
    }

    frame.src = targetUrl;

    const activeTab = document.querySelector('.tab.active');
    if (activeTab) {
      const titleEl = activeTab.querySelector('.tab-title');
      if (titleEl) {
        try {
          titleEl.textContent = new URL(targetUrl).hostname;
        } catch (e) {
          titleEl.textContent = targetUrl;
        }
      }
    }

    updateNavButtons();
  }

  goBtn.addEventListener('click', () => loadUrl(urlInput.value));
  urlInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') loadUrl(urlInput.value);
  });

  // --- Автодополнение ---
  urlInput.addEventListener('input', () => {
    const value = urlInput.value.trim().toLowerCase();
    autocompleteList.innerHTML = '';

    if (value.length < 2) {
      autocompleteDropdown.style.display = 'none';
      return;
    }

    const results = [];

    for (const [alias, url] of Object.entries(SITE_ALIASES)) {
      if (alias.includes(value)) {
        const displayName = ALIAS_LABELS[alias] || alias.charAt(0).toUpperCase() + alias.slice(1);
        const domain = url.replace(/^https?:\/\//, '');
        const label = `${displayName} — ${domain}`;
        results.push({ label, url });
      }
    }

    Object.values(SITE_ALIASES).forEach(url => {
      const domain = url.replace(/^https?:\/\//, '');
      if (domain.includes(value) && !results.some(r => r.url === url)) {
        results.push({ label: domain, url });
      }
    });

    if (results.length === 0) {
      autocompleteDropdown.style.display = 'none';
      return;
    }

    results.forEach(item => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'autocomplete-item';
      btn.textContent = item.label;
      btn.onclick = () => {
        urlInput.value = item.url;
        loadUrl(item.url);
        autocompleteDropdown.style.display = 'none';
      };
      autocompleteList.appendChild(btn);
    });

    autocompleteDropdown.style.display = 'block';
  });

  document.addEventListener('click', (e) => {
    if (!autocompleteDropdown.contains(e.target) && e.target !== urlInput) {
      autocompleteDropdown.style.display = 'none';
    }
  });

  // --- Закладки ---
  function renderBookmarks() {
    bookmarksList.innerHTML = '';
    if (bookmarks.length === 0) {
      bookmarksList.innerHTML = '<div style="color:#999; padding:10px; font-size:13px;">Закладок нет</div>';
      return;
    }
    bookmarks.forEach((b, i) => {
      const a = document.createElement('a');
      a.className = 'bookmark-item';
      a.href = '#';
      a.textContent = b.title || b.url;
      a.onclick = (ev) => {
        ev.preventDefault();
        loadUrl(b.url);
        bookmarksPanel.classList.remove('open');
      };
      bookmarksList.appendChild(a);
    });
  }

  bookmarksToggleBtn.addEventListener('click', () => {
    bookmarksPanel.classList.toggle('open');
  });

  closeBookmarksBtn.addEventListener('click', () => {
    bookmarksPanel.classList.remove('open');
  });

  addCurrentBookmarkBtn.addEventListener('click', () => {
    const url = frame.src;
    if (!url || url === 'about:blank') {
      alert('Страница ещё не загрузилась.');
      return;
    }

    let title;
    try {
      const u = new URL(url);
      title = u.hostname; // Безопасный заголовок
    } catch (e) {
      title = url;
    }

    if (!bookmarks.find(b => b.url === url)) {
      bookmarks.push({ url, title });
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
      renderBookmarks();
    } else {
      alert('Эта страница уже есть в закладках.');
    }
  });

  renderBookmarks();

  // --- Контекстное меню ---
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    contextMenu.style.display = 'block';
    contextMenu.style.left = `${e.pageX}px`;
    contextMenu.style.top = `${e.pageY}px`;
  });

  document.addEventListener('click', () => {
    contextMenu.style.display = 'none';
  });

  menuTranslate.addEventListener('click', () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();
    if (!text) {
      alert('Сначала выделите текст на странице.');
      return;
    }
    showTranslator(text);
  });

  menuTranslateYandex.addEventListener('click', () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();
    if (!text) {
      alert('Сначала выделите текст.');
      return;
    }
    const encoded = encodeURIComponent(text);
    window.open(`https://translate.yandex.ru/?text=${encoded}&lang=ru-en`, '_blank');
  });

  // --- Панель переводчика ---
  function showTranslator(text) {
  transOriginal.textContent = text;

  const key = normalizeForDictionary(text);
  const translation = DICTIONARY[key];

  let resultText;
  if (translation) {
    resultText = `Перевод (словарь): ${translation}`;
  } else {
    resultText = 'Нет в словаре. Можно добавить через контекстное меню.';
  }

  transResult.textContent = resultText;
  translatorPanel.classList.add('active');
}

  closeTranslatorBtn.addEventListener('click', () => {
    translatorPanel.classList.remove('active');
  });
})();

// --- Кнопка скачивания ---
const downloadBtn = document.getElementById('download-btn');

if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    const selection = window.getSelection();
    const text = selection.toString().trim();

    if (!text) {
      alert('Выделите ссылку (URL) на странице, затем нажмите кнопку скачивания.');
      return;
    }

    let url = null;

    // Пробуем распарсить как URL
    try {
      const parsed = new URL(text);
      url = parsed.href;
    } catch (e) {
      // Если нет протокола — пробуем добавить https://
      try {
        const parsed = new URL('https://' + text);
        url = parsed.href;
      } catch (e2) {
        alert('Выделенный текст не похож на ссылку. Выделите именно URL.');
        return;
      }
    }

    // Валидация протокола (только http/https)
    try {
      const parsedUrl = new URL(url);
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        alert('Недопустимый протокол. Можно скачивать только http/https.');
        return;
      }
    } catch (e) {
      alert('Некорректный URL.');
      return;
    }

    // Открываем в новой вкладке — браузер сам решит, скачать или показать
    window.open(url, '_blank');
  });
} else {
  console.warn('Кнопка #download-btn не найдена — проверьте HTML');
}
