import type { CookieUpdater } from "../../../storage/safeCookie.ts";

const OPT_OUT_KEYS = new Map<string, Record<string, unknown>>([
  [
    "oai/apps/noAuthAdsControls",
    {
      personalizationEnabled: false,
    },
  ],
]);

const parseExistingObject = function (
  raw: string | null,
): Record<string, unknown> {
  if (!raw) {
    return {};
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
  } catch {
    return {};
  }

  return {};
};

export const optOutAds = function (
  safeCookie: CookieUpdater,
  safeStorage: Storage,
) {
  // Old location in Local storage
  for (const [key, value] of OPT_OUT_KEYS) {
    const existing = parseExistingObject(safeStorage.getItem(key));
    safeStorage.setItem(key, JSON.stringify({ ...existing, ...value }));
  }

  // New location in document.cookie
  safeCookie
    .ensureCookie("oai_consent_analytics", false)
    .ensureCookie("oai_consent_marketing", false)
    .ensureCookie("oai_consent_personalization", false)
    .ensureCookie("oai-no-auth-ads-personalization", 0)
    .apply();
};
