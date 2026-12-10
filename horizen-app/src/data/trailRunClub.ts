/**
 * Horizen Run Club: free Saturday-morning trail runs, separate from the gym
 * classes and open to non-members. Shown on the Classes screen on Saturdays
 * and on Home. Text is the gym's own.
 */
export const trailRunClub = {
  kicker: 'FIND YOUR PACE',
  title: 'Horizen Run Club',
  tagline: 'Easy pace, no one gets left behind. No sign-up needed.',
  rhythm: 'A little rhythm for your week.',
  sessionTitle: 'Saturday morning trails',
  sessionText: 'Every Saturday, with new locations shared every week.',
  galleryTitle: 'We’ve gone places together.',
  /** Photos from past runs, shown as a swipeable strip. */
  photos: [
    require('../../assets/images/runclub/run1.jpg'),
    require('../../assets/images/runclub/run2.jpg'),
    require('../../assets/images/runclub/run3.jpg'),
    require('../../assets/images/runclub/run4.jpg'),
    require('../../assets/images/runclub/run5.jpg'),
    require('../../assets/images/runclub/run6.jpg'),
  ] as number[],
  /** WhatsApp group invite link. While null, the button says the link is on its way. */
  whatsappUrl: null as string | null,
  /** Day the club runs (0 = Sunday … 6 = Saturday). */
  weekday: 6,
};
