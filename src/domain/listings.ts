export const canPublish = (name: string, url: string, cents: number) =>
  Boolean(name.trim()) &&
  url.startsWith("https://") &&
  Number.isSafeInteger(cents) &&
  cents > 0;
