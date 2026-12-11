export interface BlogCategoryConfig {
  slug: string;
  label: string;
  title: string;
  description: string;
  order: number;
}

export const BLOG_CATEGORIES: BlogCategoryConfig[] = [
  {
    slug: 'digitalni-saveti',
    label: 'Дигитални съвети',
    title: 'Дигитални съвети — Видео и практични насоки | Блог Weberest',
    description:
      'Кратки видеа и практични статии от рубриката „Дигитални съвети“ на Weberest за уеб сайтове, повече клиентски запитвания, SEO и AI видимост в ChatGPT.',
    order: 1,
  },
  {
    slug: 'seo',
    label: 'SEO',
    title: 'SEO оптимизация — Статии и съвети | Блог Weberest',
    description:
      'Практични ръководства за SEO оптимизация, по-добро класиране в Google и органичен трафик за вашия бизнес.',
    order: 2,
  },
  {
    slug: 'onlain-magazini',
    label: 'Онлайн магазини',
    title: 'Онлайн магазини — Цени, съвети и добри практики | Блог Weberest',
    description:
      'Полезни статии за изработка, ценообразуване, регистрация и развитие на успешен онлайн магазин в България.',
    order: 3,
  },
  {
    slug: 'novini',
    label: 'Новини',
    title: 'Новини и дигитални тенденции | Блог Weberest',
    description:
      'Актуални новини, стандарти за уеб сигурност, GDPR и полезни насоки за онлайн бизнеса от Weberest.',
    order: 4,
  },
];

const BY_LABEL = new Map(BLOG_CATEGORIES.map((category) => [category.label.toLowerCase(), category]));
const BY_SLUG = new Map(BLOG_CATEGORIES.map((category) => [category.slug, category]));

export function getBlogCategoryByLabel(label?: string): BlogCategoryConfig | undefined {
  if (!label) return undefined;
  return BY_LABEL.get(label.trim().toLowerCase());
}

export function getBlogCategoryBySlug(slug: string): BlogCategoryConfig | undefined {
  return BY_SLUG.get(slug.trim().toLowerCase());
}

export function getBlogCategoryHref(label?: string): string | undefined {
  const category = getBlogCategoryByLabel(label);
  return category ? `/bg/blog/category/${category.slug}/` : undefined;
}

export function collectActiveBlogCategories(labels: Array<string | undefined>): BlogCategoryConfig[] {
  const found = new Map<string, BlogCategoryConfig>();

  for (const label of labels) {
    const match = getBlogCategoryByLabel(label);
    if (match) {
      found.set(match.slug, match);
    }
  }

  return [...found.values()].sort((a, b) => a.order - b.order);
}
