import type { Dict } from "./types";

export const en: Dict = {
  meta: {
    title: "Botsmith — bots, AI assistants and automation",
    description:
      "We build Telegram bots, AI assistants and business automation in 3–7 days. A free working demo on your data comes first.",
  },
  nav: { cases: "Work", demos: "Demos", infra: "Infrastructure", catalog: "Catalog", services: "Services", process: "Process", contact: "Contact" },
  hero: {
    badge: "AI development studio",
    title: "Bots, AI assistants and websites that work for\u00a0you",
    subtitle:
      "While you run your business, a bot answers customers, collects leads and sends reports to Telegram. Launch in 3⁠–⁠7 days, and the first demo on your data is free.",
    ctaPrimary: "Try the demos",
    ctaSecondary: "Message on Telegram",
    chips: ["Telegram bots", "AI assistants", "Websites", "Automation", "3D graphics", "Images", "Apps"],
    chat: {
      name: "Botsmith Bot",
      status: "bot, online",
      typing: "typing…",
      messages: [
        { from: "client", text: "I want website requests to land in my Telegram and a spreadsheet instantly" },
        { from: "bot", text: "On it. Tomorrow I'll show you a working demo on your data." },
        { from: "card", text: "🔥 New lead\nAnna, manicure booking\nFriday 2:00 PM, from website" },
        { from: "bot", text: "Saved to the sheet, the admin was notified and the customer got a confirmation ✅" },
      ],
      buttons: ["✅ To CRM", "✏️ Reply"],
    },
  },
  marquee: ["Telegram bots", "AI assistants", "Websites & landing pages", "Lead scraping", "CRM & Google Sheets", "Reports in Telegram", "API integrations", "Workflow automation"],
  capabilities: {
    title: "What AI can do when it's set up right",
    subtitle: "Not a chatbot for the sake of it, but tools that save hours and bring in leads.",
    items: [
      { icon: "bot", title: "Answers customers 24/7", text: "A bot on Telegram or your website consults, books and hands hot leads to your team." },
      { icon: "brain", title: "Reads text like a human", text: "AI reads messages, filters spam, understands what the customer needs and replies in their language." },
      { icon: "radar", title: "Finds customers for you", text: "Watches channels, forums and job boards and sends fresh requests before competitors see them." },
      { icon: "chart", title: "Counts and warns", text: "Pulls numbers from accounts and sheets and sends a summary: what's growing, what's on fire, what to do." },
      { icon: "globe", title: "Websites that sell", text: "Landing pages and mini apps with live forms, payments and analytics." },
      { icon: "bolt", title: "Kills busywork", text: "Requests, sheets, CRM, notifications and documents connected and running without you." },
    ],
  },
  cases: {
    title: "Work that is already working",
    subtitle: "Real projects in daily use. These English previews translate selected details from the original Russian screenshots.",
    labels: { problem: "Problem", solution: "What we built", result: "Result", stack: "Stack" },
    items: [
      {
        id: "lead-radar",
        result: "Over 100 relevant orders every day, with no manual searching.",
        published: true,
        title: "Lead Radar — project leads delivered to Telegram",
        problem:
          "Development requests are scattered across dozens of Telegram channels, forums and sites. By the time you find one manually, others have already replied.",
        solution:
          "The system polls the sources, filters out job vacancies, self-promotion and spam, scores each request with AI under a strict spending cap and sends fresh leads to Telegram with action buttons. Marked leads sync to a Google Sheets CRM.",
        stack: ["Node.js", "SQLite", "Telegram Bot API", "Google Sheets API", "DeepSeek"],
        images: ["/cases/lead-radar/telegram-en.svg"],
      },
      {
        id: "mp-pulse",
        result: "Three seller accounts, full reports and ad management in one bot. Revenue grew by 87%.",
        published: true,
        title: "Store pulse for Wildberries and Ozon sellers",
        problem:
          "A seller runs several marketplace accounts. Ads, prices, stock and unit costs live in different places, and things slip through.",
        solution:
          "The bot pulls data from the accounts via official APIs, watches ads, prices and unit costs, and sends a Telegram summary with concrete next actions. Runs on a server, controlled from Telegram.",
        stack: ["Wildberries API", "Ozon Seller API", "Telegram Bot API", "Server"],
        images: ["/cases/mp-pulse/telegram-en.svg"],
      },
      {
        id: "leadfactory",
        result: "100+ potential clients found every day.",
        published: true,
        title: "LeadFactory — a dashboard of freelance and tender projects",
        problem:
          "Projects from freelance boards and tenders come in different formats: missing budgets, closed listings, account-only access.",
        solution:
          "The dashboard collects projects from open sources, checks each public page, keeps budgets in the platform's currency, flags risks and drafts a proposal. A human sends it.",
        stack: ["Python", "Playwright", "SQLite", "Web dashboard"],
        images: ["/cases/leadfactory/panel-en.svg"],
      },
      {
        id: "client-bot",
        published: false,
        title: "Client bot",
        problem: "Will be added with the client's permission.",
        solution: "Will be added with the client's permission.",
        stack: ["Telegram Bot API"],
        images: [],
      },
    ],
  },
  solutions: {
    title: "Ready-made solutions by industry",
    example: "Example solution",
    task: "What it automates",
    quote: "Timeline and starting price",
    days: "days",
    filters: [
      "All",
      "Bots",
      "AI",
      "Websites",
      "Automation"
    ],
    items: [
      {
        title: "Beauty salon",
        task: "Bookings and reminders",
        tags: [1],
        service: 0,
        messages: [
          { from: "client", text: "Any openings for a haircut?" },
          { from: "bot", text: "Tomorrow afternoon. Book it?" },
          { from: "client", text: "Yes, remind me in the morning." },
          { from: "bot", text: "Booked! I’ll send a reminder." }
        ]
      },
      {
        title: "Dental clinic",
        task: "AI replies using the clinic’s price list",
        tags: [2],
        service: 0,
        messages: [
          { from: "client", text: "How much is a cleaning?" },
          { from: "bot", text: "Which type do you need?" },
          { from: "client", text: "Ultrasonic." },
          { from: "bot", text: "Here’s the price and what’s included." }
        ]
      },
      {
        title: "Auto repair",
        task: "Appointments and repair updates",
        tags: [1, 4],
        service: 0,
        messages: [
          { from: "client", text: "Can I book an inspection?" },
          { from: "bot", text: "Booked! I’ll keep you posted." },
          { from: "client", text: "How’s the car?" },
          { from: "bot", text: "Inspection done. Here’s the quote." }
        ]
      },
      {
        title: "WB / Ozon seller",
        task: "Sales and inventory reports",
        tags: [4],
        service: 1,
        messages: [
          { from: "client", text: "What should I reorder?" },
          { from: "bot", text: "Blankets are running low on Ozon." },
          { from: "client", text: "Show stock by warehouse." },
          { from: "bot", text: "Here’s the report for both stores." }
        ]
      },
      {
        title: "Real estate",
        task: "Website matches and CRM leads",
        tags: [3, 4],
        service: 2,
        messages: [
          { from: "client", text: "I’d like a flat near the park." },
          { from: "bot", text: "Here are listings from our site." },
          { from: "client", text: "Can I see the studio?" },
          { from: "bot", text: "Request logged. An agent will call." }
        ]
      },
      {
        title: "Online school",
        task: "AI tutoring and assignment review",
        tags: [1, 2],
        service: 0,
        messages: [
          { from: "client", text: "How do I submit my work?" },
          { from: "bot", text: "Send a link to your project." },
          { from: "client", text: "Here it is." },
          { from: "bot", text: "Got it! Add a conclusion to finish." }
        ]
      },
      {
        title: "Restaurant and delivery",
        task: "Website menu orders in Telegram",
        tags: [1, 3],
        service: 0,
        messages: [
          { from: "client", text: "I chose pasta on the site." },
          { from: "bot", text: "Got your cart. Delivery or pickup?" },
          { from: "client", text: "Pickup, please." },
          { from: "bot", text: "Order sent! I’ll ping you when ready." }
        ]
      },
      {
        title: "B2B sales",
        task: "Lead research and email drafts",
        tags: [2, 4],
        service: 0,
        messages: [
          { from: "client", text: "Find furniture wholesalers." },
          { from: "bot", text: "List ready. Draft emails?" },
          { from: "client", text: "Yes, tailor them to each catalog." },
          { from: "bot", text: "Drafts ready for review." }
        ]
      }
    ]
  },
  estimate: {
    title: "How much will my project cost?",
    options: [
      "Bot",
      "AI",
      "CRM / spreadsheet",
      "Website",
      "Payments",
      "Admin panel"
    ],
    markets: [
      "Global · USD",
      "United States · USD",
      "Canada · CAD",
      "Australia · AUD"
    ],
    market: "Market",
    note: "Estimate based on our service rates, from shared setup to separate modules. We’ll confirm scope and timing in Telegram.",
    localNote: "Estimate based on web development rates and exchange rates from December 2026. Final price depends on scope.",
    empty: "Select a feature to get an estimate",
    discuss: "Discuss on Telegram",
    intro: "Hi! I’d like to discuss a project."
  },
  demos: {
    title: "Try it yourself",
    subtitle: "Three live demos. A solution for your business works the same way.",
    demoMode: "Demo mode: no notification was sent; this shows what would happen.",
    lead: {
      title: "Website form → spreadsheet → Telegram",
      text: "A customer submits a request — it's checked, saved and instantly delivered to the owner in Telegram.",
      name: "Name",
      contact: "Telegram or email",
      task: "What do you need?",
      submit: "Send request",
      sending: "Sending…",
      tooMany: "Too many requests in a row. Please try again in an hour.",
      error: "Couldn't send. Check the fields and try again.",
      steps: ["Request received", "Checked for spam", "Saved to the spreadsheet", "Notification sent to Telegram"],
    },
    assistant: {
      title: "AI assistant for your website",
      text: "Answers customers 24/7 from your business materials and invites them to leave a request.",
      businessNote: "Demo business: “Smile Demo” dental clinic (fictional).",
      placeholder: "Ask, e.g.: how much is a cleaning?",
      send: "Ask",
      suggestions: ["How much is a cleaning?", "What are your hours?", "Where are you located?"],
    },
    booking: {
      title: "Appointment booking",
      text: "Customers pick a service and a time themselves; the owner gets the booking in Telegram.",
      service: "Service",
      slot: "Time",
      name: "Your name",
      confirm: "Book",
      done: "You're booked",
      again: "Book again",
      services: ["Haircut", "Manicure", "Consultation"],
      slots: ["Tomorrow 10:00", "Tomorrow 14:00", "Day after tomorrow 12:00"],
    },
  },
  services: {
    intro: "We code in almost every programming language, including Python, JavaScript, TypeScript, Java, C#, C++, Go, PHP, Rust, Swift and Kotlin. We can work with your existing codebase or build from scratch.",
    more: "More services",
    pricing: "Tell us what you need and share an example. We’ll quote the price and timeline for your project.",
    catalog: [
      { title: "3D graphics and animation", text: "Product models, catalog renders, turntable animations and interactive 3D scenes for the web." },
      { title: "Images and retouching", text: "Custom illustrations, banners, background changes, photo restoration and consistent image sets." },
      { title: "Marketplace listings", text: "Product galleries, cover images, sizing guides and listing copy for Amazon, Wildberries and Ozon." },
      { title: "Websites and online stores", text: "Interface design, searchable catalogs, checkout, payment and shipping integrations, and analytics." },
      { title: "Apps and browser extensions", text: "Mobile apps, desktop tools and browser extensions built around your team’s workflow." },
      { title: "Software maintenance and APIs", text: "We review existing code, fix bugs, write tests and connect services through APIs." },
      { title: "AI and document processing", text: "Search internal knowledge bases, extract invoice data and turn meeting transcripts into action lists." },
      { title: "Data collection and analytics", text: "Public data collection, spreadsheet cleanup, price comparisons and automated Excel and Google Sheets reports." },
      { title: "Design and presentations", text: "Interface prototypes, sales proposals, investor pitch decks and infographics." },
      { title: "Writing and localization", text: "Website copy, user guides and video scripts, plus localized interfaces and marketing materials." },
      { title: "Games and interactive demos", text: "Browser games, quizzes, simulations and product configurators that preview the customer’s choices." },
      { title: "Deployment and support", text: "Server setup, Docker, automated builds, backups and alerts when a service goes down." },
    ],
    title: "Services and pricing",
    items: [
      { title: "Telegram bot or AI assistant", price: "from $100", text: "Customer replies, bookings, orders, handing leads to your team." },
      { title: "Automation", price: "from $70", text: "Requests, spreadsheets, CRM, notifications, reports — no manual work." },
      { title: "Mini app or dashboard", price: "from $150", text: "Calculators, client portals, dashboards on top of Google Sheets." },
      { title: "Startup MVP", price: "from $2000", text: "A landing page and web app to test your idea with real users." },
    ],
  },
  roleChat: {
    title: "Talk to a bot yourself",
    subtitle: "Pick a business and a manner. The bot walks a customer to a booking or order exactly the way you set it up: polite, bold or brief.",
    roles: ["Glamping", "Auto service", "Beauty salon", "Online store", "WB/Ozon seller"],
    roleLabel: "Business",
    toneLabel: "Manner",
    tones: ["Polite", "Bold", "Brief"],
    placeholder: "Write as a customer…",
    send: "Send",
    reset: "Start over",
    left: "Messages left: {n}",
    limit: "This is a demo, so the chat is limited. Hit “Start over” or message me and I’ll build the same bot for you.",
    tooLong: "Message is too long, 300 characters max.",
    error: "The bot got lost in thought. Please try again.",
    note: "These businesses are fictional examples. For you, the bot will know your prices, services and schedule.",
    scripted: "demo mode",
    ai: "AI reply",
    glamp: {
      title: "Glamping demo",
      text: "An online host trained on a specific place: answers guests and collects booking requests.",
      cta: "Open the demo",
    },
  },
  infra: {
    title: "Under the hood: servers and integrations",
    subtitle: "Building a bot or a site is half the job, it has to run and stay alive. I set up the server, connect your services and keep an eye on everything.",
    example: "Example setup",
    columns: [
      { title: "Where customers come from", items: ["Website and landing", "Telegram", "WhatsApp", "Marketplaces", "Google and Yandex reviews"] },
      { title: "Your server", items: ["Turnkey VPS", "Docker", "Proxy for APIs", "Daily backups", "24/7 monitoring"] },
      { title: "Where data goes", items: ["CRM: amoCRM, Bitrix24, HubSpot", "Google Sheets", "WB and Ozon APIs", "Telegram alerts", "AI: DeepSeek, GPT"] },
    ],
    cards: [
      { title: "Turnkey VPS", text: "I pick an affordable server and set up Docker, HTTPS and security. The server is yours, so are the keys." },
      { title: "Always-on connections", text: "Telegram, AI and marketplaces keep working without interruptions: dedicated proxies, backup routes and 24/7 monitoring. If one route goes down, the bot switches to another." },
      { title: "Zero-downtime deploys", text: "Updates ship with one command and your customers never notice." },
      { title: "Monitoring and alerts", text: "If the bot goes down or the disk fills up, I get a Telegram alert before you notice." },
      { title: "Integrations", text: "CRM, spreadsheets, payments, marketplaces, messengers. Data flows where it’s needed." },
      { title: "Backups", text: "Daily database copies. If something breaks, I restore it in minutes, not days." },
    ],
    terminal: [
      "$ ssh deploy@vps",
      "→ git pull origin main ✓",
      "→ docker compose up -d --build ✓",
      "→ /health check: 200 OK",
      "✓ bot updated, customers didn’t notice",
      "⚠ Telegram alert: disk 85% full",
      "→ old logs cleaned ✓ 41%",
    ],
  },
  aiCatalog: {
    title: "What AI can do for your business",
    subtitle: "The most requested work right now. Prices are a guide, I’ll give an exact quote after a short chat about your task.",
    from: "from",
    days: "time",
    discuss: "Discuss",
    message: "Hi! I’m interested in: {title}",
    note: "Prices are a starting point and depend on scope.",
    items: [
      { title: "Booking and lead bot", text: "Telegram or WhatsApp: bookings, answers to common questions, leads sent straight to your staff.", usd: 100, days: "5–7 days" },
      { title: "AI assistant for your site", text: "Knows your prices and services, replies like a real manager, hands hot leads to you.", usd: 110, days: "5–10 days" },
      { title: "Review replies", text: "AI replies to reviews on Google, Yandex Maps, WB and Ozon in your voice. Negative ones go straight to your Telegram.", usd: 40, days: "2–3 days" },
      { title: "Lead automation", text: "Leads from your site, marketplaces and messengers land in a CRM or Google Sheet with an instant alert.", usd: 70, days: "2–5 days" },
      { title: "Prospecting and scraping", text: "Company databases, order monitoring across channels and job boards, AI filters out the junk.", usd: 100, days: "5–7 days" },
      { title: "Content generation", text: "Posts, product descriptions, marketplace listings and images from your template.", usd: 40, days: "2–4 days" },
      { title: "Analytics for WB/Ozon sellers", text: "Sales, stock and ad reports in Telegram with tips on what to do next.", usd: 110, days: "7–10 days" },
      { title: "Website or landing with a wow", text: "A fast site with 3D, animations, a lead form and an AI chat. Like this one.", usd: 110, days: "5–10 days" },
      { title: "Call and meeting transcripts", text: "A recording becomes text, a short summary and a task list.", usd: 100, days: "3–5 days" },
      { title: "Server, deploy and monitoring", text: "Your bot or site running on a VPS, with proxy, backups and Telegram alerts.", usd: 45, days: "1–2 days" },
    ],
  },
  process: {
    title: "How we work",
    steps: [
      { title: "Free demo", text: "Describe the task — in 1–2 days we show a working demo on your data." },
      { title: "50% upfront", text: "Like the demo? We fix the scope, timeline and price." },
      { title: "Delivery", text: "We build the full version, you review it and pay the rest." },
      { title: "Support", text: "We help with tweaks and the launch." },
    ],
  },
  contact: {
    title: "Let's discuss your task",
    text: "Message us on Telegram or by email: what you need and for what business. We'll reply with a plan and a timeline.",
    telegram: "Message on Telegram",
    email: "Send an email",
  },
  footer: { note: "Botsmith — bots and automation development." },
};
