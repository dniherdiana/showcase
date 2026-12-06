import { siteContact } from '../common/Site.data.js';

export const meetingSlots = ['09:00 GMT', '11:00 GMT', '14:00 GMT', '16:00 GMT'];

export const eventCategoryOptions = [
  { value: 'staging', label: 'Stage Engineering & Rigging' },
  { value: 'concert', label: 'Concert & Arena Tour' },
  { value: 'nightlife', label: 'Nightlife & Warehouse Show' },
  { value: 'corporate', label: 'Big Corporate Launch / Keynote' },
  { value: 'premium', label: 'Premium Brand Event / Patron Gala' },
  { value: 'av', label: 'Touring AV & Power Only' },
];

export const contactFormData = {
  heading: 'Event Brief',
  subheading: 'A few details to get the conversation started',
  fields: {
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g. Alex Taylor',
    companyLabel: 'Company or Promoter',
    companyPlaceholder: 'e.g. Northbridge Group',
    emailLabel: 'Work Email *',
    emailPlaceholder: 'name@company.com',
    phoneLabel: 'Direct Phone *',
    phonePlaceholder: '+44 20 7946 0000',
    categoryLabel: 'Event Type *',
    categoryPlaceholder: 'Select an event type',
    dateLabel: 'Target Event Date',
    messageLabel: 'Event Scope & Questions *',
    messagePlaceholder:
      'Include expected guest count, host city, curfew hours, and stage or audio requirements.',
    slotsLegend: 'Preferred call time (GMT)',
  },
  submitLabel: 'Review Your Event Brief',
  status: {
    heading: 'Your event brief is ready',
    description:
      'Review the details in your email app, then send the brief when you’re ready.',
    emailCtaLabel: 'Review and Send Email',
    emailHref: siteContact.emailHref,
    phoneCtaLabel: 'Call the Studio',
    phoneHref: siteContact.phoneHref,
  },
  defaultSlot: '14:00 GMT',
  subjectPrefix: 'Event production inquiry:',
  validation: {
    name: 'Please enter your full name (at least 2 characters).',
    email: 'Please enter a valid work email address.',
    phone: 'Please enter a valid phone number.',
    category: 'Please select an event type.',
    message: 'Please include a brief summary of your event (at least 10 characters).',
  },
};
