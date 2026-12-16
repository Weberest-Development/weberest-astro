import type { ServiceCard } from './services-page';
import { servicesPageMain, servicesPageNew } from './services-page';
import { aboutImpact } from './about';

export interface HomeServiceCard extends ServiceCard {
  href: string;
  ctaLabel?: string;
}

export const homeServicesNew = servicesPageNew;

export const homeAiVideosPromo = {
  badge: 'НОВО',
  tag: 'Видео за бизнеса',
  title: 'AI кратки видеа за бизнеса',
  lead: 'От 2020 г. потребителите онлайн са с +20% повече, но трафикът към стандартните сайтове спада с около 25%. Създаваме редовни кратки видеа (9:16, до 60 сек.) с ваш дигитален AI аватар и клониран глас - без снимачен екип и без губене на време в монтаж.',
  bullets: [
    'Личен дигитален AI аватар, клониран глас и български субтитри',
    'Вертикален формат 9:16 за TikTok, Instagram Reels, Facebook и YouTube Shorts',
    '4, 8 или 12 видеа месечно с опция за директно публикуване',
    'Пакети от 250 EUR / месец без ДДС (0 EUR настройка при 3 месеца)',
  ],
  serviceHref: '/services/ai-videos/',
  serviceLabel: 'Вижте услугата и цените',
  inquiryHref: '/zapitanie/',
  inquiryLabel: 'Запитване',
  video: {
    src: 'videos/weberest-promo-ai-videos-9x16.mp4',
    poster: 'images/ai-videos-promo-poster.jpg',
    title: 'AI кратки видеа за бизнеса - промо видео от Weberest',
    description:
      'Кратки вертикални видеа (9:16, до 60 сек.) с дигитален AI аватар и клониран глас за TikTok, Instagram Reels, Facebook и YouTube Shorts.',
    duration: '0:40',
    durationIso: 'PT40S',
    uploadDate: '2026-12-15',
    caption: 'Реално демо: дигитален AI аватар + клониран глас (0:40)',
  },
};

export const homeServicesMain = {
  eyebrow: '02 · Услуги',
  title: 'Цялостни дигитални решения',
  lead: 'От корпоративен сайт и онлайн магазин до маркетинг, мобилни приложения и поддръжка.',
  allServicesHref: '/services/',
  allServicesLabel: 'Всички услуги',
  items: [
    {
      ...servicesPageMain.items[0],
      href: '/services/websites/',
      ctaLabel: 'Уебсайтове',
    },
    {
      ...servicesPageMain.items[1],
      href: '/services/ecommerce/',
      ctaLabel: 'E-commerce',
    },
    {
      ...servicesPageMain.items[2],
      href: '/services/software/',
      ctaLabel: 'Разработки',
    },
    {
      ...servicesPageMain.items[3],
      href: '/services/mobile/',
      ctaLabel: 'Мобилни приложения',
    },
    {
      ...servicesPageMain.items[4],
      href: '/services/marketing/',
      ctaLabel: 'Маркетинг',
    },
    {
      ...servicesPageMain.items[5],
      href: '/services/support/',
      ctaLabel: 'Поддръжка',
    },
  ] satisfies HomeServiceCard[],
};

/** Проекти, които винаги се показват първи в портфолиото на началната страница */
export const homeFeaturedPortfolioSlugs = ['realistimo-com'] as const;
export const homeExcludedPortfolioSlugs = ['trfish'] as const;

export interface DigitalTipEpisode {
  id: string;
  episode: string;
  topic: string;
  title: string;
  summary: string;
  duration: string;
  durationIso: string;
  videoSrc: string;
  posterSrc: string;
  uploadDate: string;
  articleHref?: string;
}

export const homeDigitalTips = {
  eyebrow: '03 · Дигитални съвети',
  badge: 'Кратки видеа',
  title: 'Дигитални съвети от Weberest',
  lead: 'Практични кратки видеа за уеб сайтове, AI видимост и онлайн клиенти — конкретни насоки от опита ни, които можете да приложите веднага.',
  ctaHref: '/it-konsultacia/#contact-form',
  ctaLabel: 'Безплатна консултация',
  blogCategoryHref: '/blog/category/digitalni-saveti/',
  blogCategoryLabel: 'Всички статии „Дигитални съвети“',
  episodes: [
    {
      id: 'ep01-site-clients',
      episode: 'Епизод 01',
      topic: 'Уеб сайтове',
      title: 'Защо сайтът ви не носи достатъчно запитвания?',
      summary: 'Как скоростта, структурата и AI видимостта превръщат сайта от онлайн визитка в канал за реални клиенти.',
      duration: '0:45',
      durationIso: 'PT45S',
      videoSrc: 'videos/digital-tips/weberest-ep01-site-clients-9x16.mp4',
      posterSrc: 'images/video-posters/digital-tips-ep01.jpg',
      uploadDate: '2026-12-10',
      articleHref: '/zashto-saitat-vi-ne-nosi-klienti/',
    },
    {
      id: 'ep02-chatgpt-business',
      episode: 'Епизод 02',
      topic: 'AI & ChatGPT',
      title: 'Може ли ChatGPT да препоръча вашия бизнес?',
      summary: '3 ключови фактора — техническа достъпност, актуално съдържание и онлайн репутация, за да ви препоръчва AI.',
      duration: '1:00',
      durationIso: 'PT1M0S',
      videoSrc: 'videos/digital-tips/weberest-ep02-chatgpt-business-9x16.mp4',
      posterSrc: 'images/video-posters/digital-tips-ep02.jpg',
      uploadDate: '2026-12-11',
      articleHref: '/moje-li-chatgpt-da-preporacha-vashiya-biznes/',
    },
    {
      id: 'ep03-5-seconds',
      episode: 'Епизод 03',
      topic: 'Скорост & UX',
      title: 'Защо клиентите напускат сайта ви още в първите 5 секунди?',
      summary: '3 практични стъпки — WebP оптимизация, ясен първи екран и мобилен тест, които превръщат посетителите в клиенти.',
      duration: '0:57',
      durationIso: 'PT57S',
      videoSrc: 'videos/digital-tips/weberest-ep03-5-seconds-9x16.mp4',
      posterSrc: 'images/video-posters/digital-tips-ep03.jpg',
      uploadDate: '2026-12-16',
      articleHref: '/zashto-klientite-napuskat-saita-vi-v-parvite-5-sekundi/',
    },
  ] satisfies DigitalTipEpisode[],
};

export const homeVideos = {
  eyebrow: '05 · Медии',
  title: 'Weberest в медиите',
  lead: 'Нашият екип често е канен в местни и регионални медии за теми свързани с дигитален маркетинг, технологии и онлайн бизнес.',
  featuredVideo: {
    id: 't-XaiMRvz1M',
    title: 'Колко струва изработката на онлайн магазин в България — бърз гид',
    href: '/kolko-struva-izrabotkata-na-online-magazin/',
    label: 'Вижте статията',
  },
  videos: aboutImpact.media.videos,
};
