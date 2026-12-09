/**
 * Horizen's contact details, shown on Help & support. Each club card shows a
 * button for every detail filled in here (directions, call, WhatsApp, email).
 */
export interface Club {
  name: string;
  address: string;
  /** As people dial it, e.g. '066 216 7716' or '+27 50 204 1417'. */
  phone?: string;
  /** Number that answers on WhatsApp, in the same format as phone. */
  whatsapp?: string;
  email?: string;
}

export const gymInfo = {
  name: 'Horizen',
  website: 'https://www.horizengym.com' as string | null,
  clubs: [
    {
      name: 'Sea Point',
      address: '126 Main Road, Sea Point, Cape Town, 8060',
      phone: '066 216 7716',
      whatsapp: '066 216 7716',
      email: 'nandi@horizengym.com',
    },
    {
      name: 'Gardens',
      address: '8 Vrede Street, Gardens, Cape Town',
      phone: '+27 50 204 1417',
      whatsapp: '+27 50 204 1417',
      email: 'gardens@horizengym.com',
    },
  ] as Club[],
};

/** '066 216 7716' or '+27 66 216 7716' → '27662167716' (for tel: and wa.me links). */
export function internationalNumber(n: string) {
  const digits = n.replace(/\D/g, '');
  return digits.startsWith('0') ? `27${digits.slice(1)}` : digits;
}

export const faqs: { q: string; a: string }[] = [
  {
    q: 'Where are the clubs?',
    a: 'Sea Point: 126 Main Road. Gardens: 8 Vrede Street. Tap “Directions” on a club above to open it in maps.',
  },
  {
    q: 'How do I check in?',
    a: 'Open Home and tap Check-in. Show the QR code at the front desk, or tap “Check in” on that page when you arrive.',
  },
  {
    q: 'How do I book or cancel a class?',
    a: 'Go to Classes, pick a day and a class, then tap Book. To cancel, open the class again (or Profile → My bookings) and tap Cancel booking.',
  },
  {
    q: 'Can I filter classes by coach or time?',
    a: 'Yes. On Classes, tap the filter button to pick your goal, the time of day, a club or a coach. Tap the calendar button to look further ahead.',
  },
  {
    q: 'How do I change or pay for my membership?',
    a: 'Profile → Membership & billing. Tap Change plan to switch, or Pay now if an amount is due. Payments go through a secure payment page.',
  },
  {
    q: 'I forgot my password.',
    a: 'On the sign-in screen, tap “Forgot password?” and we’ll email you a link to set a new one.',
  },
  {
    q: 'How do I switch to dark mode?',
    a: 'Profile → Settings (the gear at the top) → Theme Mode, then choose Light, Dark or System.',
  },
];
