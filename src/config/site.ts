/**
 * Site-wide settings. The site origin is not here: it comes from the
 * environment (see astro.config.mjs) and is available as `Astro.site`.
 */
export const site = {
  /** Used in page titles, Open Graph metadata and the RSS feed. */
  name: 'Rabah Ali Shah',
  /** Fallback meta description. Leave empty to omit the tag. */
  description:
    'Product Engineer building AI systems, data pipelines and scalable solutions for businesses.',
  /** Home page introduction. */
  role: 'Product Engineer',
  headline:
    'Product Engineer building AI systems, data pipelines and scalable solutions for businesses.',
  /** Author name for article structured data. Leave empty to omit it. */
  author: 'Rabah Ali Shah',
  /** X handle including the @. Leave empty to omit it. */
  twitterHandle: '',
  /** HTML language and Open Graph locale. */
  lang: 'en',
  locale: 'en_US',
  bookingURL: 'https://calendly.com/muhammadrabah-ali46/30min',
  /** File in public/. */
  resumeURL: '/Rabah_Ali_Shah_Resume.pdf',
  /** Public. Contact form messages are addressed here. */
  email: 'muhammadrabah.ali46@gmail.com',
  social: [
    { label: 'GitHub', href: 'https://github.com/rabahalishah' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rabahalishah/' },
    { label: 'Medium', href: 'https://medium.com/@muhammadrabah.ali46' },
  ],
};
