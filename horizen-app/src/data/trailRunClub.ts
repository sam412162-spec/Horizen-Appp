/**
 * Horizen Trail Run Club: a free Saturday community run, separate from the gym
 * classes and open to non-members. Shown on the Classes screen on Saturdays.
 */
export const trailRunClub = {
  title: 'Horizen Trail Run Club',
  tagline: 'Explore Cape Town, one trail at a time',
  adventures: [
    'Flat & Easy (Urban / Coastal)',
    'Scenic Contour & Moderate Mountain',
    'Shaded Forest & Greenbelt',
  ],
  welcome: 'Everyone is welcome. No gym membership needed. Just RSVP so we know you’re coming.',
  details: 'Routes, distances, meeting points and times are shared weekly in the WhatsApp group.',
  footer: 'Good trails. Great people. Beautiful views.',
  /** WhatsApp group invite link. While null, the button shows "Link coming soon". */
  whatsappUrl: null as string | null,
  /** Day the club runs (0 = Sunday … 6 = Saturday). */
  weekday: 6,
};
