/* Shared data for pages built on the new homepage design (HomeLayout). */
import { phoneLink } from './site';

/* Contact facts: identical to the current shared header/footer and the UroPharm page. */
export const mainPhone = '(419) 725-6850';
export const mainTel = phoneLink(mainPhone);

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/providers', label: 'Providers' },
  { href: '/clinic-locations', label: 'Clinics' },
  { href: '/surgery-locations', label: 'Surgery' },
  { href: '/patient-resources', label: 'Patient Resources' },
  { href: '/contact', label: 'Schedule Appointment' },
  { href: '/uropharm', label: 'Uro Pharmacy' },
  // Temporary placeholder: client-authorized interim link to /about until the nwoIR website URL is provided.
  { href: '/about', label: 'nwoIR' }
];

/* English number word for derived counts in hero/hint copy (e.g. 17 -> "Seventeen"). */
const words = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
const tens = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
export const numberWord = (n: number) => n < 20 ? words[n] : n < 100 ? tens[Math.floor(n / 10)] + (n % 10 ? '-' + words[n % 10].toLowerCase() : '') : String(n);
