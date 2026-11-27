export const site = {
  name: 'HD METALI',
  descriptor: 'ŽELJEZARIJA',
  locale: 'hr-HR',
  defaultTitle: 'HD METALI — digitalna osnova',
  defaultDescription:
    'Digitalna osnova za buduće kataloge, upite i tehničke alate HD Metali.',
} as const;

export const navigation = [
  { label: 'Početna', href: '/' },
  { label: 'Asortiman', href: '/asortiman/' },
  { label: 'Kalkulatori', href: '/kalkulatori/' },
] as const;
