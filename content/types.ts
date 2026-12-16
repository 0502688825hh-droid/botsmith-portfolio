export type Lang = "ru" | "en";
export const LANGS: readonly Lang[] = ["ru", "en"] as const;

export type CaseItem = {
  id: string;
  published: boolean;
  title: string;
  problem: string;
  solution: string;
  result?: string;
  stack: string[];
  images: string[];
};

export type ServiceItem = { title: string; price: string; text: string };
export type ChatMessage = { from: "client" | "bot" | "card"; text: string };
export type IconName = "bot" | "brain" | "globe" | "bolt" | "radar" | "chart";

export type Dict = {
  meta: { title: string; description: string };
  nav: { cases: string; demos: string; infra: string; catalog: string; services: string; process: string; contact: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    chips: string[];
    chat: { name: string; status: string; typing: string; messages: ChatMessage[]; buttons: string[] };
  };
  marquee: string[];
  capabilities: { title: string; subtitle: string; items: { icon: IconName; title: string; text: string }[] };
  cases: {
    title: string;
    subtitle: string;
    labels: { problem: string; solution: string; result: string; stack: string };
    items: CaseItem[];
  };
  solutions: {
    title: string; example: string; task: string; quote: string; days: string;
    filters: string[];
    items: { title: string; task: string; messages: ChatMessage[]; tags: number[]; service: number }[];
  };
  estimate: {
    title: string; options: string[]; markets: string[]; market: string; note: string;
    localNote: string; empty: string; discuss: string; intro: string;
  };
  demos: {
    title: string;
    subtitle: string;
    demoMode: string;
    lead: {
      title: string;
      text: string;
      name: string;
      contact: string;
      task: string;
      submit: string;
      sending: string;
      tooMany: string;
      error: string;
      steps: string[];
    };
    assistant: {
      title: string;
      text: string;
      businessNote: string;
      placeholder: string;
      send: string;
      suggestions: string[];
    };
    booking: {
      title: string;
      text: string;
      service: string;
      slot: string;
      name: string;
      confirm: string;
      done: string;
      again: string;
      services: string[];
      slots: string[];
    };
  };
  services: {
    title: string; items: ServiceItem[]; intro: string; more: string; pricing: string;
    catalog: { title: string; text: string }[];
  };
  roleChat: {
    title: string; subtitle: string; roles: string[]; roleLabel: string; toneLabel: string; tones: string[];
    placeholder: string; send: string; reset: string; left: string; limit: string; tooLong: string; error: string;
    note: string; scripted: string; ai: string;
    glamp: { title: string; text: string; cta: string };
  };
  infra: {
    title: string; subtitle: string; example: string;
    columns: { title: string; items: string[] }[];
    cards: { title: string; text: string }[];
    terminal: string[];
  };
  aiCatalog: {
    title: string; subtitle: string; from: string; days: string; discuss: string; message: string; note: string;
    items: { title: string; text: string; usd: number; days: string }[];
  };
  process: { title: string; steps: { title: string; text: string }[] };
  contact: { title: string; text: string; telegram: string; email: string };
  footer: { note: string };
};
