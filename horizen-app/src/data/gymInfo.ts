/**
 * Horizen's contact details, shown on Help & support. Fill these in and the
 * matching buttons appear; while a value is null its button is hidden (the
 * in-app message form always works).
 */
export const gymInfo = {
  name: 'Horizen',
  /** e.g. '+27 21 123 4567' */
  phone: '066 216 7716' as string | null,
  /** WhatsApp number in international format without '+', e.g. '27821234567' */
  whatsapp: null as string | null,
  /** e.g. 'hello@horizen.co.za' */
  email: 'nandi@horizengym.com' as string | null,
  website: 'https://www.horizengym.com' as string | null,
  clubs: [
    { name: 'Sea Point', address: '126 Main Road, Sea Point, Cape Town, 8060' as string | null },
    { name: 'Gardens', address: null as string | null },
  ],
};

export const faqs: { q: string; a: string }[] = [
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
