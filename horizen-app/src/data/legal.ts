/**
 * Terms and privacy text shown in Settings. DRAFT: written as a starting point
 * for Horizen to review with their lawyer before launch. Replace freely.
 */
export type LegalDoc = {
  title: string;
  updated: string;
  draft: boolean;
  sections: { heading: string; body: string }[];
};

export const terms: LegalDoc = {
  title: 'Terms & Conditions',
  updated: 'December 2026',
  draft: true,
  sections: [
    {
      heading: 'About these terms',
      body: 'These terms cover your use of the Horizen app. Your membership itself is governed by the membership agreement you sign with Horizen; if the two disagree, the membership agreement wins.',
    },
    {
      heading: 'Your account',
      body: 'Keep your login details private. Your check-in QR code is personal to you and may not be shared. Tell us straight away if you think someone else is using your account.',
    },
    {
      heading: 'Classes and bookings',
      body: 'Class times, coaches and spaces can change. Please cancel bookings you can’t make so someone else can take the spot. Repeated no-shows may limit future bookings.',
    },
    {
      heading: 'Payments',
      body: 'Membership fees and other charges are shown in the app in South African rand. Card payments are handled by our payment provider; Horizen never sees or stores your full card number. Cancellation and notice periods follow your membership agreement.',
    },
    {
      heading: 'Health and safety',
      body: 'Workouts in the app are general guidance, not medical advice. Check with a doctor before starting a new programme, work within your limits and follow staff instructions at the gym.',
    },
    {
      heading: 'Changes',
      body: 'We may update the app and these terms. We’ll let you know in the app about important changes.',
    },
  ],
};

export const privacy: LegalDoc = {
  title: 'Privacy Policy',
  updated: 'December 2026',
  draft: true,
  sections: [
    {
      heading: 'What we collect',
      body: 'Your name, email, phone number and membership details; your check-ins and class bookings; payment records (not your full card number); and messages you send us in the app.',
    },
    {
      heading: 'Why we use it',
      body: 'To run your membership, let you book classes and check in, take payments, show your progress and reply to you. We don’t sell your information.',
    },
    {
      heading: 'Who we share it with',
      body: 'Only service providers that help us run Horizen, such as our payment provider and hosting, under agreements that protect your information, or where the law requires it.',
    },
    {
      heading: 'Your rights (POPIA)',
      body: 'Under the Protection of Personal Information Act you can ask to see, correct or delete your information, or object to how we use it. Send us a message in the app (Settings → Send us feedback) and we’ll respond.',
    },
    {
      heading: 'Keeping it safe',
      body: 'Your login is stored securely on your phone, connections to our servers are encrypted, and staff access is limited to what they need.',
    },
  ],
};
