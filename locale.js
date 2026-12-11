const locale = (() => {
  const pinned = ['ky','ru','en','kk'];
  const text = {
    pageTitle:['Чыңгыз Айтматов · Адабият жана кино','Чынгыз Айтматов · Литература и кино','Chyngyz Aitmatov · Literature and Film','Шыңғыс Айтматов · Әдебиет және кино'],
    firstName:['Чыңгыз','Чынгыз','Chyngyz','Шыңғыс'],
    lastName:['Айтматов','Айтматов','Aitmatov','Айтматов'],
    fullName:['Чыңгыз Айтматов','Чынгыз Айтматов','Chyngyz Aitmatov','Шыңғыс Айтматов'],
    skip:['Чыгармаларга өтүү','Перейти к произведениям','Skip to the works','Шығармаларға өту'],
    welcome:['Кош келиңиздер','Добро пожаловать','Welcome','Қош келдіңіздер'],
    welcomeDescription:['Чыңгыз Айтматовдун өмүрү жана чыгармачылыгы тууралуу интерактивдүү көргөзмө.','Интерактивная выставка о жизни и творчестве Чынгыза Айтматова.','An interactive exhibition on the life and work of Chyngyz Aitmatov.','Шыңғыс Айтматовтың өмірі мен шығармашылығы туралы интерактивті көрме.'],
    enterSite:['Сайтты ачуу','Открыть сайт','Enter the site','Сайтты ашу'],
    home:['Башкы бет','Главная','Home','Басты бет'],
    sections:['Бөлүмдөр','Разделы','Sections','Бөлімдер'],
    about:['Жазуучу жөнүндө','Об авторе','About the author','Жазушы туралы'],
    literature:['Адабият','Литература','Literature','Әдебиет'],
    cinema:['Кино','Кино','Film','Кино'],
    scene:['Көрүнүштү жана түстөрдү алмаштыруу','Сменить пейзаж и палитру','Change landscape and colors','Көрініс пен түстерді ауыстыру'],
    dawn:['Таң','Рассвет','Dawn','Таң'],
    twilight:['Күүгүм','Сумерки','Twilight','Ымырт'],
    steppe:['Алтын талаа','Золотая степь','Golden steppe','Алтын дала'],
    language:['Тил','Язык','Language','Тіл'],
    searchLanguage:['Тил издөө','Поиск языка','Search languages','Тіл іздеу'],
    loading:['Которулуп жатат…','Идёт перевод…','Translating…','Аударылып жатыр…'],
    languageError:['Котормо жүктөлгөн жок. Байланышты текшерип, кайра аракет кылыңыз.','Перевод не загрузился. Проверьте соединение и попробуйте ещё раз.','The translation could not load. Check your connection and try again.','Аударма жүктелмеді. Интернет байланысын тексеріп, қайталап көріңіз.'],
    noLanguages:['Тил табылган жок','Язык не найден','No languages found','Тіл табылмады'],
    soundSettings:['Үн жөндөөлөрү','Настройки звука','Sound settings','Дыбыс баптаулары'],
    sound:['Үн','Звук','Sound','Дыбыс'],
    music:['Музыка','Музыка','Music','Музыка'],
    voice:['Баяндоо','Озвучивание','Narration','Дыбыстау'],
    effects:['Интерфейстин үндөрү','Звуки интерфейса','Interface sounds','Интерфейс дыбыстары'],
    soundOn:['Үндү күйгүзүү','Включить звук','Turn sound on','Дыбысты қосу'],
    soundOff:['Үндү өчүрүү','Выключить звук','Turn sound off','Дыбысты өшіру'],
    listen:['Кыргызча угуу','Слушать на кыргызском','Listen in Kyrgyz','Қырғызша тыңдау'],
    pause:['Баяндоону токтото туруу','Приостановить озвучивание','Pause narration','Дыбыстауды кідірту'],
    siteNarration:['Сайттын үн коштоосу','Озвучка сайта','Site narration','Сайттың дыбыстауы'],
    voiceLanguage:['Баяндоо тили','Язык озвучки','Narration language','Дыбыстау тілі'],
    voiceTrack:['Бөлүм','Дорожка','Track','Жолақ'],
    voiceIntro:['Киришүү','Вступление','Introduction','Кіріспе'],
    voiceLife:['Жазуучунун өмүрү','О жизни писателя','The writer’s life','Жазушының өмірі'],
    voiceBooks:['Чыгармалары','О произведениях','The works','Шығармалары'],
    voiceAvailability:['Азырынча кыргызча гана жеткиликтүү.','Сейчас доступна только кыргызская озвучка.','Narration is currently available in Kyrgyz only.','Қазір тек қырғызша дыбыстау қолжетімді.'],
    voiceLoading:['Үн жүктөлүүдө…','Загружается…','Loading audio…','Дыбыс жүктелуде…'],
    voicePlaying:['Кыргызча баяндоо ойнолууда','Идёт кыргызская озвучка','Playing Kyrgyz narration','Қырғызша дыбыстау ойнатылуда'],
    voicePaused:['Токтотулду','На паузе','Paused','Кідіртілді'],
    voiceEnded:['Баяндоо аяктады','Дорожка закончилась','Track finished','Жолақ аяқталды'],
    voiceError:['Баяндоо башталган жок. Кайра аракет кылыңыз.','Озвучка не запустилась. Попробуйте ещё раз.','Narration could not start. Try again.','Дыбыстау басталмады. Қайта көріңіз.'],
    voiceMuted:['Баяндоонун үнүн көтөрүңүз.','Поднимите громкость озвучивания.','Turn up narration volume.','Дыбыстау дыбысын көтеріңіз.'],
    portrait:['Чыңгыз Айтматовдун көркөм портрети','Художественный портрет Чынгыза Айтматова','Illustrated portrait of Chyngyz Aitmatov','Шыңғыс Айтматовтың көркем портреті'],
    heroEyebrow:['Кыргыз адабияты · 1928–2008','Кыргызская литература · 1928–2008','Kyrgyz literature · 1928–2008','Қырғыз әдебиеті · 1928–2008'],
    heroSummary:['Талас өрөөнүнөн дүйнөлүк адабиятка жана киного.','Из Таласской долины — в мировую литературу и кино.','From the Talas Valley to world literature and cinema.','Талас аңғарынан әлем әдебиеті мен киносына.'],
    openCatalog:['Тизмени ачуу','Открыть каталог','Explore the catalog','Каталогті ашу'],
    literatureCinema:['Адабият жана кино','Литература и кино','Literature and film','Әдебиет пен кино'],
    aboutDown:['Жазуучу жөнүндө ↓','О писателе ↓','About the writer ↓','Жазушы туралы ↓'],
    landscapes:['Көрүнүштөр','Пейзажи','Landscapes','Көріністер'],
    aboutHeading:['Шекерден дүйнөлүк экранга','От Шекера до мирового экрана','From Sheker to the world screen','Шекерден әлем экранына'],
    aboutBody:['Чыңгыз Айтматов Талас өрөөнүндөгү Шекер айылында төрөлгөн. Ал кыргыз жана орус тилдеринде жазган. Анын повесттери менен романдары Кыргызстанда, Орусияда, Түркияда жана башка өлкөлөрдө тартылган тасмаларга негиз болгон.','Чынгыз Айтматов родился в селе Шекер в Таласской долине. Он писал на кыргызском и русском языках. Его повести и романы стали основой фильмов, снятых в Кыргызстане, России, Турции и других странах.','Chyngyz Aitmatov was born in the village of Sheker in the Talas Valley. He wrote in Kyrgyz and Russian. His novellas and novels inspired films made in Kyrgyzstan, Russia, Turkey and elsewhere.','Шыңғыс Айтматов Талас аңғарындағы Шекер ауылында дүниеге келген. Ол қырғыз және орыс тілдерінде жазған. Оның повестері мен романдары Қырғызстанда, Ресейде, Түркияда және басқа елдерде түсірілген фильмдерге негіз болды.'],
    bibliography:['Библиография','Библиография','Bibliography','Библиография'],
    filmography:['Фильмография','Фильмография','Filmography','Фильмография'],
    adaptations:['Экрандаштырылган чыгармалар','Экранизации','Screen adaptations','Экрандалған шығармалар'],
    fullList:['Толук тизме','Весь список','Full list','Толық тізім'],
    previousBook:['Мурунку чыгарма','Предыдущее произведение','Previous work','Алдыңғы шығарма'],
    nextBook:['Кийинки чыгарма','Следующее произведение','Next work','Келесі шығарма'],
    previousFilm:['Мурунку тасма','Предыдущая экранизация','Previous adaptation','Алдыңғы фильм'],
    nextFilm:['Кийинки тасма','Следующая экранизация','Next adaptation','Келесі фильм'],
    bookGallery:['Чыгармалар галереясы','Карусель произведений','Works gallery','Шығармалар галереясы'],
    filmGallery:['Тасмалар галереясы','Карусель экранизаций','Film gallery','Фильмдер галереясы'],
    swipe:['Карточканы сүрүңүз же жанындагыны тандаңыз','Смахните карточку или выберите соседнюю','Swipe or select a neighboring card','Карточканы сырғытыңыз немесе жанындағысын таңдаңыз'],
    credits:['Чыгармаларга арналган көркөм иллюстрациялар','Художественные иллюстрации к произведениям','Illustrations inspired by the works','Шығармаларға арналған көркем иллюстрациялар'],
    top:['Жогору ↑','Наверх ↑','Back to top ↑','Жоғары ↑'],
    close:['Жабуу','Закрыть','Close','Жабу'],
    details:['Кененирээк','Подробнее','Details','Толығырақ'],
    select:['Тандоо','Показать','Select','Таңдау'],
    illustration:['Көркөм иллюстрация','Художественная иллюстрация','Illustration','Көркем иллюстрация'],
    allBooks:['Каталогдогу чыгармалар','Все произведения каталога','All works in the catalog','Каталогтегі барлық шығармалар'],
    allFilms:['Каталогдогу тасмалар','Все экранизации каталога','All adaptations in the catalog','Каталогтегі барлық фильмдер'],
    read:['Үзүндү окуу','Читать фрагмент','Read an excerpt','Үзіндіні оқу'],
    publisher:['Басмакананын баракчасы','Открыть у издателя','View at the publisher','Баспадан көру'],
    findBook:['Китепти LitResтен издөө','Найти книгу на Литрес','Find the book on LitRes','Кітапты LitRes-тен іздеу'],
    watch:['YouTube’дан көрүү','Смотреть на YouTube','Watch on YouTube','YouTube-тен көру'],
    findFilm:['YouTube’дан издөө','Найти на YouTube','Find on YouTube','YouTube-тен іздеу'],
    newTab:['жаңы өтмөктө','в новой вкладке','in a new tab','жаңа қойындыда'],
    presentation:['Презентация','Презентация','Presentation','Таныстырылым'],
    presentationTitle:['Адам. Эс тутум. Аалам.','Человек. Память. Вселенная.','Humanity. Memory. The Universe.','Адам. Жады. Ғалам.'],
    presentationDescription:['Айтматовдун өмүрү жана чыгармалары тууралуу кыргыз тилиндеги 20 слайд. Слайддарды өзүңүз караңыз же үн коштолгон автокөрсөтүүнү иштетиңиз.','20 слайдов на кыргызском о жизни и произведениях Айтматова. Листайте вручную или запустите автопоказ с озвучкой.','Twenty slides in Kyrgyz about Aitmatov’s life and work. Browse the slides or start the narrated slideshow.','Айтматовтың өмірі мен шығармалары туралы қырғыз тіліндегі 20 слайд. Өз бетіңізше қараңыз немесе дыбысталған автокөрсетілімді қосыңыз.'],
    openPresentation:['Презентацияны көрүү','Смотреть презентацию','View presentation','Таныстырылымды көру'],
    closePresentation:['Презентацияны жабуу','Закрыть презентацию','Close presentation','Таныстырылымды жабу'],
    openNewTab:['Жаңы өтмөктө ачуу ↗','Открыть в новой вкладке ↗','Open in a new tab ↗','Жаңа қойындыда ашу ↗'],
    soundtrack:['Көргөзмөнүн музыкасы','Музыка выставки','Exhibition soundtrack','Көрме музыкасы'],
    soundtrackDescription:['Сайтты карап жатып угууга ылайык жай музыка.','Спокойная фоновая музыка для просмотра сайта.','Quiet background music for browsing the exhibition.','Көрмені аралауға арналған баяу әуен.'],
    playMusic:['Музыканы угуу','Включить музыку','Play music','Музыканы қосу'],
    pauseMusic:['Музыканы токтотуу','Приостановить музыку','Pause music','Музыканы кідірту'],
    featuredVideo:['Биринчи мугалим','Первый учитель','The First Teacher','Алғашқы ұстаз'],
    featuredVideoDescription:['Андрей Кончаловскийдин тасмасы · Мосфильм','Фильм Андрея Кончаловского · Мосфильм','A film by Andrei Konchalovsky · Mosfilm','Андрей Кончаловскийдің фильмі · Мосфильм'],
    exhibitionVideo:['Презентациянын видеосу','Видео к презентации','Presentation video','Таныстырылым бейнесі'],
    openVideo:['Видеону өзүнчө ачуу ↗','Открыть видео отдельно ↗','Open the video separately ↗','Бейнені бөлек ашу ↗'],
    games:['Оюндар','Игры','Games','Ойындар'],
    bookGame:['Китеп викторинасы','Викторина по книгам','Book quiz','Кітап викторинасы'],
    filmGame:['Каарманды тап','Найди героя','Find the character','Кейіпкерді тап'],
    shipGame:['Ак кеме','Ак кеме','The White Ship','Ақ кеме'],
    bookIntro:['Чыгармалар, каармандар жана китептердин тарыхы боюнча 10 деңгээл.','10 уровней о произведениях, героях и истории книг.','Ten levels about the books, their characters, and how they came to be.','Шығармалар, кейіпкерлер және кітаптар тарихы туралы 10 деңгей.'],
    filmIntro:['Тасмадагы каарманды же аны ойногон актёрду табыңыз.','Угадайте героя экранизации или актёра, который его сыграл.','Identify a film character or the actor who played them.','Экранизациядағы кейіпкерді немесе оны сомдаған актерді табыңыз.'],
    shipIntro:['Бала түшүндө ак кемеге жетүүнү каалайт. Ага жардам бериңиз: ар бир туура жооп көлдөгү кемеге бир бөлүк кошот.','Мальчик мечтает добраться до белого парохода. Помогите ему: каждый верный ответ добавляет деталь к кораблю на озере.','A boy dreams of reaching the white ship. Help him build it: each correct answer adds a piece to the ship on the lake.','Бала ақ кемеге жетуді армандайды. Оған көмектесіңіз: әр дұрыс жауап көлдегі кемеге бір бөлшек қосады.'],
    shipParts:['Кеменин бөлүктөрү','Детали корабля','Ship parts','Кеме бөлшектері'],
    gameLevel:['Деңгээл','Уровень','Level','Деңгей'],
    mediumLevel:['Орточо','Средний','Medium','Орташа'],
    advancedLevel:['Жогорку','Повышенный','Advanced','Жоғары'],
    hardLevel:['Кыйын','Сложный','Hard','Күрделі'],
    gameCorrect:['Туура жооп.','Верно.','Correct.','Дұрыс.'],
    gameIncorrect:['Туура жооп','Правильный ответ','Correct answer','Дұрыс жауап'],
    gameRetry:['Бул жооп туура эмес. Башкасын тандаңыз.','Этот ответ неверный. Попробуйте другой.','That answer is incorrect. Try another.','Бұл жауап қате. Басқасын таңдаңыз.'],
    partAdded:['Кемеге жаңы бөлүк кошулду.','К кораблю добавилась новая деталь.','A new part joined the ship.','Кемеге жаңа бөлшек қосылды.'],
    gameNext:['Кийинки деңгээл','Следующий уровень','Next level','Келесі деңгей'],
    gameFinish:['Жыйынтыкты көрүү','Посмотреть итог','See result','Нәтижені көру'],
    gameDone:['Оюн аяктады','Игра завершена','Game complete','Ойын аяқталды'],
    gameScore:['Туура жооптор','Верные ответы','Correct answers','Дұрыс жауаптар'],
    shipBuilt:['Ак кеме даяр','Белый корабль готов','The white ship is ready','Ақ кеме дайын'],
    shipStory:['Кеменин бардык бөлүктөрү ордуна келди. Эми ал көлгө чыгууга даяр.','Все детали на месте. Теперь корабль готов выйти на озеро.','Every piece is in place. The ship is ready to set out across the lake.','Барлық бөлшек орнына түсті. Кеме енді көлге шығуға дайын.'],
    gameRestart:['Кайра ойноо','Играть заново','Play again','Қайта ойнау'],
    hiddenCharacter:['Каарман жашырылган','Герой скрыт','The character is hidden','Кейіпкер жасырылған'],
    characterArt:['Көркөм сүрөт','Художественная иллюстрация','Illustration','Көркем иллюстрация'],
    characterArchive:['Архивдик сүрөт ↗','Архивное фото ↗','Archive photo ↗','Мұрағат суреті ↗'],
    facts:['Айтматов тууралуу 10 факт','10 фактов об Айтматове','Ten facts about Aitmatov','Айтматов туралы 10 дерек'],
    factSource:['Булак','Источник','Source','Дереккөз']
  };

  const names = {
    ky:'Кыргызча',ru:'Русский',en:'English',kk:'Қазақша',hi:'हिन्दी',bn:'বাংলা',ta:'தமிழ்',te:'తెలుగు',ur:'اردو',
    pa:'ਪੰਜਾਬੀ',gu:'ગુજરાતી',mr:'मराठी',ml:'മലയാളം',kn:'ಕನ್ನಡ',or:'ଓଡ଼ିଆ',sa:'संस्कृतम्',zh:'简体中文','zh-TW':'繁體中文',
    ja:'日本語',ko:'한국어',ar:'العربية',he:'עברית',fa:'فارسی',tg:'Тоҷикӣ',uz:'Oʻzbekcha',tr:'Türkçe',
    yue:'廣東話',zhy:'繁體中文',ckb:'کوردیی ناوەندی',mni:'ꯃꯤꯇꯩ ꯂꯣꯟ',gom:'कोंकणी',doi:'डोगरी',bho:'भोजपुरी',
    mai:'मैथिली',ace:'Bahsa Acèh',iba:'Jaku Iban',kri:'Krio',lus:'Mizo ṭawng',mn:'Монгол',ba:'Башҡортса',
    tt:'Татарча',ug:'ئۇيغۇرچە',ps:'پښتو',dv:'ދިވެހި',sd:'سنڌي',yi:'ייִדיש',ss:'SiSwati'
  };
  const extra = ('af sq am ar hy as ay az ba eu be bn bho bs bg my ca ceb ny zh zh-TW co hr cs da dv doi nl eo et ee '
    + 'tl fi fr fy gl ka de el gn gu ht ha haw he hi hmn hu is ig ilo id ga it ja jv kn ks km rw gom ko kri ku ckb '
    + 'lo la lv ln lt lg lb mk mai mg ms ml mt mi mr mni lus mn ne no or om ps fa pl pt pa qu ro sm sa gd sr st sn '
    + 'sd si sk sl so es su sw ss sv tg ta tt te th ti ts tr tk uk ur ug uz vi cy xh yi yo zu ace iba yue').split(' ');
  const rtl = new Set(['ar','ckb','dv','fa','he','ks','ps','sd','ug','ur','yi']);
  const key = 'aitmatov-language-v1';
  const packKey = key + ':exhibition7:';
  let current = 'ky';
  let translated = {};
  let request;
  let requestedCode;
  const translations = new Map();
  let staticNodes;

  function languageName(code) {
    if (names[code]) return names[code];
    try {
      const value = new Intl.DisplayNames([code],{type:'language'}).of(code);
      return value.charAt(0).toLocaleUpperCase(code) + value.slice(1);
    } catch { return code; }
  }

  function get(id) {
    const row = text[id];
    return translated[id] ?? row?.[pinned.indexOf(current)] ?? row?.[2] ?? id;
  }

  function apply(code, pack = {}) {
    current = code;
    translated = pack;
    document.documentElement.lang = code;
    document.documentElement.dir = rtl.has(code) ? 'rtl' : 'ltr';
    document.title = get('pageTitle');
    staticNodes.forEach(({node,attribute,value}) => {
      if (attribute) node.setAttribute(attribute,get(value));
      else node.textContent = get(value);
    });
    const display = document.querySelector('#current-language');
    display.textContent = languageName(code);
    display.lang = code;
    document.dispatchEvent(new Event('languagechange'));
  }

  async function translateBatch(entries, code, signal, source) {
    const barrier = '\n\n❖\n\n';
    const url = new URL('https://translate.googleapis.com/translate_a/single');
    url.search = new URLSearchParams({client:'gtx',sl:source,tl:code,dt:'t',q:entries.map(([,value])=>value).join(barrier)});
    const response = await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
    if (!response.ok) throw new Error('Translation unavailable');
    const result = await response.json();
    const values = result[0].map(segment => segment[0]).join('').split('❖').map(value => value.trim());
    if (values.length !== entries.length || values.some(value => !value)) throw new Error('Incomplete translation');
    return Object.fromEntries(entries.map(([id],index)=>[id,values[index]]));
  }

  function makeBatch(entries) {
    const batches = [];
    for (let index=0;index<entries.length;index+=12) batches.push(entries.slice(index,index+12));
    return batches;
  }

  function cachedPack(code) {
    if (translations.has(code)) return translations.get(code);
    try {
      const pack = JSON.parse(localStorage.getItem(packKey + code));
      if (typeof pack?.pageTitle === 'string' && typeof pack?.presentationTitle === 'string') {
        translations.set(code,pack);
        return pack;
      }
    } catch {}
  }

  function start() {
    staticNodes = [['text',null],['label','aria-label'],['placeholder','placeholder'],['alt','alt']].flatMap(([field,attribute]) =>
      [...document.querySelectorAll('[data-'+field+']')].map(node=>({node,attribute,value:node.dataset[field]})));
    const details = document.querySelector('.language-settings');
    const summary = details.querySelector('summary');
    const search = details.querySelector('input');
    const status = document.querySelector('#language-status');
    const collator = new Intl.Collator('und',{sensitivity:'base'});
    const options = new Map();

    function updateOptions() {
      for (const [code,button] of options) button.setAttribute('aria-pressed',String(code === current));
    }

    async function choose(code, close = true) {
      request?.abort();
      requestedCode = code;
      status.textContent = '';
      let pack = cachedPack(code);
      if (!pinned.includes(code) && !pack) {
        const controller = new AbortController();
        request = controller;
        status.textContent = get('loading');
        details.setAttribute('aria-busy','true');
        const timeout = setTimeout(() => controller.abort('timeout'), 12000);
        try {
          const entries = Object.entries(text).map(([id,row])=>[id,row[2]]);
          const catalog = [...new Set([
            ...Object.entries(exhibitionCatalog).flatMap(([category,rows]) => rows.flatMap(entry =>
              [entry[0],entry[1],catalogNote(category,entry)?.[1]].filter(Boolean))),
            ...gameTextRows().map(row => row[1])
          ])];
          const tasks = [
            ...makeBatch(entries).map(batch => [batch,'en']),
            ...makeBatch(catalog.map(value => ['catalog:'+value,value])).map(batch => [batch,'ru'])
          ];
          pack = Object.assign({},...await Promise.all(tasks.map(([batch,source])=>translateBatch(batch,code,controller.signal,source))));
          translations.set(code,pack);
          try { localStorage.setItem(packKey + code,JSON.stringify(pack)); } catch {}
        } catch {
          if (requestedCode === code && controller === request) status.textContent = get('languageError');
          return;
        } finally {
          clearTimeout(timeout);
          if (controller === request) {
            details.removeAttribute('aria-busy');
            request = null;
          }
        }
      }
      if (requestedCode !== code) return;
      status.textContent = '';
      details.removeAttribute('aria-busy');
      apply(code,pack);
      updateOptions();
      try { localStorage.setItem(key,code); } catch {}
      if (close && details.open) {
        details.open = false;
        summary.focus();
      }
    }

    function makeOption(code, container) {
      const button = document.createElement('button');
      button.type = 'button';
      button.lang = code;
      button.dir = 'auto';
      button.textContent = languageName(code);
      button.addEventListener('click',()=>void choose(code));
      options.set(code,button);
      container.append(button);
    }

    const pinnedList = document.querySelector('#pinned-languages');
    const otherList = document.querySelector('#other-languages');
    pinned.forEach(code=>makeOption(code,pinnedList));
    [...new Set(extra)].filter(code=>!pinned.includes(code)).sort((a,b)=>collator.compare(languageName(a),languageName(b)))
      .forEach(code=>makeOption(code,otherList));
    search.addEventListener('input',()=>{
      const term = search.value.trim().toLocaleLowerCase();
      let count = 0;
      for (const [code,button] of options) {
        if (pinned.includes(code)) continue;
        button.hidden = !languageName(code).toLocaleLowerCase().includes(term) && !code.toLowerCase().startsWith(term);
        if (!button.hidden) count++;
      }
      status.textContent = count ? '' : get('noLanguages');
    });
    details.addEventListener('toggle',()=>{
      if (details.open) search.focus({preventScroll:true});
      else { search.value='';search.dispatchEvent(new Event('input')); }
    });
    details.addEventListener('keydown',event=>{
      if (event.key === 'Escape') { details.open = false; summary.focus(); }
    });
    document.addEventListener('click',event=>{
      if (details.open && !details.contains(event.target)) details.open = false;
    });
    let saved;
    try { saved=localStorage.getItem(key); } catch {}
    apply(pinned.includes(saved) ? saved : 'ky');
    updateOptions();
    if (saved && !pinned.includes(saved) && options.has(saved)) void choose(saved,false);
  }

  function catalog(value) {
    if (!value || current === 'ru') return value;
    const row = catalogTranslations[value];
    const column = ['ky','en','kk'].indexOf(current);
    return translated['catalog:'+value] ?? row?.[column] ?? value;
  }

  function note(category, entry) {
    const row = catalogNote(category,entry);
    return localizedRow(row);
  }

  function localizedRow(row) {
    return translated['catalog:' + row?.[1]] ?? row?.[pinned.indexOf(current)] ?? row?.[2] ?? '';
  }

  return {start,get,catalog,note,row:localizedRow,code:()=>current};
})();

locale.start();
