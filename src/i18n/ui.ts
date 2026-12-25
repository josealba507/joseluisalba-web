// The site is English-only since the Dec 2026 redesign. The old Spanish URLs
// under /es/ redirect to their English pages in public/.htaccess.
export const languages = { en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'nav.projects': 'Projects',
    'nav.blog': 'Writing',
    'nav.about': 'About',
    'nav.resume': 'Resume',
    'nav.contact': 'Contact',
    'blog.latest': 'Latest writing',
    'blog.all': 'All posts →',
    'blog.allTitle': 'Writing',
    'post.nextIn': 'Next in',
    'post.minRead': 'min read',
    'footer.github': 'GitHub',
    'footer.linkedin': 'LinkedIn',
    'footer.rss': 'RSS',
  },
} as const;

type UiKey = keyof (typeof ui)[typeof defaultLang];

export function t(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

export const routes = {
  home: (_lang: Lang) => '/',
  projects: (_lang: Lang) => '/projects/',
  blog: (_lang: Lang) => '/blog/',
  about: (_lang: Lang) => '/about/',
  resume: (_lang: Lang) => '/resume/Jose-Luis-Alba-Resume.pdf',
  contact: (_lang: Lang) => '/contact/',
  rss: (_lang: Lang) => '/rss.xml',
};

// A post's collection slug is "en/slug": a 3-character language prefix
// (unlike `id`, which also carries the ".md" extension).
export function postUrl(_lang: Lang, entrySlug: string) {
  return `/blog/${entrySlug.slice(3)}/`;
}
