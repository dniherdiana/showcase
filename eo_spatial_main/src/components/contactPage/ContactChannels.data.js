import { siteContact } from '../common/Site.data.js';

export const contactChannelsData = {
  phoneCard: {
    label: 'Call the studio',
    display: siteContact.phoneDisplay,
    href: siteContact.phoneHref,
    note: 'For event dates, venue checks, and touring plans',
  },
  emailCard: {
    label: 'Email the production team',
    display: siteContact.emailDisplay,
    href: siteContact.emailHref,
    note: 'Send event briefs, CAD plots, and tender documents',
  },
  officeCard: {
    name: siteContact.officeName,
    addressLabel: 'Address',
    address: siteContact.officeAddress,
    hoursLabel: 'Studio hours',
    hours: siteContact.officeHours,
  },
  locationFigure: {
    imageAlt: 'London studio district and surrounding buildings',
    district: siteContact.officeDistrict,
    shortAddress: siteContact.officeShortAddress,
    mapsUrl: siteContact.mapsUrl,
    mapCtaLabel: 'View on Map',
  },
};
