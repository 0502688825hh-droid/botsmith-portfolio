export type Lang = "ru" | "en";
export const LANGS: readonly Lang[] = ["ru", "en"] as const;

export type CaseItem = {
  id: string;
  published: boolean;
  title: string;
  problem: string;
  solution: string;
  stack: string[];
  images: string[];
};

export type ServiceItem = { title: string; price: string; text: string };

export type Dict = {
  meta: { title: string; description: string };
  nav: { cases: string; demos: string; services: string; process: string; contact: string };
  hero: { badge: string; title: string; subtitle: string; ctaPrimary: string; ctaSecondary: string };
  cases: {
    title: string;
    subtitle: string;
    labels: { problem: string; solution: string; stack: string };
    items: CaseItem[];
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
  services: { title: string; items: ServiceItem[] };
  process: { title: string; steps: { title: string; text: string }[] };
  contact: { title: string; text: string; telegram: string; email: string };
  footer: { note: string };
};
