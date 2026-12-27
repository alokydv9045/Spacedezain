import { queryDb } from "@/lib/db";

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

interface SubscriberRow {
  email: string;
  subscribed_at: Date | string;
}

function toSubscriber(r: SubscriberRow): NewsletterSubscriber {
  return {
    email: r.email,
    subscribedAt:
      r.subscribed_at instanceof Date ? r.subscribed_at.toISOString() : String(r.subscribed_at),
  };
}

export async function listNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
  const { rows } = await queryDb<SubscriberRow>(
    "SELECT email, subscribed_at FROM newsletter_subscribers ORDER BY subscribed_at DESC"
  );
  return rows.map(toSubscriber);
}

export async function addNewsletterSubscriber(email: string): Promise<{
  subscriber: NewsletterSubscriber;
  alreadySubscribed: boolean;
}> {
  const clean = email.trim().toLowerCase();
  const existing = await queryDb<SubscriberRow>(
    "SELECT email, subscribed_at FROM newsletter_subscribers WHERE email = $1 LIMIT 1",
    [clean]
  );
  if (existing.rows[0]) {
    return { subscriber: toSubscriber(existing.rows[0]), alreadySubscribed: true };
  }

  const { rows } = await queryDb<SubscriberRow>(
    `INSERT INTO newsletter_subscribers (email) VALUES ($1)
     ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
     RETURNING email, subscribed_at`,
    [clean]
  );
  return { subscriber: toSubscriber(rows[0]!), alreadySubscribed: false };
}

export async function deleteNewsletterSubscriber(email: string): Promise<boolean> {
  const clean = email.trim().toLowerCase();
  const { rowCount } = await queryDb(
    "DELETE FROM newsletter_subscribers WHERE email = $1",
    [clean]
  );
  return Boolean(rowCount && rowCount > 0);
}
