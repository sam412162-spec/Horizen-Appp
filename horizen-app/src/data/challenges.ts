/**
 * Horizen challenges, shown on Home. Prizes can be memberships, exclusive deals
 * or merch, and some challenges are open to non-members too. Put the live one
 * first; set `live: false` once it ends so it moves to "Past challenges".
 */
export interface Challenge {
  id: string;
  name: string;
  live: boolean;
  /** One line under the name. */
  summary: string;
  /** Longer text on the challenge page. */
  about?: string;
  prizes: string[];
  /** How to take part, shown on the challenge page. */
  howToJoin?: string;
  /** e.g. "Members and non-members" */
  openTo?: string;
}

export const challenges: Challenge[] = [
  {
    id: '24-days',
    name: '24 Days of Christmas',
    live: true,
    summary: '24 days of challenges in the run-up to Christmas.',
    prizes: ['Free memberships', 'Exclusive deals', 'Horizen merch'],
  },
  {
    id: 'copenhagen',
    name: 'Copenhagen Challenge',
    live: false,
    summary: 'Our last challenge. Thanks to everyone who took part.',
    prizes: [],
  },
];
