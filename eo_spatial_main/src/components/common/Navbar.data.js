import { siteBrand } from './Site.data.js';

export const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/portfolio' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export const navbarData = {
  shortMark: siteBrand.shortMark,
  brandName: siteBrand.name,
  showcaseTag: siteBrand.showcaseTag,
  liveTag: siteBrand.liveTag,
  primaryNavAria: 'Primary navigation',
  mobileNavAria: 'Mobile navigation',
  closeAria: 'Close navigation menu',
  closeLabel: 'Close',
  mobileCapsuleTitle: 'Stagegrid · Navigation',
  mobileMenuLabel: 'Menu',
  desktopCtaLabel: 'Plan Your Event',
  desktopCtaHref: '/contact',
  mobileCtaLabel: 'Plan Your Event',
  mobileCtaHref: '/contact',
};
