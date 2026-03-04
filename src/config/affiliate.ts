/**
 * Affiliate / referral URLs and assets.
 * Override with PUBLIC_BETLABEL_REFERRAL_URL in .env if needed.
 */
const envUrl = import.meta.env?.PUBLIC_BETLABEL_REFERRAL_URL;

export const BETLABEL_REFERRAL_URL =
  (envUrl as string | undefined) || 'https://betlbl.com?bf=6858ac6c4bbc5_11430411467';

export const BETLABEL_BANNER_PATHS = [
  '/banners/betlabel-300x250.png',
  '/banners/betlabel-728x90.png',
  '/banners/betlabel-160x600.png',
] as const;
