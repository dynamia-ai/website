export interface YearbookBannerCopy {
  href: string;
  image: string;
  title: string;
  name: string;
  eyebrow: string;
  cta: string;
  description: string;
  wrapped: string;
}

// Switch this single constant if the final HAMi yearbook base URL changes,
// or set COMMUNITY_YEARBOOK_BANNER_ENABLED = false to take down the campaign cleanly.
export const COMMUNITY_YEARBOOK_BANNER_ENABLED = true;
export const YEARBOOK_BASE_URL = 'https://yearbook.project-hami.io/2026';

const BANNERS: Record<'en' | 'zh', YearbookBannerCopy> = {
  en: {
    href: `${YEARBOOK_BASE_URL}/`,
    image: '/images/yearbook-2026-globe.avif',
    title: '2026',
    name: 'Yearbook',
    eyebrow: 'HAMi Community',
    cta: 'Read the yearbook',
    description: 'A year of sharing GPUs on Kubernetes, told by the people who built HAMi.',
    wrapped: 'Get my Wrapped',
  },
  zh: {
    href: `${YEARBOOK_BASE_URL}/zh`,
    image: '/images/yearbook-2026-globe.avif',
    title: '2026',
    name: '社区年鉴',
    eyebrow: 'HAMi 社区',
    cta: '翻阅年鉴',
    description: '这一年，我们一起给 HAMi 带来了哪些变化？\n翻开年鉴，看看大家的故事。',
    wrapped: '个人年度报告',
  },
};

export function getCommunityYearbookBanner(locale: string): YearbookBannerCopy | null {
  if (!COMMUNITY_YEARBOOK_BANNER_ENABLED) return null;
  return locale === 'zh' ? BANNERS.zh : BANNERS.en;
}
