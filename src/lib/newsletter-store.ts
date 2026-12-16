import { readJsonStore, writeJsonStore } from "@/lib/file-store";

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

const STORE_FILE = "newsletter.json";

const globalForNewsletter = globalThis as unknown as {
  __spaceDezainSubscribers?: NewsletterSubscriber[];
};

function getStore(): NewsletterSubscriber[] {
  if (!globalForNewsletter.__spaceDezainSubscribers) {
    globalForNewsletter.__spaceDezainSubscribers = readJsonStore<NewsletterSubscriber[]>(
      STORE_FILE,
      () => []
    );
  }
  return globalForNewsletter.__spaceDezainSubscribers;
}

export function listNewsletterSubscribers(): NewsletterSubscriber[] {
  return getStore();
}

export function addNewsletterSubscriber(email: string): {
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
} {
  const clean = email.trim().toLowerCase();
  const store = getStore();
  const existing = store.find((s) => s.email === clean);
  if (existing) {
    return { subscriber: existing, alreadySubscribed: true };
  }
  const subscriber: NewsletterSubscriber = {
    email: clean,
    subscribedAt: new Date().toISOString(),
  };
  store.unshift(subscriber);
  writeJsonStore(STORE_FILE, store);
  return { subscriber, alreadySubscribed: false };
}

export function deleteNewsletterSubscriber(email: string): boolean {
  const clean = email.trim().toLowerCase();
  const store = getStore();
  const idx = store.findIndex((s) => s.email === clean);
  if (idx === -1) return false;
  store.splice(idx, 1);
  writeJsonStore(STORE_FILE, store);
  return true;
}
