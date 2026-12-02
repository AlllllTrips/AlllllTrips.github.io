// Маршрут поездки. Чтобы поменять даты, тексты или места — правь этот файл.
// ll: [долгота, широта]; p: must — обязательно, opt — если будет время, transport — транспорт, view — смотреть издалека
// wiki: название статьи английской Википедии, откуда берётся фото (если нет — показывается рисунок)
window.TRIP = {
title: "Филиппины, 11 дек – 9 янв",
route: "Манила → Пуэрто-Принсеса → Эль-Нидо → Порт-Бартон → Пуэрто-Принсеса → Пинатубо → Тагайтай → Нячанг",
stops: [
 {id:"manila",start:"2026-12-11",n:1,ru:"Манила",en:"Manila · Taft Avenue",ll:[120.9938,14.5655],dates:"11–13 дек",dur:"2 ночи",zoom:12.5,wiki:"Manila",
  how:"Прилёт 11 декабря в аэропорт NAIA. Жильё: студия в Green Residences, 2241 Taft Avenue, заезд 11 декабря с 14:00, выезд 13 декабря до 12:00.",
  lead:"Отоспаться, купить SIM-карту, снять песо и спокойно погулять по старому городу и набережной.",
  tip:"Если стойки SIM в аэропорту ночью закрыты, до квартиры доедешь через Grab на международной eSIM.",
  todo:[
   {day:"До вылета",items:["Написать хозяйке в Airbnb время прилёта и спросить, как заселиться поздно: ключи, код, охрана на ресепшене"]},
   {day:"11 дек, ночь — прилёт",items:["Паспортный контроль: QR eTravel, билет в Нячанг на 9 января, бронь квартиры","Посмотреть на штампе, до какого числа разрешено остаться","Обменять в аэропорту только $50–100: на Grab и еду","Включить международную eSIM, вызвать Grab до Green Residences, 2241 Taft Ave","Поесть и спать"]},
   {day:"12 дек — дела и город",items:["Купить SIM Globe или Smart и зарегистрировать (паспорт, адрес, билет на выезд)","Обменять основную сумму, ~$700–800, в обменнике торгового центра; сравнить курс в 2–3 местах","Разложить наличные в 2–3 разных места","Погулять: Интрамурос, церковь Сан-Агустин, парк Рисаля","Вечером закат на Manila Bay"]},
   {day:"13 дек — вылет в Пуэрто-Принсесу",items:["Рейс 5J 635 в 9:35, NAIA терминал 3: выехать около 7:00","Деньги на весь Палаван уже на руках: банкоматов на островах мало, в Порт-Бартоне их нет"]}],
  sights:[
   {id:"home",ru:"Твоё жильё",en:"Green Residences, 2241 Taft Ave",ll:[120.9938,14.5655],p:"home",go:"Станция LRT-1 Vito Cruz в 5 минутах пешком.",d:"Студия на 2 ночи. Рядом станция LRT-1 Vito Cruz: по Taft Avenue поезд идёт на север к Интрамуросу."},
   {id:"naia",ru:"Аэропорт NAIA, терминал 3",en:"Ninoy Aquino International Airport",ll:[121.0165,14.5196],p:"transport",go:"Grab, 20–40 минут в зависимости от пробок.",wiki:"Ninoy_Aquino_International_Airport",d:"Сюда прилетаешь 11 декабря. Отсюда 13 декабря рейс в Пуэрто-Принсесу."},
   {id:"intramuros",ru:"Интрамурос и форт Сантьяго",en:"Intramuros, Fort Santiago",ll:[120.9700,14.5946],p:"must",go:"LRT-1 от Vito Cruz до Central Terminal, 4 станции, дальше 10 минут пешком. Или Grab, около 20 минут.",wiki:"Intramuros",d:"Старый испанский город за крепостной стеной. Лучше утром, пока не жарко."},
   {id:"sanagustin",ru:"Церковь Сан-Агустин",en:"San Agustin Church",ll:[120.9752,14.5891],p:"must",go:"Внутри Интрамуроса, 5 минут пешком от форта Сантьяго.",wiki:"San_Agustin_Church_(Manila)",d:"Старейшая каменная церковь Филиппин, внутри Интрамуроса."},
   {id:"rizal",ru:"Парк Рисаля",en:"Rizal Park (Luneta)",ll:[120.9787,14.5826],p:"opt",go:"LRT-1 от Vito Cruz до United Nations, дальше 5 минут пешком.",wiki:"Rizal_Park",d:"Большой центральный парк рядом с Интрамуросом."},
   {id:"museum",ru:"Национальный музей",en:"National Museum of Fine Arts",ll:[120.9813,14.5866],p:"opt",go:"LRT-1 до United Nations, дальше 7 минут пешком через парк Рисаля.",wiki:"National_Museum_of_Fine_Arts_(Manila)",d:"Вход бесплатный, внутри прохладно — хорошее место переждать жару."},
   {id:"binondo",ru:"Бинондо, Чайна-таун",en:"Binondo",ll:[120.9740,14.5995],p:"opt",go:"От Интрамуроса пешком через мост Jones Bridge, около 15 минут. Или Grab.",wiki:"Binondo",d:"Старейший чайна-таун в мире, уличная еда."},
   {id:"baywalk",ru:"Закат на Manila Bay",en:"Manila Baywalk",ll:[120.9830,14.5675],p:"must",go:"Пешком по Vito Cruz на запад к заливу, около 20 минут. Или Grab, 10 минут.",wiki:"Manila_Bay",d:"Набережная Roxas Boulevard, вечером один из лучших закатов."},
   {id:"moa",ru:"SM Mall of Asia",en:"SM Mall of Asia",ll:[120.9822,14.5352],p:"opt",go:"Grab, 15–20 минут на юг вдоль залива.",wiki:"SM_Mall_of_Asia",d:"Огромный торговый центр у залива, тоже с видом на закат."}]},

 {id:"puerto",start:"2026-12-13",n:2,ru:"Пуэрто-Принсеса",en:"Puerto Princesa · ночь перед Эль-Нидо",ll:[118.745,9.742],dates:"13–14 дек",dur:"1 ночь",zoom:12,wiki:"Puerto_Princesa",
  how:"Рейс Cebu Pacific 5J 635: 13 декабря 9:35 из NAIA, терминал 3, прилёт в 11:15. Место 23F, багаж 20 кг.",
  lead:"Ночь перед дорогой в Эль-Нидо: заселиться, вечером набережная.",
  tip:"Жильё на ночь и минивэн 14-го утром — спросить у Джой (она предлагает и то и другое).",
  todo:[{day:"13 дек",items:["Выехать из квартиры в Маниле около 7:00","Регистрация онлайн откроется за 48 часов до вылета","Ночь в Пуэрто-Принсесе (у Джой или рядом с аэропортом)"]},{day:"14 дек",items:["Утром минивэн в Эль-Нидо, ~5–6 ч"]}],
  sights:[
   {id:"ppsairport",ru:"Аэропорт Пуэрто-Принсесы",en:"Puerto Princesa International Airport",ll:[118.759,9.742],p:"transport",go:"Трицикл до центра 10 минут, 50–100 песо.",wiki:"Puerto_Princesa_International_Airport",d:"Прилёт 13 декабря в 11:15."},
   {id:"baywalk_pps",ru:"Набережная",en:"Puerto Princesa Baywalk",ll:[118.727,9.738],p:"opt",photo:"img/baywalk_pps.jpg",credit:"Patrickroque01, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Puerto_Princesa_City_Baywalk_(Puerto_Princesa,_Palawan;_08-03-2023).jpg",go:"Трицикл из центра, 5–10 минут.",d:"Вечерняя прогулка и ужин."}]},

 {id:"elnido",start:"2026-12-14",n:3,ru:"Эль-Нидо",en:"El Nido",ll:[119.4073,11.1784],dates:"14–27 дек",dur:"~2 недели",zoom:11,wiki:"El_Nido,_Palawan",
  how:"Минивэн из Пуэрто-Принсесы, ~5–6 часов, 800 песо (через Джой). Жильё: Sommer's Hill, Корон-Корон, выходить у BCS Store. Заезд с 14:00.",
  lead:"Отвесные известняковые скалы, бирюзовые лагуны и туры A–D по островам. Дальние пляжи — на скутере.",
  tip:"Пробный дайвинг можно сделать и в самом Эль-Нидо: в дайв-центрах на Calle Hama, напрямую дешевле, чем онлайн.",
  sights:[
   {id:"sommers",ru:"Твоё жильё",en:"Sommer's Hill, Corong Corong (BCS Store)",ll:[119.398,11.158],p:"home",go:"Минивэн из Пуэрто-Принсесы высаживает у BCS Store, дальше пешком вверх по холму.",d:"Коттедж Langen. Выходить у магазина BCS Store между постом морской пехоты и заправкой Caltex. Starlink, завтрак, скутер 600 песо/день."},
   {id:"lio",ru:"Пляж Лио",en:"Lio Beach",ll:[119.4161,11.2087],p:"opt",photo:"img/lio.jpg",credit:"LuzViMindaLife, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Beach_with_pier_view.jpg",go:"Скутер, около 20 минут на север по главной дороге, поворот у аэропорта.",d:"Спокойный пляж у аэропорта."},
   {id:"biglagoon",ru:"Big Lagoon",en:"Miniloc Island, Tour A",ll:[119.3205,11.153],p:"must",go:"Только на лодке, тур A. Купить в любом турагентстве в городе или у хозяев жилья; лодки уходят около 9:00 с пляжа Эль-Нидо или Корон-Корон.",wiki:"Miniloc_Island",d:"Заплыв на каяке между стенами скал. Тур A."},
   {id:"smalllagoon",ru:"Small Lagoon",en:"Miniloc Island, Tour A",ll:[119.3214,11.1564],p:"must",photo:"img/smalllagoon.jpg",credit:"Fabio Achilli from Milano, Italy, CC BY 2.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Small_Lagoon,_El_Nido,_Philippines_(36910483526).jpg",go:"Только на лодке, тур A, вместе с Big Lagoon.",d:"Вплыть через узкий проход в скале."},
   {id:"secretlagoon",ru:"Secret Lagoon",en:"Miniloc Island",ll:[119.3127,11.1455],p:"opt",go:"Только на лодке, тур A.",d:"Круглая лагуна за скалой, пролезаешь через щель."},
   {id:"shimizu",ru:"Остров Шимидзу",en:"Shimizu Island, Tour A",ll:[119.305,11.141],p:"opt",photo:"img/shimizu.jpg",credit:"Tuderna, CC BY 3.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Simizu_Island_-_panoramio_(1).jpg",go:"Только на лодке, тур A: обычно здесь обед.",d:"Снорклинг и обед на пляже во время тура A."},
   {id:"commandos",ru:"Seven Commandos Beach",en:"Seven Commandos Beach",ll:[119.371,11.209],p:"opt",photo:"img/commandos.jpg",credit:"David Stanley from Nanaimo, Canada, CC BY 2.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Seven_Commandos_Beach_(48118964686).jpg",go:"Тур A, обычно последняя остановка. Или лодка-такси с пляжа Эль-Нидо.",d:"Пляж с пальмами в бухте, по пути с черепахами."},
   {id:"nacpan",ru:"Пляж Насипан",en:"Nacpan Beach",ll:[119.418,11.322],p:"must",photo:"img/nacpan.jpg",credit:"Fabio Achilli from Milano, Italy, CC BY 2.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Nacpan_Beach,_El_Nido,_Philippines_(37099953655).jpg",go:"Скутер, около часа на север, последние километры грунтовка. Или шаттл из города.",wiki:"Nacpan_Beach",d:"4 км почти пустого пляжа, на скутере около часа."},
   {id:"lascabanas",ru:"Лас-Кабанас",en:"Las Cabañas Beach",ll:[119.39,11.152],p:"must",photo:"img/lascabanas.jpg",credit:"Tuderna, CC BY 3.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Las_Cabanas_Beach_-_panoramio_(1).jpg",go:"Скутер или трицикл, 10 минут на юг от Корон-Корон. На закат прийти к 17:00.",d:"Лучший закат в Эль-Нидо."},
   {id:"corong",ru:"Корон-Корон",en:"Corong Corong",ll:[119.395,11.165],p:"opt",photo:"img/corong.jpg",credit:"Vyacheslav Argenberg, CC BY 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Corong_Corong_Beach,_El_Nido,_Palawan_Island,_Philippines.jpg",go:"Ты здесь живёшь: пешком вниз к воде.",d:"Район с закатами и кафе у воды."},
   {id:"taraw",ru:"Скала Тарау",en:"Taraw Cliff",ll:[119.4085,11.1815],p:"opt",photo:"img/taraw.jpg",credit:"David Stanley from Nanaimo, Canada, CC BY 2.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Taraw_Cliff,_El_Nido.jpg",go:"Тропа начинается в городе за рынком. Гид обязателен: договориться в турофисе в городе. Выходить в 6 утра.",d:"Смотровая над городом, с гидом и рано утром."},
   {id:"sibaltan",ru:"Сибалтан: дайвинг с мантами",en:"Sibaltan, El Nido",ll:[119.476,11.356],p:"opt",go:"Скутер, около часа: на север по главной дороге, потом поворот на восточный берег. Дайв-центр забронировать заранее.",far:true,d:"Пробное погружение без сертификата, около $110. Около часа на скутере на восточный берег. Манты не гарантированы: спроси, видели ли их на этой неделе."}]},

 {id:"portbarton",start:"2026-12-27",n:4,ru:"Порт-Бартон",en:"Port Barton, San Vicente",ll:[119.170,10.406],dates:"27–30 дек",dur:"3 ночи",zoom:12.5,wiki:"San_Vicente,_Palawan",
  how:"Минивэн из Эль-Нидо, около 3–4 часов. Приходит на остановку у въезда в деревню, дальше пешком.",
  lead:"Тихая деревня у бухты: черепахи, острова с морскими звёздами и водопад в джунглях. Дешевле и спокойнее Эль-Нидо.",
  tip:"Банкоматов нет, свет и интернет иногда пропадают. Возьми наличные с запасом и скачай нужное для работы заранее.",
  sights:[
   {id:"pbvan",ru:"Остановка минивэнов",en:"Port Barton van terminal",ll:[119.172,10.404],p:"transport",go:"Минивэн высаживает здесь, до пляжа 5–10 минут пешком.",d:"Сюда приходят минивэны из Эль-Нидо и отсюда уходят в Пуэрто-Принсесу."},
   {id:"pbbeach",ru:"Пляж Порт-Бартона",en:"Port Barton Beach",ll:[119.168,10.407],p:"must",photo:"img/pbbeach.jpg",credit:"Vyacheslav Argenberg, CC BY 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:San_Vicente,_Port_Barton_Beach,_Palawan,_Philippines.jpg",go:"Центр деревни, всё пешком.",d:"Главный пляж деревни, кафе у воды и закаты."},
   {id:"turtles",ru:"Черепахи и риф",en:"Turtle Spot, island hopping",ll:[119.135,10.43],p:"must",photo:"img/turtles.jpg",credit:"Fabio Achilli from Milano, Italy, CC BY 2.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Turtle_Point,_Port_Barton,_Philippines_(36291809063).jpg",go:"Тур по островам (island hopping): купить у лодочников на пляже, 1200–1500 песо, отправление около 9:00.",d:"На туре по островам плаваешь с маской рядом с морскими черепахами."},
   {id:"starfish",ru:"Остров морских звёзд",en:"Starfish Island",ll:[119.112,10.418],p:"opt",go:"Входит в тур по островам, вместе с черепахами.",d:"Мелководье с морскими звёздами, входит в тур по островам."},
   {id:"whitebeach",ru:"White Beach",en:"White Beach, Port Barton",ll:[119.152,10.432],p:"opt",photo:"img/whitebeach.jpg",credit:"Fabio Achilli from Milano, Italy, CC BY 2.0",creditUrl:"https://commons.wikimedia.org/wiki/File:White_Beach,_Port_Barton,_Philippines_(36963996471).jpg",go:"Тропа от северного края пляжа, около 40 минут пешком. Или лодка с пляжа.",d:"Пляж с пальмами, пешком около 40 минут по тропе или на лодке."},
   {id:"pamuayan",ru:"Водопад Памуаян",en:"Pamuayan Falls",ll:[119.188,10.385],p:"opt",go:"Тропа на юг от деревни, около часа пешком. Взять воду и обувь для речки.",d:"Небольшой водопад в джунглях, около часа пешком. Можно купаться."}]},

 {id:"puerto2",start:"2026-12-30",n:5,ru:"Пуэрто-Принсеса",en:"Puerto Princesa · Новый год",ll:[118.735,9.745],dates:"30 дек – 3 янв",dur:"4 ночи",zoom:9.5,wiki:"Puerto_Princesa",
  how:"Минивэн из Порт-Бартона, около 3–4 часов, до терминала San Jose. Оттуда трицикл до жилья.",
  lead:"Подземная река, острова бухты Хонда, светлячки на реке Ивахиг и Новый год на набережной.",
  tip:"На Подземную реку пускают ограниченное число людей в день. Тур с разрешением бери сразу по приезде или заранее.",
  flag:"3 янв 11:59 паром 2GO → 4 янв 14:00 Манила",
  todo:[
   {day:"30 дек",items:["Заселиться, забронировать тур на Подземную реку и вечер со светлячками"]},
   {day:"31 дек",items:["Тур на Подземную реку, Сабанг","Вечером Новый год: набережная, фейерверки"]},
   {day:"1–2 янв",items:["Острова бухты Хонда","Вечером светлячки на реке Ивахиг (лучше без луны)"]},
   {day:"3 янв",items:["К 9:00 в порт: паром 2GO в 11:59, бизнес-класс","Взять воду, перекус и пауэрбанк на 26 часов"]}],
  sights:[
   {id:"undergroundriver",ru:"Подземная река",en:"Puerto Princesa Subterranean River",ll:[118.9265,10.1925],p:"must",go:"Тур на день: забирают от жилья в 6–7 утра, 1,5–2 часа до Сабанга, там лодка к пещере. Купить в турагентстве по приезде или через жильё.",wiki:"Puerto_Princesa_Subterranean_River_National_Park",d:"Река под горой, на лодке около 45 минут внутри пещеры. Тур на день из города, разрешение входит в цену."},
   {id:"sabang",ru:"Пляж Сабанг",en:"Sabang Beach",ll:[118.937,10.199],p:"opt",photo:"img/sabang.jpg",credit:"Patrickroque01, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Sabang_Beach_front_west_(Cabayugan,_Puerto_Princesa,_Palawan;_08-04-2023).jpg",go:"Входит в тур на Подземную реку.",d:"Отсюда лодки везут к входу в пещеру."},
   {id:"hondabay",ru:"Острова бухты Хонда",en:"Honda Bay",ll:[118.81,9.87],p:"opt",go:"Тур на день: забирают около 8:00, лодки уходят с пристани Sta. Lourdes, 20 минут от города.",wiki:"Honda_Bay",d:"Тур по маленьким островам: снорклинг, белый песок."},
   {id:"fireflies",ru:"Светлячки на реке Ивахиг",en:"Iwahig River firefly watching",ll:[118.66,9.75],p:"must",photo:"img/fireflies.jpg",credit:"Filipinayzd, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Iwahig_River,_Puerto_Princesa.jpg",go:"Вечерний тур с трансфером, около 30 минут от города. Забронировать через жильё или турагентство.",d:"Ночью на лодке по мангровой реке: тысячи светлячков на деревьях. Около часа."},
   {id:"port2go",ru:"Порт, паром 2GO",en:"Puerto Princesa Port",ll:[118.724,9.736],p:"transport",photo:"img/port2go.jpg",credit:"Joannerfabregas, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:2Go_Travel_02.JPG",go:"Трицикл из центра, около 10 минут. Быть к 9:00.",d:"3 января в 11:59 паром 2GO в Манилу, около 26 часов, прибытие 4 января в 14:00."}]},

 {id:"angeles",start:"2027-01-04",n:6,ru:"Анхелес и Пинатубо",en:"Angeles City · Clark",ll:[120.588,15.145],dates:"4–6 янв",dur:"2 ночи",zoom:10,wiki:"Mount_Pinatubo",
  how:"Паром приходит в порт North Harbor 4 января около 14:00. Оттуда Grab до Анхелеса, около 2 часов, или автобус Victory Liner из Кубао, около 2–3 часов.",
  lead:"База для похода к кратеру Пинатубо: жильё дешевле, много кафе, рядом аэропорт Кларк.",
  tip:"Тур забирает около 4 утра, у кратера можно быть только до полудня. За неделю уточни, открыт ли маршрут.",
  flag:"5 янв — Пинатубо, выезд около 4:00",
  sights:[
   {id:"northharbor",ru:"Порт North Harbor",en:"Manila North Harbor, Pier 4",ll:[120.958,14.611],p:"transport",go:"Паром приходит сюда. Дальше Grab до Анхелеса, около 2 часов.",far:true,wiki:"Manila_North_Harbor",d:"Сюда приходит паром 2GO 4 января."},
   {id:"capas",ru:"Старт похода, Капас",en:"Sta. Juliana, Capas, Tarlac",ll:[120.47,15.35],p:"transport",go:"Тур забирает от жилья около 4:00, около 1,5 часа до Капаса.",wiki:"Capas",d:"Регистрация, отсюда джипы 4×4 по застывшему пеплу."},
   {id:"pinatubo",ru:"Кратер Пинатубо",en:"Mt. Pinatubo Crater Lake",ll:[120.35,15.142],p:"must",go:"Только с туром: от Капаса джип 4×4 около часа, дальше пешком 1,5–2 часа.",wiki:"Mount_Pinatubo",d:"Бирюзовое озеро в кратере вулкана 1991 года. Час на джипе и 1,5–2 часа пешком."}]},

 {id:"tagaytay",start:"2027-01-06",n:7,ru:"Тагайтай",en:"Tagaytay",ll:[120.962,14.1135],dates:"6–8 янв",dur:"2 ночи",zoom:11,wiki:"Taal_Volcano",
  how:"Из Анхелеса автобусом до Манилы (Кубао или Пасай), Grab до PITX и автобус до Olivarez, всего 4–5 часов. Grab напрямую около 3 часов.",
  lead:"Город на хребте над озером Таал: прохладно, смотровые и вид на вулкан сверху.",
  tip:"На остров с вулканом не пускают. Лучшие виды на Таал — с People's Park и Picnic Grove. Городок Таал можно посмотреть за день.",
  flag:"Остров вулкана закрыт для посещения",
  sights:[
   {id:"pitx",ru:"Автовокзал PITX",en:"Parañaque Integrated Terminal Exchange",ll:[120.9913,14.5101],p:"transport",go:"Из Анхелеса автобус до Пасая или Кубао, оттуда Grab до PITX. Автобусы на Тагайтай каждые 15–30 минут, 1,5–2 часа.",far:true,wiki:"Parañaque_Integrated_Terminal_Exchange",d:"Отсюда автобусы на Тагайтай."},
   {id:"olivarez",ru:"Olivarez / Ротонда",en:"Olivarez Plaza, Tagaytay Rotonda",ll:[120.962,14.1135],p:"transport",photo:"img/olivarez.jpg",credit:"Patrick Roque (talk) (Uploads), CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Aguinaldo_Highway_-_Tagaytay_rotonda_(Tagaytay,_Cavite;_2017-03-16).jpg",go:"Автобус из PITX высаживает здесь.",d:"Главный перекрёсток: автобусы, джипни, рынки, магазины."},
   {id:"skyranch",ru:"Sky Ranch",en:"Sky Ranch Tagaytay",ll:[120.9376,14.0953],p:"must",photo:"img/skyranch.jpg",credit:"PagesAndPathsPH, CC0",creditUrl:"https://commons.wikimedia.org/wiki/File:Sky_Ranch_Tagaytay_at_Sunset.jpg",go:"Джипни или трицикл от Olivarez на запад, около 10 минут. Пешком около 25 минут.",d:"Парк аттракционов с колесом обозрения над озером."},
   {id:"mahogany",ru:"Рынок Mahogany",en:"Mahogany Beef Market",ll:[120.932,14.1038],p:"must",photo:"img/mahogany.jpg",credit:"Ralff Nestor Nacor, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Tagaytay_Bulalo_in_Mahogany_Market,_July_2025_(3).jpg",go:"Трицикл от Olivarez, около 10 минут.",d:"Бульало — горячий говяжий суп, местная классика."},
   {id:"picnic",ru:"Picnic Grove",en:"Tagaytay Picnic Grove",ll:[120.9988,14.1247],p:"must",photo:"img/picnic.jpg",credit:"Ralff Nestor Nacor, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Tagaytay_Picnic_Grove_April_2022.jpg",go:"Джипни на восток по Tagaytay–Calamba Road или трицикл, около 15 минут.",d:"Смотровая на склоне, зиплайн и прогулки верхом."},
   {id:"peoplespark",ru:"People's Park in the Sky",en:"People's Park in the Sky",ll:[121.0219,14.1414],p:"must",go:"Трицикл или Grab от Olivarez на восток, около 20 минут.",wiki:"People's_Park_in_the_Sky",d:"Самая высокая точка Тагайтая, недостроенный особняк Маркоса и вид на 360°."},
   {id:"volcano",ru:"Вулкан Таал",en:"Taal Volcano Island",ll:[120.997,14.010],p:"view",go:"Только смотреть: со смотровых People's Park, Picnic Grove и Sky Ranch.",wiki:"Taal_Volcano",d:"Смотреть только со стороны: высадка на остров запрещена."},
   {id:"lorel",ru:"Лорел, берег у вулкана",en:"Laurel, Batangas",ll:[120.93,14.05],p:"opt",go:"Grab или нанятый трицикл вниз к озеру, около 40 минут.",wiki:"Laurel,_Batangas",d:"Западный берег озера, отсюда вулкан ближе всего. Около 40 минут от Тагайтая."},
   {id:"caleruega",ru:"Церковь Калеруэга",en:"Caleruega Church",ll:[120.8477,14.0818],p:"opt",photo:"img/caleruega.jpg",credit:"Ralff Nestor Nacor, CC BY-SA 4.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Caleruega_Church,_Nasugbu,_Batangas.jpg",go:"Grab на запад, около 30 минут.",d:"Часовня на холме, подвесной мост. Примерно 30 минут на машине."},
   {id:"taaltown",ru:"Городок Таал на день",en:"Taal Heritage Town",ll:[120.9248,13.8807],p:"opt",go:"Grab около 1,5 часа в одну сторону, или автобус через Лемери.",far:true,wiki:"Taal,_Batangas",d:"Испанские особняки и огромная базилика. Около 1,5 часа в одну сторону."}]},

 {id:"departure",start:"2027-01-08",n:8,ru:"Манила, вылет",en:"Manila → Nha Trang",ll:[121.0045,14.5086],dates:"8–9 янв",dur:"ночь в аэропорту",zoom:13,wiki:"Ninoy_Aquino_International_Airport",wiki:"Ninoy_Aquino_International_Airport",
  how:"Из Тагайтая до аэропорта NAIA около 2 часов на Grab, или автобус до PITX и дальше Grab.",
  lead:"9 января в 3:45 вылет в Нячанг с пересадкой в Хошимине. Терминал 1.",
  tip:"Штамп в паспорте: проверь, до какого числа разрешено остаться. Если меньше 9 января, продли визу онлайн заранее.",
  todo:[
   {day:"8 янв",items:["Днём выехать из Тагайтая","Потратить или поменять оставшиеся песо","К 00:45 быть в терминале 1"]},
   {day:"9 янв, 3:45 — вылет",items:["Рейс H1 4056 в Хошимин","В Хошимине пройти границу, забрать багаж и перейти в терминал 1","8:10 рейс H1 3226 в Нячанг"]}],
  sights:[
   {id:"naia2",ru:"Аэропорт NAIA, терминал 1",en:"Ninoy Aquino International Airport",ll:[121.0045,14.5086],p:"transport",go:"Grab из Тагайтая, около 2 часов. В терминале быть к 00:45.",wiki:"Ninoy_Aquino_International_Airport",d:"Терминал 1. Вылет 9 января в 3:45."}]},

 {id:"nhatrang",start:"2027-01-09",n:9,ru:"Нячанг",en:"Nha Trang, Vietnam",ll:[109.19,12.24],dates:"с 9 янв",dur:"до 30 дней",zoom:11.5,wiki:"Nha_Trang",
  how:"Прилёт в аэропорт Камрань, до города 35 км.",
  lead:"Дальше Вьетнам: море и горы над бухтой. Домой — прямой рейс Air Astana.",
  tip:"Без визы с паспортом Казахстана — до 30 дней.",
  sights:[
   {id:"honchong",ru:"Хон Чонг",en:"Hon Chong",ll:[109.206,12.272],p:"opt",photo:"img/honchong.jpg",credit:"Vinhtantran, CC BY-SA 3.0",creditUrl:"https://commons.wikimedia.org/wiki/File:Hon_Chong_from_Co_Tien_beach.JPG",go:"Grab из центра, около 10 минут на север.",d:"Скалы над морем на севере города."},
   {id:"ponagar",ru:"Башни По Нагар",en:"Po Nagar",ll:[109.195,12.265],p:"opt",go:"Grab, около 10 минут на север, по пути к Хон Чонг.",wiki:"Po_Nagar",d:"Храм чамов VIII–XIII веков."},
   {id:"camranh",ru:"Аэропорт Камрань",en:"Cam Ranh Airport",ll:[109.219,11.998],p:"transport",go:"Такси или Grab до центра, 40–60 минут.",wiki:"Cam_Ranh_International_Airport",d:"Сюда прилетаешь. До города 40–60 минут."}]}
],
// Отрезки пути по порядку. to — остановка, куда ведёт отрезок; kind: air — самолёт (прямая), land — по дороге, sea — паром.
// pts: [долгота, широта] — откуда и куда (для парома — путь по воде через точки).
// Линии по дорогам лежат в routes.js; после правки отрезков пересчитать: node tools/build-routes.mjs
legs: [
 {to:"puerto",kind:"air",what:"Самолёт Cebu Pacific 5J 635",time:"1 ч 40 мин",from:"NAIA, терминал 3",at:"аэропорт Пуэрто-Принсесы",pts:[[121.0165,14.5196],[118.759,9.742]]},
 {to:"elnido",kind:"land",what:"Минивэн",time:"5–6 ч",from:"Пуэрто-Принсеса",at:"Эль-Нидо, Корон-Корон",pts:[[118.745,9.742],[119.3975,11.1625]]},
 {to:"portbarton",kind:"land",what:"Минивэн",time:"3–4 ч",from:"Эль-Нидо",at:"остановка у въезда в деревню",pts:[[119.3975,11.1625],[119.172,10.404]]},
 {to:"puerto2",kind:"land",what:"Минивэн",time:"3–4 ч",from:"Порт-Бартон",at:"терминал San Jose",pts:[[119.172,10.404],[118.7557,9.8178]]},
 {to:"angeles",kind:"sea",what:"Паром 2GO",time:"≈ 26 ч",from:"порт Пуэрто-Принсесы",at:"порт North Harbor, Манила",
  pts:[[118.724,9.736],[118.735,9.715],[118.765,9.708],[119.10,9.90],[119.75,10.30],[120.40,11.00],[120.55,12.00],[120.55,12.70],[120.22,13.20],[120.20,13.42],[120.38,13.58],[120.50,13.66],[120.46,14.02],[120.52,14.22],[120.64,14.33],[120.78,14.47],[120.92,14.585],[120.958,14.611]]},
 {to:"angeles",kind:"land",what:"Grab или автобус Victory Liner",time:"2–3 ч",from:"North Harbor",at:"Анхелес",pts:[[120.958,14.611],[120.588,15.145]]},
 {to:"tagaytay",kind:"land",what:"Автобус через Манилу или Grab",time:"3–5 ч",from:"Анхелес",at:"Olivarez, Тагайтай",pts:[[120.588,15.145],[120.962,14.1135]]},
 {to:"departure",kind:"land",what:"Grab",time:"≈ 2 ч",from:"Тагайтай",at:"NAIA, терминал 1",pts:[[120.962,14.1135],[121.0045,14.5086]]},
 {to:"nhatrang",kind:"air",what:"Рейс H1 4056 в Хошимин",time:"≈ 2 ч 20 мин",from:"NAIA, терминал 1",at:"Хошимин",pts:[[121.0045,14.5086],[106.652,10.818]]},
 {to:"nhatrang",kind:"air",what:"Рейс H1 3226 в Нячанг",time:"≈ 1 ч",from:"Хошимин",at:"аэропорт Камрань",pts:[[106.652,10.818],[109.219,11.998]]},
 {to:"nhatrang",kind:"land",what:"Такси или Grab",time:"40–60 мин",from:"аэропорт Камрань",at:"Нячанг",pts:[[109.219,11.998],[109.19,12.24]]}]
};
