// Грамматика для поездки: короткое правило и задания «вставь слово».
// q: [предложение с ___, [верный, неверные…], перевод, почему]
window.GRAMMAR = [
 { id: "polite", t: "Вежливые просьбы", s: "Can I…? Could you…? I'd like…",
   rule: `<p>Просьба по-английски почти всегда вопрос, а не приказ.</p><ul>
   <li><b>Can I have</b> a coffee? — Можно мне кофе?</li><li><b>Could you</b> help me? — Не могли бы вы помочь? (вежливее, чем can)</li>
   <li><b>I'd like</b> a room for two nights. — Я бы хотел номер на две ночи. (I'd like = I would like)</li>
   <li>После can / could / would — глагол без to: could you <b>open</b>, не could you to open.</li></ul>`,
   q: [["___ I have the bill, please?", ["Can", "Do", "Am"], "Можно счёт, пожалуйста?", "Просьба о себе — Can I…?"],
       ["Could you ___ the window?", ["open", "to open", "opening"], "Не могли бы вы открыть окно?", "После could глагол без to."],
       ["I'd ___ a table for one.", ["like", "want to", "liking"], "Мне столик на одного.", "I'd like + что хочешь."],
       ["___ you call a taxi for me?", ["Could", "Are", "Did"], "Вызовете мне такси?", "Could you… — вежливая просьба к другому."],
       ["I would like ___ check in.", ["to", "—", "for"], "Я бы хотел заселиться.", "I'd like + to + глагол."],
       ["Can I ___ by card?", ["pay", "paying", "to pay"], "Можно оплатить картой?", "После can — глагол без to."],
       ["___ I leave my bag here?", ["Can", "Do", "Is"], "Можно оставить тут сумку?", "Разрешение — Can I…?"],
       ["Could you speak more ___, please?", ["slowly", "slow", "slower more"], "Говорите медленнее, пожалуйста.", "Как говорить — наречие на -ly."]] },
 { id: "questions", t: "Вопросы", s: "Where / How much / What time / How long",
   rule: `<p>Вопросительное слово впереди, потом is/are или do/does.</p><ul>
   <li><b>Where is</b> the pier? — Где пристань?</li><li><b>How much is</b> it? / <b>How much are</b> the tickets? — один предмет is, много are</li>
   <li><b>What time does</b> the van leave? — Во сколько отправляется минивэн?</li><li><b>How long does</b> it take? — Сколько ехать?</li>
   <li><b>Is there</b> an ATM near here? — Есть тут банкомат?</li></ul>`,
   q: [["Where ___ the toilet?", ["is", "are", "does"], "Где туалет?", "Один предмет — is."],
       ["How much ___ these mangoes?", ["are", "is", "do"], "Сколько стоят эти манго?", "Много — are."],
       ["What time ___ the boat leave?", ["does", "is", "do"], "Во сколько уходит лодка?", "С глаголом leave вопрос через does (лодка — одна)."],
       ["How long ___ it take to El Nido?", ["does", "is", "are"], "Сколько ехать до Эль-Нидо?", "How long does it take…"],
       ["___ there a pharmacy near here?", ["Is", "Are", "Does"], "Тут есть аптека?", "Is there + один предмет."],
       ["___ there any vans to Port Barton today?", ["Are", "Is", "Do"], "Сегодня есть минивэны в Порт-Бартон?", "Are there + много."],
       ["Where ___ I buy a SIM card?", ["can", "am", "does"], "Где купить SIM-карту?", "Где можно… — Where can I…"],
       ["___ do you recommend?", ["What", "Where", "How"], "Что посоветуете?", "Что — What."]] },
 { id: "past", t: "Прошедшее время", s: "lost, missed, didn't arrive",
   rule: `<p>Для того, что уже случилось, — Past Simple.</p><ul>
   <li>Обычные глаголы + <b>-ed</b>: book → <b>booked</b>, miss → <b>missed</b>, arrive → <b>arrived</b></li>
   <li>Неправильные надо знать: lose → <b>lost</b>, leave → <b>left</b>, pay → <b>paid</b>, buy → <b>bought</b>, forget → <b>forgot</b></li>
   <li>Отрицание: <b>didn't</b> + глагол как в словаре: My bag <b>didn't arrive</b> (не didn't arrived)</li>
   <li>Вопрос: <b>Did</b> you see my phone?</li></ul>`,
   q: [["I ___ my phone in the taxi.", ["left", "leaved", "leave"], "Я оставил телефон в такси.", "leave → left (неправильный)."],
       ["My bag didn't ___.", ["arrive", "arrived", "arriving"], "Мой багаж не прилетел.", "После didn't — форма из словаря."],
       ["I ___ a room on Airbnb.", ["booked", "book", "bookt"], "Я забронировал комнату на Airbnb.", "book + -ed."],
       ["I ___ my passport!", ["lost", "losed", "lose"], "Я потерял паспорт!", "lose → lost."],
       ["We ___ the van. When is the next one?", ["missed", "miss", "did miss"], "Мы опоздали на минивэн. Когда следующий?", "miss + -ed."],
       ["I already ___ for the tour.", ["paid", "payed", "pay"], "Я уже оплатил тур.", "pay → paid."],
       ["___ you see a black bag here?", ["Did", "Do", "Was"], "Вы не видели здесь чёрную сумку?", "Вопрос о прошлом — Did."],
       ["I ___ water at the shop.", ["bought", "buyed", "buy"], "Я купил воду в магазине.", "buy → bought."]] },
 { id: "future", t: "Планы и будущее", s: "I'm going to… / I'll… / I'm leaving tomorrow",
   rule: `<p>Три способа сказать о будущем:</p><ul>
   <li>План, решённый заранее: <b>I'm going to</b> visit the lagoons.</li>
   <li>Решил прямо сейчас: OK, <b>I'll take</b> it. — Беру. / <b>I'll</b> call you.</li>
   <li>Точная договорённость, билет: <b>I'm leaving</b> on January 9th. — Я уезжаю 9 января.</li></ul>`,
   q: [["OK, I ___ take this one.", ["'ll", "am", "going"], "Ладно, беру этот.", "Решение в моменте — I'll."],
       ["Tomorrow I'm ___ to go to Nacpan beach.", ["going", "will", "go"], "Завтра я собираюсь на пляж Насипан.", "План — be going to."],
       ["I'm ___ Manila on January 3rd.", ["leaving", "leave", "will leaving"], "Я уезжаю из Манилы 3 января.", "Договорённость, есть билет — am leaving."],
       ["It's hot. I ___ have a mango shake.", ["'ll", "going", "am"], "Жарко. Возьму манго-шейк.", "Решил сейчас — I'll."],
       ["We're going to ___ island hopping.", ["do", "doing", "to do"], "Мы собираемся покататься по островам.", "going to + глагол из словаря."],
       ["What ___ you going to do tomorrow?", ["are", "do", "will"], "Что ты собираешься делать завтра?", "Вопрос: are you going to…"],
       ["I ___ be back at 6.", ["'ll", "am", "going"], "Я вернусь к 6.", "Обещание — I'll."],
       ["My flight ___ at 3:45 in the morning.", ["leaves", "is leave", "leaving"], "Мой рейс в 3:45 утра.", "Расписание — Present Simple: leaves."]] },
 { id: "articles", t: "a / an / the / some", s: "a room, the bill, some water",
   rule: `<ul><li><b>a</b> — один любой, впервые: I need <b>a</b> taxi. Перед гласным звуком <b>an</b>: <b>an</b> hour, <b>an</b> ATM.</li>
   <li><b>the</b> — конкретный, понятно какой: <b>the</b> bill, <b>the</b> airport, <b>the</b> beach near the hotel.</li>
   <li><b>some</b> — немного неисчисляемого или несколько: <b>some</b> water, <b>some</b> towels.</li>
   <li><b>any</b> — в вопросах и отрицаниях: Do you have <b>any</b> rooms? I don't have <b>any</b> cash.</li></ul>`,
   q: [["Is there ___ ATM near here?", ["an", "a", "the"], "Есть тут банкомат?", "ATM начинается с гласного звука — an."],
       ["Can I have ___ bill, please?", ["the", "a", "some"], "Можно счёт?", "Счёт за этот стол — конкретный: the."],
       ["I need ___ taxi to the airport.", ["a", "an", "some"], "Мне нужно такси в аэропорт.", "Любое такси — a."],
       ["Can I have ___ water?", ["some", "a", "an"], "Можно воды?", "Вода неисчисляемая — some."],
       ["Do you have ___ free rooms?", ["any", "some", "a"], "Есть свободные номера?", "В вопросе — any."],
       ["It takes ___ hour.", ["an", "a", "the"], "Это занимает час.", "hour читается с гласного: an hour."],
       ["Where is ___ pier for tour A?", ["the", "a", "an"], "Где пристань для тура A?", "Конкретная пристань — the."],
       ["I don't have ___ change.", ["any", "some", "a"], "У меня нет мелочи.", "В отрицании — any."]] },
 { id: "prep", t: "at / on / in", s: "время и место",
   rule: `<ul><li>Время: <b>at</b> 9:30, <b>at</b> night · <b>on</b> Monday, <b>on</b> January 9th · <b>in</b> the morning, <b>in</b> December</li>
   <li>Место: <b>at</b> the airport, <b>at</b> the hotel (точка) · <b>in</b> Manila, <b>in</b> the room (внутри) · <b>on</b> the beach, <b>on</b> the boat</li>
   <li>Через сколько: <b>in</b> 10 minutes — через 10 минут</li></ul>`,
   q: [["The van leaves ___ 8:30.", ["at", "on", "in"], "Минивэн уходит в 8:30.", "Точное время — at."],
       ["I arrive ___ December 11th.", ["on", "in", "at"], "Я прилетаю 11 декабря.", "Дата — on."],
       ["I'm staying ___ El Nido for two weeks.", ["in", "at", "on"], "Я в Эль-Нидо на две недели.", "Город — in."],
       ["Meet me ___ the hotel lobby.", ["in", "on", "to"], "Встретимся в лобби отеля.", "Внутри помещения — in."],
       ["Let's have lunch ___ the beach.", ["on", "in", "at"], "Пообедаем на пляже.", "На пляже — on the beach."],
       ["I'll be there ___ 10 minutes.", ["in", "after", "on"], "Буду через 10 минут.", "Через — in."],
       ["The ferry leaves ___ the morning.", ["in", "on", "at"], "Паром уходит утром.", "in the morning."],
       ["I'm waiting ___ the airport.", ["at", "in", "on"], "Я жду в аэропорту.", "Место-точка — at the airport."]] },
 { id: "be-have", t: "to be и to have", s: "I'm, it's, we have",
   rule: `<ul><li><b>am / is / are</b> — быть: I <b>am</b> (I'm) tired. It <b>is</b> (it's) expensive. They <b>are</b> late.</li>
   <li><b>have / has</b> — иметь: I <b>have</b> a booking. She <b>has</b> my passport.</li>
   <li>Возраст и голод — через be: I'<b>m</b> hungry. I'<b>m</b> 30. (не I have 30)</li>
   <li>Отрицание: I'<b>m not</b> sure · I <b>don't have</b> cash.</li></ul>`,
   q: [["I ___ a booking under the name Ivan.", ["have", "am", "has"], "У меня бронь на имя Иван.", "Иметь — have."],
       ["It ___ too expensive.", ["is", "are", "has"], "Это слишком дорого.", "It — is."],
       ["I ___ hungry.", ["am", "have", "is"], "Я голоден.", "Голоден — be hungry."],
       ["We ___ two bags.", ["have", "has", "are"], "У нас две сумки.", "We — have."],
       ["___ the tour have lunch included?", ["Does", "Is", "Has"], "В тур входит обед?", "Вопрос с have — Does … have"],
       ["I ___ cash, can I pay by card?", ["don't have", "haven't", "am not have"], "У меня нет наличных, можно картой?", "Нет чего-то — don't have."],
       ["They ___ late, the van left.", ["were", "was", "had"], "Они опоздали, минивэн ушёл.", "They — were (прошлое от are)."],
       ["The room ___ air conditioning.", ["has", "have", "is"], "В номере есть кондиционер.", "Он/она/оно — has."]] },
 { id: "numbers", t: "Цены, время, числа", s: "fifteen или fifty, half past",
   rule: `<ul><li><b>-teen</b> и <b>-ty</b> легко спутать: fif<b>TEEN</b> (15) — ударение в конце, <b>FIF</b>ty (50) — в начале. Переспроси: «One-five or five-zero?»</li>
   <li>Цены: 1,500 pesos — <b>one thousand five hundred</b> или «fifteen hundred».</li>
   <li>Время: 3:45 — <b>three forty-five</b> или quarter <b>to</b> four; 7:30 — seven thirty / half <b>past</b> seven.</li>
   <li>Даты: January <b>9th</b> — January <b>ninth</b>; 11th — eleventh.</li></ul>`,
   q: [["The tour is 1,400 pesos: one thousand ___ hundred.", ["four", "fourteen", "forty"], "Тур — 1400 песо.", "1400 = one thousand four hundred."],
       ["7:30 is half ___ seven.", ["past", "to", "after"], "7:30 — половина восьмого.", "half past seven."],
       ["3:45 is quarter ___ four.", ["to", "past", "before"], "3:45 — без четверти четыре.", "quarter to four."],
       ["50 is ___.", ["fifty", "fifteen", "five-teen"], "50", "50 — fifty."],
       ["15 is ___.", ["fifteen", "fifty", "fiveteen"], "15", "15 — fifteen."],
       ["January 9th: January ___.", ["ninth", "nine", "nineth"], "9 января", "9th — ninth (без e)."],
       ["Is it 15 or 50? — One-five or five-___?", ["zero", "oh", "null"], "15 или 50?", "Цифра 0 — zero."],
       ["December 11th: December ___.", ["eleventh", "eleven", "elevenst"], "11 декабря", "11th — eleventh."]] }
];
