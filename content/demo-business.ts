// ВЫМЫШЛЕННЫЙ демо-бизнес для показа ассистента. Не реальная клиника, на сайте подписан как демо.
import type { Lang } from "./types";

export type FaqItem = { id: string; keywords: string[]; answer: Record<Lang, string> };

export const BUSINESS_NAME = "Smile Demo";

export const FALLBACK: Record<Lang, string> = {
  ru: "Я отвечаю только на вопросы о клинике Smile Demo: цены, запись, график, адрес. Оставьте заявку — администратор ответит лично.",
  en: "I can only help with questions about the Smile Demo clinic: prices, booking, hours, location. Leave a request and our administrator will reply personally.",
};

// Order matters: on equal score the earlier item wins, so the generic "prices" entry is last.
export const FAQ: FaqItem[] = [
  {
    id: "cleaning",
    keywords: ["чистк", "гигиен", "clean", "hygien"],
    answer: {
      ru: "Профессиональная чистка — $60, около 60 минут. Записаться можно на ближайший свободный день.",
      en: "Professional cleaning is $60 and takes about 60 minutes. You can book the next available day.",
    },
  },
  {
    id: "whitening",
    keywords: ["отбел", "whiten"],
    answer: {
      ru: "Отбеливание — $150 за процедуру. Перед ним нужна бесплатная консультация.",
      en: "Whitening is $150 per session. A free consultation is required first.",
    },
  },
  {
    id: "implants",
    keywords: ["имплант", "implant"],
    answer: {
      ru: "Имплантация — от $700 за зуб. Точную цену врач назовёт после консультации и снимка.",
      en: "Implants start at $700 per tooth. The doctor gives an exact price after a consultation and an X-ray.",
    },
  },
  {
    id: "consultation",
    keywords: ["консульт", "осмотр", "consult", "checkup", "check-up"],
    answer: {
      ru: "Первичная консультация бесплатно, 20–30 минут.",
      en: "The first consultation is free and takes 20–30 minutes.",
    },
  },
  {
    id: "hours",
    keywords: ["работает", "работаете", "график", "часы", "открыт", "выходн", "hour", "open", "schedule", "weekend"],
    answer: {
      ru: "Работаем с понедельника по субботу, 9:00–20:00. Воскресенье — выходной.",
      en: "We're open Monday to Saturday, 9:00–20:00. Closed on Sundays.",
    },
  },
  {
    id: "location",
    keywords: ["где", "адрес", "находит", "добрат", "парков", "where", "address", "locat", "parking"],
    answer: {
      ru: "Это демо-клиника, поэтому адрес условный: ул. Примерная, 1, рядом с парковкой.",
      en: "This is a demo clinic, so the address is a placeholder: 1 Example Street, next to the parking lot.",
    },
  },
  {
    id: "booking",
    keywords: ["запис", "записа", "book", "appointment"],
    answer: {
      ru: "Записаться можно здесь в чате: напишите имя, удобный день и телефон или Telegram — администратор подтвердит.",
      en: "You can book right here: send your name, a convenient day and your phone or Telegram — the administrator will confirm.",
    },
  },
  {
    id: "emergency",
    keywords: ["бол", "срочн", "экстрен", "pain", "hurt", "urgent", "emergenc"],
    answer: {
      ru: "При острой боли примем в тот же день. Оставьте заявку с пометкой «срочно».",
      en: "If you're in acute pain we'll see you the same day. Leave a request marked “urgent”.",
    },
  },
  {
    id: "kids",
    keywords: ["дет", "ребен", "ребён", "kid", "child"],
    answer: {
      ru: "Детей принимаем с 3 лет, детский врач работает по вторникам и четвергам.",
      en: "We see children from age 3; our pediatric dentist works on Tuesdays and Thursdays.",
    },
  },
  {
    id: "payment",
    keywords: ["оплат", "карт", "налич", "рассроч", "pay", "card", "cash", "install"],
    answer: {
      ru: "Принимаем карты и наличные. На лечение от $500 есть рассрочка на 6 месяцев.",
      en: "We accept cards and cash. Treatment over $500 can be split into 6 monthly payments.",
    },
  },
  {
    id: "prices",
    keywords: ["цен", "прайс", "стоимост", "сколько", "price", "cost", "how much"],
    answer: {
      ru: "Основные цены: чистка $60, отбеливание $150, импланты от $700, консультация бесплатно.",
      en: "Main prices: cleaning $60, whitening $150, implants from $700, consultation free.",
    },
  },
];
