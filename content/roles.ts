// Demo businesses for the role chat. All of them are fictional examples, not clients.
// Texts per tone: [polite, bold, brief].
import type { Lang } from "./types";

// Hard limits shared by the chat UI and the API: a public demo must not cost money without bound.
export const MAX_MSG_LEN = 300; // characters in one visitor message
export const MAX_USER_TURNS = 12; // visitor messages in one dialog

export const ROLE_IDS = ["glamp", "auto", "salon", "shop", "seller"] as const;
export type RoleId = (typeof ROLE_IDS)[number];
export const TONES = ["polite", "bold", "brief"] as const;
export type Tone = (typeof TONES)[number];

type ByTone = Record<Lang, [string, string, string]>;
export type Intent = { keys: string[]; answer: ByTone };
export type Role = {
  id: RoleId;
  emoji: string;
  business: Record<Lang, string>;
  staff: Record<Lang, string>;
  facts: Record<Lang, string[]>;
  greet: ByTone;
  suggestions: Record<Lang, string[]>;
  intents: Intent[];
};

export const ROLES: Role[] = [
  {
    id: "glamp",
    emoji: "🏕",
    business: { ru: "Глэмпинг «Сосны»", en: "Pines Glamping" },
    staff: { ru: "администратора", en: "the manager" },
    facts: {
      ru: ["домики на 2–4 гостей, от 9 000 ₽ за ночь", "чан на дровах 3 000 ₽ за вечер, баня 2 500 ₽ за 2 часа", "заезд с 14:00, выезд до 12:00", "с питомцами можно, +1 000 ₽ за проживание", "120 км от города, есть парковка"],
      en: ["cabins for 2–4 guests, from $110 a night", "wood-fired hot tub $35 an evening, sauna $30 for 2 hours", "check-in from 2 pm, check-out by noon", "pets welcome, +$12 per stay", "75 miles from the city, free parking"],
    },
    greet: {
      ru: ["Здравствуйте! Я администратор глэмпинга «Сосны». Подскажите, на какие даты смотрите отдых?", "Привет! Лес, чан и тишина уже ждут. Говорите даты, проверю, что свободно", "Здравствуйте. Даты и число гостей?"],
      en: ["Hello! I’m the host at Pines Glamping. Which dates are you thinking of?", "Hey! The forest, the hot tub and the silence are ready. Give me your dates", "Hi. Dates and number of guests?"],
    },
    suggestions: { ru: ["Сколько стоит ночь?", "Есть чан?", "Можно с собакой?"], en: ["How much per night?", "Do you have a hot tub?", "Can I bring my dog?"] },
    intents: [
      {
        keys: ["цен", "стоим", "сколько", "прайс", "price", "cost", "much", "rate"],
        answer: {
          ru: ["Домики на 2–4 гостей от 9 000 ₽ за ночь, точная цена зависит от дат. Подскажите даты, и я посчитаю.", "От 9 000 ₽ за ночь, и это за домик, а не за человека. Называйте даты, посчитаю до рубля", "От 9 000 ₽/ночь. Даты?"],
          en: ["Cabins for 2–4 guests start at $110 a night, the exact price depends on dates. Tell me the dates and I’ll calculate.", "From $110 a night, and that’s per cabin, not per person. Give me dates, I’ll get you the exact number", "From $110/night. Dates?"],
        },
      },
      {
        keys: ["чан", "бан", "сауна", "купел", "hot", "tub", "sauna", "spa"],
        answer: {
          ru: ["Да, есть чан на дровах (3 000 ₽ за вечер) и баня (2 500 ₽ за 2 часа). Добавить к брони?", "Есть чан на дровах, лучшее, что может случиться с вами зимой. 3 000 ₽ за вечер, баня 2 500 ₽. Бронируем?", "Чан 3 000 ₽, баня 2 500 ₽. Добавить?"],
          en: ["Yes, there’s a wood-fired hot tub ($35 an evening) and a sauna ($30 for 2 hours). Shall I add it to your booking?", "Wood-fired hot tub, the best thing that can happen to you in winter. $35 an evening, sauna $30. Booking it?", "Hot tub $35, sauna $30. Add it?"],
        },
      },
      {
        keys: ["собак", "кот", "питом", "животн", "pet", "dog", "cat"],
        answer: {
          ru: ["С питомцами можно, доплата 1 000 ₽ за проживание. Подскажите, какой у вас питомец?", "Конечно, хвостатым у нас рады больше, чем некоторым людям. +1 000 ₽ за проживание", "Можно, +1 000 ₽."],
          en: ["Pets are welcome, it’s +$12 per stay. What kind of pet do you have?", "Of course, we like furry guests more than some people. +$12 per stay", "Yes, +$12."],
        },
      },
      {
        keys: ["свобод", "брон", "дат", "заезд", "выходн", "нов", "book", "free", "available", "date", "weekend"],
        answer: {
          ru: ["Проверю свободные домики. Напишите даты заезда и выезда и сколько будет гостей, взрослых и детей.", "Выходные разбирают быстро, так что не тяните. Даты и сколько вас?", "Даты заезда, выезда и число гостей?"],
          en: ["I’ll check available cabins. Please send check-in and check-out dates and how many guests, adults and kids.", "Weekends go fast, so don’t wait. Dates and how many of you?", "Check-in, check-out, guests?"],
        },
      },
      {
        keys: ["где", "адрес", "добрат", "доехат", "далеко", "парков", "where", "address", "location", "get", "far", "parking"],
        answer: {
          ru: ["Мы в 120 км от города, на месте есть бесплатная парковка. После брони пришлю точку на карте.", "120 км от города, ровно столько, чтоб пропала связь с работой. Парковка есть", "120 км от города, парковка бесплатно."],
          en: ["We’re 75 miles from the city with free parking. I’ll send the map pin after booking.", "75 miles out, just far enough for work emails to stop reaching you. Parking’s free", "75 miles out, free parking."],
        },
      },
    ],
  },
  {
    id: "auto",
    emoji: "🔧",
    business: { ru: "Автосервис «Гараж 24»", en: "Garage 24 Auto Service" },
    staff: { ru: "мастера-приёмщика", en: "the service advisor" },
    facts: {
      ru: ["ТО с заменой масла от 3 500 ₽ (работа)", "диагностика 1 500 ₽, бесплатно, если ремонт у нас", "шиномонтаж комплекта 2 000 ₽", "работаем ежедневно 9:00–21:00, ближайшая запись завтра", "статус ремонта присылаем в Telegram"],
      en: ["service with oil change from $45 (labour)", "diagnostics $20, free if you repair with us", "tyre change for a set $25", "open daily 9 am–9 pm, next slot tomorrow", "repair status updates in Telegram"],
    },
    greet: {
      ru: ["Здравствуйте! Автосервис «Гараж 24». Какая у вас машина и что беспокоит?", "Здарова! Что с ласточкой? Рассказывайте, разберёмся", "Здравствуйте. Марка, год и что случилось?"],
      en: ["Hello! Garage 24 here. What car do you drive and what’s bothering you?", "Hey! What’s up with your ride? Tell me, we’ll sort it", "Hi. Make, year and what’s wrong?"],
    },
    suggestions: { ru: ["Сколько стоит ТО?", "Стучит подвеска", "Запишите на завтра"], en: ["How much is a service?", "Suspension is knocking", "Book me for tomorrow"] },
    intents: [
      {
        keys: ["стуч", "горит", "чек", "шум", "скрип", "диагност", "лампоч", "knock", "noise", "check", "light", "diagnos", "squeak"],
        answer: {
          ru: ["Лучше не откладывать. Диагностика 1 500 ₽, а если ремонт делаете у нас, она бесплатно. Записать вас?", "Само не пройдёт, проверено тысячами водителей. Диагностика 1 500 ₽, при ремонте у нас бесплатно", "Диагностика 1 500 ₽, при ремонте бесплатно. Записать?"],
          en: ["Better not to wait. Diagnostics is $20 and free if you repair with us. Shall I book you in?", "It won’t fix itself, thousands of drivers have tried. Diagnostics $20, free if you repair here", "Diagnostics $20, free with repair. Book?"],
        },
      },
      {
        keys: ["техобслуж", "обслуж", "масл", "цен", "стоим", "сколько", "service", "oil", "price", "cost", "much"],
        answer: {
          ru: ["ТО с заменой масла от 3 500 ₽ за работу, расходники считаем по вашей машине. Подскажите марку и год?", "ТО от 3 500 ₽ за работу. Масло дешевле мотора, поверьте. Марка и год?", "ТО от 3 500 ₽ + расходники. Марка, год?"],
          en: ["A service with oil change starts at $45 labour, parts depend on your car. What’s the make and year?", "Service from $45 labour. Oil is cheaper than an engine, trust me. Make and year?", "Service from $45 + parts. Make, year?"],
        },
      },
      {
        keys: ["шин", "колес", "резин", "переобу", "tyre", "tire", "wheel"],
        answer: {
          ru: ["Шиномонтаж комплекта 2 000 ₽, занимает около 40 минут. Подобрать вам время?", "2 000 ₽ за комплект и 40 минут, пока пьёте кофе. Когда удобно?", "Комплект 2 000 ₽, 40 мин. Когда?"],
          en: ["A tyre change for a full set is $25 and takes about 40 minutes. Shall I find you a time?", "$25 a set and 40 minutes, about one coffee. When suits you?", "Set $25, 40 min. When?"],
        },
      },
      {
        keys: ["запис", "свобод", "завтра", "когда", "время", "book", "appointment", "tomorrow", "slot", "when"],
        answer: {
          ru: ["Ближайшее время завтра: 10:00 или 16:30. Какое удобнее? И оставьте, пожалуйста, номер телефона.", "Завтра есть 10:00 и 16:30, хватайте, пока не забрали. И номер для связи", "Завтра 10:00 или 16:30? Номер?"],
          en: ["The next free slots are tomorrow at 10:00 or 16:30. Which works? And please leave your phone number.", "Tomorrow 10:00 or 16:30, grab one before someone else does. And your number", "Tomorrow 10:00 or 16:30? Phone?"],
        },
      },
      {
        keys: ["готов", "статус", "забрат", "ready", "status", "pick"],
        answer: {
          ru: ["Статус ремонта присылаем в Telegram на каждом этапе. Подскажите номер заказ-наряда или госномер, проверю.", "Машину не забыли, честно. Госномер скажете, гляну, на каком она этапе", "Госномер или номер заказа?"],
          en: ["We send repair status in Telegram at every stage. Give me your order number or plate and I’ll check.", "We haven’t forgotten your car, promise. Tell me the plate, I’ll see where it’s at", "Plate or order number?"],
        },
      },
    ],
  },
  {
    id: "salon",
    emoji: "💅",
    business: { ru: "Салон красоты «Ласка»", en: "Laska Beauty Salon" },
    staff: { ru: "администратора", en: "the front desk" },
    facts: {
      ru: ["маникюр с покрытием 2 500 ₽", "женская стрижка 1 800 ₽", "окрашивание от 4 500 ₽, зависит от длины", "свободно завтра в 12:00 и 15:30", "перенос и отмена бесплатно за 3 часа"],
      en: ["gel manicure $30", "women’s haircut $25", "colouring from $55, depends on length", "free slots tomorrow at 12:00 and 15:30", "free rescheduling or cancellation 3 hours ahead"],
    },
    greet: {
      ru: ["Здравствуйте! Салон «Ласка». На какую услугу хотите записаться?", "Привет, красота! Что делаем: ногти, стрижка, цвет?", "Здравствуйте. Какая услуга и когда?"],
      en: ["Hello! Laska Beauty Salon. Which service would you like to book?", "Hi gorgeous! What are we doing: nails, cut or colour?", "Hi. Which service and when?"],
    },
    suggestions: { ru: ["Маникюр на завтра", "Сколько стоит окрашивание?", "Хочу перенести запись"], en: ["Manicure tomorrow", "How much is colouring?", "I need to reschedule"] },
    intents: [
      {
        keys: ["маник", "ногт", "гель", "nail", "manicure", "gel"],
        answer: {
          ru: ["Маникюр с покрытием 2 500 ₽. Завтра свободно в 12:00 и 15:30, какое время вам удобнее?", "2 500 ₽ и ногти, на которые все будут смотреть. Завтра 12:00 или 15:30?", "2 500 ₽. Завтра 12:00 или 15:30?"],
          en: ["A gel manicure is $30. Tomorrow we have 12:00 and 15:30, which suits you?", "$30 for nails everyone will stare at. Tomorrow 12:00 or 15:30?", "$30. Tomorrow 12:00 or 15:30?"],
        },
      },
      {
        keys: ["окраш", "покрас", "цвет", "блонд", "colou", "color", "dye", "blonde"],
        answer: {
          ru: ["Окрашивание от 4 500 ₽, точная цена зависит от длины и техники. Пришлите, пожалуйста, фото волос, мастер оценит.", "От 4 500 ₽. Кидайте фото волос и фото мечты, скажем честно, что получится", "От 4 500 ₽, нужно фото волос."],
          en: ["Colouring starts at $55, the exact price depends on length and technique. Send a photo of your hair and the stylist will quote.", "From $55. Send a photo of your hair and of your dream look, we’ll tell you honestly what’s possible", "From $55, send a hair photo."],
        },
      },
      {
        keys: ["стриж", "подстр", "чёлк", "челк", "haircut", "cut", "trim"],
        answer: {
          ru: ["Женская стрижка 1 800 ₽. Завтра можем принять в 12:00 или 15:30.", "1 800 ₽, и вы выходите другим человеком. Завтра 12:00 или 15:30", "1 800 ₽. Завтра 12:00 / 15:30."],
          en: ["A women’s haircut is $25. We can see you tomorrow at 12:00 or 15:30.", "$25 and you walk out a new person. Tomorrow 12:00 or 15:30", "$25. Tomorrow 12:00 / 15:30."],
        },
      },
      {
        keys: ["перенес", "отмен", "не смогу", "не успева", "cancel", "reschedul", "move", "can't make"],
        answer: {
          ru: ["Конечно, перенесём. Перенос и отмена бесплатно, если за 3 часа до визита. На какое время удобно?", "Бывает, жизнь такая. Если за 3 часа, переносим бесплатно, куда двигаем?", "Бесплатно за 3 часа. Новое время?"],
          en: ["Of course. Rescheduling or cancelling is free up to 3 hours before. What time works instead?", "Life happens. If it’s 3+ hours ahead, it’s free, where do we move you?", "Free 3h ahead. New time?"],
        },
      },
      {
        keys: ["запис", "свобод", "завтра", "окошк", "время", "book", "slot", "time", "tomorrow", "available"],
        answer: {
          ru: ["Завтра свободно в 12:00 и 15:30. Подскажите услугу и ваше имя, и я вас запишу.", "Завтра есть 12:00 и 15:30. Говорите услугу и имя, пока окошко ваше", "Завтра 12:00 или 15:30. Услуга, имя?"],
          en: ["Tomorrow we have 12:00 and 15:30. Tell me the service and your name and I’ll book you in.", "Tomorrow there’s 12:00 and 15:30. Service and name, and the slot is yours", "Tomorrow 12:00 or 15:30. Service, name?"],
        },
      },
    ],
  },
  {
    id: "shop",
    emoji: "🛍",
    business: { ru: "Магазин пледов «Тёплый дом»", en: "Warm Home Throws Store" },
    staff: { ru: "менеджера", en: "a manager" },
    facts: {
      ru: ["доставка 1–3 дня, бесплатно от 5 000 ₽", "возврат в течение 14 дней", "размеры пледов 150×200 и 200×220", "оплата картой или по СБП", "хит продаж: плед из хлопка 200×220 за 4 900 ₽"],
      en: ["delivery in 1–3 days, free over $60", "returns within 14 days", "throw sizes 150×200 and 200×220 cm", "pay by card or Apple/Google Pay", "best seller: cotton throw 200×220 cm for $59"],
    },
    greet: {
      ru: ["Здравствуйте! Магазин «Тёплый дом». Помогу подобрать плед или ответить на вопрос по заказу.", "Привет! Замёрзли? Подберу плед, под которым не захочется вылезать", "Здравствуйте. Чем помочь?"],
      en: ["Hello! Warm Home store. I can help you pick a throw or answer a question about your order.", "Hi! Feeling cold? I’ll find you a throw you won’t want to get out from under", "Hi. How can I help?"],
    },
    suggestions: { ru: ["Посоветуйте подарок", "Когда доставка?", "Можно вернуть?"], en: ["Recommend a gift", "When will it arrive?", "Can I return it?"] },
    intents: [
      {
        keys: ["посовет", "подар", "выбрат", "подобр", "лучш", "recommend", "gift", "choose", "best", "suggest"],
        answer: {
          ru: ["Для подарка чаще берут хлопковый плед 200×220 за 4 900 ₽, он мягкий и хорошо стирается. Подсказать цвета?", "Берите хлопковый 200×220 за 4 900 ₽, ещё никто не обиделся на такой подарок. Цвет подобрать?", "Хлопок 200×220, 4 900 ₽. Цвет?"],
          en: ["For a gift people usually pick the cotton throw 200×220 cm for $59, soft and easy to wash. Want to see colours?", "Go for the cotton 200×220 at $59, nobody has ever been upset by that gift. Pick a colour?", "Cotton 200×220, $59. Colour?"],
        },
      },
      {
        keys: ["достав", "привез", "курьер", "когда", "deliver", "shipping", "arrive", "when"],
        answer: {
          ru: ["Доставка занимает 1–3 дня, от 5 000 ₽ бесплатно. Подскажите город, уточню срок.", "1–3 дня, а от 5 000 ₽ ещё и бесплатно. Город скажете, назову точнее", "1–3 дня, от 5 000 ₽ бесплатно. Город?"],
          en: ["Delivery takes 1–3 days, free over $60. Which city? I’ll check the exact time.", "1–3 days, and free over $60. Tell me your city, I’ll be more precise", "1–3 days, free over $60. City?"],
        },
      },
      {
        keys: ["возврат", "верну", "обмен", "не подош", "return", "refund", "exchange"],
        answer: {
          ru: ["Да, вернуть или обменять можно в течение 14 дней, если сохранён вид товара. Помочь оформить?", "Можно, 14 дней на раздумья. Но обычно наши пледы не возвращают, их не отдают", "Да, 14 дней."],
          en: ["Yes, you can return or exchange within 14 days if the item is unused. Want help with that?", "Sure, you get 14 days to decide. Though people usually don’t return our throws, they hoard them", "Yes, 14 days."],
        },
      },
      {
        keys: ["размер", "больш", "двуспал", "size", "big", "double", "dimension"],
        answer: {
          ru: ["Есть два размера: 150×200 для кресла и дивана и 200×220 для двуспальной кровати. Для чего выбираете?", "150×200 укрыться одному, 200×220 чтоб не воевать за плед вдвоём", "150×200 и 200×220."],
          en: ["Two sizes: 150×200 cm for a sofa or armchair and 200×220 cm for a double bed. What is it for?", "150×200 for one, 200×220 so two people don’t fight over it", "150×200 or 200×220 cm."],
        },
      },
      {
        keys: ["оплат", "карт", "сбп", "налич", "pay", "card", "cash"],
        answer: {
          ru: ["Оплатить можно картой или по СБП прямо при оформлении заказа.", "Картой или по СБП, пара кликов, и плед ваш", "Карта или СБП."],
          en: ["You can pay by card or Apple/Google Pay right at checkout.", "Card or Apple/Google Pay, two clicks and it’s yours", "Card or Apple/Google Pay."],
        },
      },
    ],
  },
  {
    id: "seller",
    emoji: "📦",
    business: { ru: "Продавец на WB и Ozon: ответы покупателям", en: "WB / Ozon seller: buyer replies" },
    staff: { ru: "менеджера магазина", en: "the store manager" },
    facts: {
      ru: ["бот отвечает на отзывы и вопросы покупателей от имени продавца", "товар: худи оверсайз, размеры S–XL, хлопок 80%", "худи идёт в размер с запасом, при сомнении советуем размер меньше", "возврат через пункт выдачи по правилам маркетплейса", "срок доставки показывает маркетплейс в заказе"],
      en: ["the bot replies to buyer reviews and questions on behalf of the seller", "product: oversized hoodie, sizes S–XL, 80% cotton", "the hoodie runs large, if unsure go one size down", "returns via the pickup point under marketplace rules", "delivery dates are shown by the marketplace in the order"],
    },
    greet: {
      ru: ["Здравствуйте! Я отвечаю на вопросы и отзывы покупателей магазина худи. Напишите отзыв или вопрос, как это сделал бы покупатель.", "Привет! Пишите отзыв как злой или довольный покупатель, покажу, как отвечаю", "Напишите отзыв или вопрос покупателя."],
      en: ["Hello! I answer buyer questions and reviews for a hoodie store. Write a review or question the way a buyer would.", "Hi! Write a review like an angry or happy buyer, I’ll show you how I reply", "Write a buyer review or question."],
    },
    suggestions: { ru: ["Пришло с браком, ужас", "Какой размер брать на 170 см?", "Классное худи, спасибо!"], en: ["Arrived damaged, awful", "Which size for 5'7\"?", "Great hoodie, thanks!"] },
    intents: [
      {
        keys: ["брак", "плох", "ужас", "дыр", "порван", "пятн", "разочар", "кошмар", "damage", "broken", "awful", "terrible", "hole", "bad", "disappoint"],
        answer: {
          ru: ["Очень жаль, что так вышло, это не то впечатление, которое мы хотим оставить. Оформите, пожалуйста, возврат через пункт выдачи, а мы проверим партию на складе.", "Ну вот, обидно. Брак мы не прячем, оформляйте возврат в пункте выдачи, деньги вернутся, а партию проверим", "Сожалеем. Оформите возврат в ПВЗ, партию проверим."],
          en: ["We’re really sorry, that’s not the experience we want you to have. Please return it at the pickup point and we’ll check the batch at our warehouse.", "Ugh, that’s annoying. We don’t hide defects: return it at the pickup point, you’ll get your money back and we’ll check the batch", "Sorry. Return it at the pickup point, we’ll check the batch."],
        },
      },
      {
        keys: ["размер", "рост", "маломер", "большемер", "сядет", "size", "fit", "tall", "height", "large", "small"],
        answer: {
          ru: ["Худи свободного кроя и идёт с запасом. При росте 170 см обычно подходит M, если сомневаетесь, берите на размер меньше.", "Оверсайз он и есть оверсайз. На 170 см берите M, иначе будет платье", "170 см: размер M."],
          en: ["The hoodie is oversized and runs large. At 5'7\" most people take M, if unsure go one size down.", "Oversized means oversized. At 5'7\" take M, otherwise it’s a dress", "5'7\": size M."],
        },
      },
      {
        keys: ["спасиб", "супер", "отлич", "класс", "кайф", "люблю", "хорош", "thank", "great", "love", "awesome", "perfect"],
        answer: {
          ru: ["Спасибо за отзыв! Очень рады, что худи понравилось. Носите с удовольствием и заглядывайте за новыми цветами.", "Вот это мы любим! Носите на здоровье, скоро новые цвета, не пропустите", "Спасибо! Рады, что понравилось."],
          en: ["Thank you for the review! We’re so glad you like the hoodie. Enjoy it and check back for new colours.", "That’s what we love to hear! Wear it well, new colours are coming soon", "Thanks! Glad you like it."],
        },
      },
      {
        keys: ["где", "достав", "не приш", "не пришл", "заказ", "долго", "where", "deliver", "order", "late", "arriv"],
        answer: {
          ru: ["Срок доставки виден в заказе в приложении маркетплейса. Если он прошёл, напишите в поддержку площадки, они ускорят.", "Посылки иногда гуляют дольше нас с вами. Срок в заказе, если просрочен, пишите в поддержку площадки", "Срок в заказе. Просрочен, пишите в поддержку площадки."],
          en: ["The delivery date is shown in your order in the marketplace app. If it’s passed, contact marketplace support and they’ll speed it up.", "Parcels sometimes take the scenic route. The date is in your order, if it’s late ping marketplace support", "Date is in the order. Late? Contact marketplace support."],
        },
      },
      {
        keys: ["возврат", "верну", "обмен", "return", "refund", "exchange"],
        answer: {
          ru: ["Вернуть худи можно через пункт выдачи по правилам маркетплейса. Подскажите, что не подошло, учтём на будущее.", "Возврат через пункт выдачи, без проблем. Только скажите, что не так, мы правда читаем", "Через ПВЗ по правилам площадки."],
          en: ["You can return the hoodie at the pickup point under the marketplace rules. Tell us what didn’t work and we’ll take it into account.", "Return at the pickup point, no problem. Just tell us what was wrong, we really do read this", "Via the pickup point, marketplace rules."],
        },
      },
    ],
  },
];

export function fallback(role: Role, tone: number, lang: Lang): string {
  const s = role.staff[lang];
  const ru = [`Хороший вопрос, уточню у ${s} и вернусь с ответом. Оставите номер телефона?`, `Тут я пас, но ${s} знает всё. Оставьте номер, перезвонят`, `Уточню у ${s}. Ваш номер?`];
  const en = [`Good question, I’ll check with ${s} and get back to you. Could you leave your phone number?`, `That one’s above my pay grade, but ${s} knows everything. Leave your number`, `I’ll check with ${s}. Your number?`];
  return (lang === "ru" ? ru : en)[tone];
}

export function getRole(id: string): Role | undefined {
  return ROLES.find((r) => r.id === id);
}
