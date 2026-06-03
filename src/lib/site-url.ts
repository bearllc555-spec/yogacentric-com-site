const DEFAULT_SITE_URL = "https://yogacentric-com-site.pages.dev";

/** Resolves site URL for metadata; empty CI vars must not break `new URL()`. */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return fromEnv || DEFAULT_SITE_URL;
}
