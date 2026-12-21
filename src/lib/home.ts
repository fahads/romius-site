/* Shared data for pages built on the new homepage design (HomeLayout). */
import { phoneLink } from './site';

/* Contact facts: identical to the current shared header/footer and the URO Pharmacy page. */
export const mainPhone = '(419) 725-6850';
export const mainTel = phoneLink(mainPhone);

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/providers', label: 'Providers' },
  { href: '/clinic-locations', label: 'Clinics' },
  // Desktop bar shows 'Surgery'; the hamburger menu (<1120px) appends the xl suffix -> 'Surgery Locations'.
  { href: '/surgery-locations', label: 'Surgery', xl: 'Locations' },
  { href: '/patient-resources', label: 'Patient Resources' },
  { href: '/contact', label: 'Schedule Appointment' },
  { href: '/uropharm', label: 'URO Pharmacy' },
  // nwo IR: NWO Interventional Radiology page (URL /nwoir unchanged). Label is always 'nwo IR'
  // (lowercase nwo, two words), so this item opts out of the uppercase nav styling.
  { href: '/nwoir', label: 'nwo IR', caseless: true }
];

/* English number word for derived counts in hero/hint copy (e.g. 17 -> "Seventeen"). */
const words = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
const tens = ['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
export const numberWord = (n: number) => n < 20 ? words[n] : n < 100 ? tens[Math.floor(n / 10)] + (n % 10 ? '-' + words[n % 10].toLowerCase() : '') : String(n);
