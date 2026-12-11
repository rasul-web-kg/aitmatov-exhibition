const exhibitionCatalog = {
  books: [
    ['Джамиля','Повесть','books/jamila','История Джамили и Данияра, рассказанная юным Сеитом.'],
    ['И дольше века длится день','Роман','books/day','Также издавался под названием «Буранный полустанок».'],
    ['Белый пароход','Повесть','books/white-ship','Мальчик с лесного кордона мечтает добраться до белого парохода.'],
    ['Плаха','Роман','books/plakha'],
    ['Первый учитель','Повесть','books/first-teacher','Учитель Дюйшен открывает школу в селе и помогает Алтынай продолжить учёбу.'],
    ['Тавро Кассандры','Роман','books/cassandra'],
    ['Когда падают горы','Роман','catalog/cover-01','Другое название романа — «Вечная невеста».'],
    ['Земля и флейта','Роман','catalog/cover-02','Рукопись обнаружена в архиве писателя в 2012 году.'],
    ['Лицом к лицу','Повесть','catalog/cover-03'],
    ['Верблюжий глаз','Повесть','catalog/cover-04'],
    ['Тополёк мой в красной косынке','Повесть','catalog/cover-05'],
    ['Материнское поле','Повесть','catalog/cover-06'],
    ['Прощай, Гульсары!','Повесть','catalog/cover-07'],
    ['Ранние журавли','Повесть','catalog/cover-08'],
    ['Пегий пёс, бегущий краем моря','Повесть','catalog/cover-09'],
    ['Белое облако Чингисхана','Повесть','catalog/cover-10'],
    ['Легенда о птице Доненбай','Легенда из романа','catalog/cover-11'],
    ['Мать-олениха','Легенда из повести','catalog/cover-12'],
    ['Газетчик Дзюйо','Рассказ','catalog/cover-13'],
    ['Ашым','Рассказ','catalog/cover-14'],
    ['Соперники','Рассказ','catalog/cover-15'],
    ['На реке Байдамтал','Рассказ','catalog/cover-16'],
    ['Белый дождь','Рассказ','catalog/cover-17'],
    ['Сыпайчи','Рассказ','catalog/cover-18'],
    ['Солдатёнок','Рассказ','catalog/cover-19'],
    ['Свидание с сыном','Рассказ','catalog/cover-20'],
    ['Красное яблоко','Рассказ','catalog/cover-21'],
    ['Плач перелётной птицы','Рассказ','catalog/cover-22'],
    ['Бахиана','Рассказ','catalog/cover-23'],
    ['Восхождение на Фудзияму','Пьеса','catalog/cover-24','Написана в соавторстве с Калтаем Мухамеджановым.'],
    ['Повести гор и степей','Сборник','catalog/cover-25'],
    ['В соавторстве с землёю и водою…','Сборник','catalog/cover-26'],
    ['Детство в Киргизии','Воспоминания','catalog/cover-27'],
    ['Плач охотника над пропастью','Книга-диалог','catalog/cover-28','В соавторстве с Мухтаром Шахановым.'],
    ['Ода величию духа','Книга-диалог','catalog/cover-29','В соавторстве с Дайсаку Икэдой.'],
    ['Встреча с одним бахаи','Беседа с Фейзоллой Намдаром','catalog/cover-30'],
    ['Богоматерь в снегах','Фрагмент незавершённого романа','catalog/cover-31'],
    ['Сказки','Сборник','catalog/cover-32']
  ],
  films: [
    ['Первый учитель','Фильм','films/first-teacher','Режиссёр Андрей Кончаловский. По одноимённой повести.'],
    ['Белый пароход','Фильм','films/white-ship','Режиссёр Болотбек Шамшиев. По одноимённой повести.'],
    ['Красная косынка','Турецкий фильм','films/red-headscarf','Режиссёр Атыф Йылмаз. По повести «Тополёк мой в красной косынке».'],
    ['Перевал','Фильм','films/pass','По повести «Тополёк мой в красной косынке».'],
    ['Зной','Фильм','films/heat','По повести «Верблюжий глаз». Режиссёр Лариса Шепитько.'],
    ['Материнское поле','Фильм','catalog/cover-33'],
    ['Бег иноходца','Фильм','films/pacer','По повести «Прощай, Гульсары!».'],
    ['Джамиля','Фильм Ирины Поплавской','catalog/cover-34'],
    ['Я — Тянь-Шань','Фильм','catalog/cover-35'],
    ['Солдатёнок','Фильм','catalog/cover-36'],
    ['Эхо любви','Фильм','catalog/cover-37'],
    ['Красное яблоко','Фильм','catalog/cover-38'],
    ['Арман','Фильм','catalog/cover-39','По рассказу «Свидание с сыном».'],
    ['Тополёк мой в красной косынке','Фильм','catalog/cover-40'],
    ['Ранние журавли','Фильм','catalog/cover-41'],
    ['Восхождение на Фудзияму','Фильм','catalog/cover-42'],
    ['Смерч','Фильм','catalog/cover-43'],
    ['Плач волчицы','Фильм','catalog/cover-44','По роману «Плаха». Режиссёр Дооронбек Садырбаев.'],
    ['Манкурт','Фильм','catalog/cover-45','По мотивам романа «И дольше века длится день».'],
    ['Плач перелётной птицы','Фильм','catalog/cover-46'],
    ['Пегий пёс, бегущий краем моря','Фильм','catalog/cover-47'],
    ['Джамиля','Фильм 1994 года','catalog/cover-48'],
    ['Буранный полустанок','Фильм','catalog/cover-49'],
    ['Плач матери о манкурте','Фильм','catalog/cover-50'],
    ['Прощай, Гульсары!','Фильм 2008 года','catalog/cover-51','Режиссёр Ардак Амиркулов.'],
    ['За белым облаком','Фильм','catalog/cover-52','По повести «Белое облако Чингисхана».'],
    ['Когда падают горы','Сериал','catalog/cover-53','По роману «Когда падают горы» («Вечная невеста»).'],
    ['Красная косынка','Турецкий сериал','catalog/cover-54','Также известен под названием «Подарок судьбы».'],
    ['Джамиля','Сериал, Шри-Ланка','catalog/cover-55'],
    ['Тополёк мой в красной косынке','Фильм Узбекистана и Кыргызстана','catalog/cover-56','Оригинальное название — Sarvqomat dilbarim.'],
    ['Шамбала','Фильм','catalog/cover-57','По повести «Белый пароход». Режиссёр Артыкпай Суюндуков.']
  ]
};

const catalogReading = {
  'Джамиля': ['https://www.litres.ru/book/chingiz-aytmatov/dzhamilya-132550/chitat-onlayn/', 'read'],
  'И дольше века длится день': ['https://www.litres.ru/book/chingiz-aytmatov/i-dolshe-veka-dlitsya-den-132343/chitat-onlayn/', 'read'],
  'Белый пароход': ['https://www.litres.ru/book/chingiz-aytmatov/belyy-parohod-132370/chitat-onlayn/', 'read'],
  'Плаха': ['https://www.litres.ru/book/chingiz-aytmatov/plaha-132358/chitat-onlayn/', 'read'],
  'Первый учитель': ['https://www.litres.ru/book/chingiz-aytmatov/pervyy-uchitel-132552/chitat-onlayn/', 'read'],
  'Тавро Кассандры': ['https://azbooka.ru/books/tavro-kassandry-bfvd', 'publisher'],
  'Когда падают горы': ['https://www.litres.ru/book/chingiz-aytmatov/kogda-padaut-gory-141180/chitat-onlayn/', 'read'],
  'Тополёк мой в красной косынке': ['https://www.litres.ru/book/chingiz-aytmatov/topolek-moy-v-krasnoy-kosynke-132553/chitat-onlayn/', 'read'],
  'Материнское поле': ['https://www.litres.ru/book/chingiz-aytmatov/materinskoe-pole-73485208/chitat-onlayn/', 'read'],
  'Прощай, Гульсары!': ['https://www.litres.ru/book/chingiz-aytmatov/proschay-gulsary-132572/chitat-onlayn/', 'read'],
  'Ранние журавли': ['https://www.litres.ru/book/chingiz-aytmatov/rannie-zhuravli-132574/chitat-onlayn/', 'read'],
  'Пегий пёс, бегущий краем моря': ['https://www.litres.ru/book/chingiz-aytmatov/pegiy-pes-beguschiy-kraem-morya-132533/chitat-onlayn/', 'read']
};

const catalogVideos = {
  'Первый учитель|Фильм': 'mw-fE1WO5oU',
  'Белый пароход|Фильм': 'jTEu2c99yHo',
  'Красная косынка|Турецкий фильм': '7Zr7j21cdBY',
  'Перевал|Фильм': 'cOvGrV_TfgI',
  'Бег иноходца|Фильм': 'XVfArrDM6eY',
  'Зной|Фильм': 'ymDhtsZYw1U',
  'Материнское поле|Фильм': 't4-XlgV3-Jc',
  'Джамиля|Фильм Ирины Поплавской': 'ga637B1vGjs',
  'Солдатёнок|Фильм': 'rgGXATcMluU',
  'Красное яблоко|Фильм': 'xerQGiZ6kSw',
  'Ранние журавли|Фильм': 'x85KNpKIzqM',
  'Шамбала|Фильм': 'W28tiF0knxc'
};

function catalogDestination(category, title, type) {
  if (category === 'books') {
    return catalogReading[title] ?? [
      'https://www.litres.ru/search/?q=' + encodeURIComponent('Чингиз Айтматов ' + title),
      'findBook'
    ];
  }
  const video = catalogVideos[title + '|' + type];
  return video ? ['https://www.youtube.com/watch?v=' + video, 'watch'] : [
    'https://www.youtube.com/results?search_query=' + encodeURIComponent(title + ' ' + type + ' Айтматов'),
    'findFilm'
  ];
}
