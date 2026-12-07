/* Shared data for pages built on the new homepage design (HomeLayout). */
import { phoneLink } from './site';

/* Contact facts: identical to the current shared header/footer and the UroPharm page. */
export const mainPhone = '(419) 725-6850';
export const mainTel = phoneLink(mainPhone);

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/providers', label: 'Providers' },
  { href: '/clinic-locations', label: 'Locations' },
  { href: '/patient-resources', label: 'Patient Resources' },
  { href: '/contact', label: 'Schedule Appointment' },
  { href: '/uropharm', label: 'Uro Pharmacy' },
  // Temporary placeholder: client-authorized interim link to /about until the nwoIR website URL is provided.
  { href: '/about', label: 'nwoIR' }
];
