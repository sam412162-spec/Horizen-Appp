import type { Href } from 'expo-router';
import { useSyncExternalStore } from 'react';

import { gym, trailRunClub } from '@/data';
import type { IconName } from '@/components/Icon';
import { useApp, useMember } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { formatTime, relativeDayLabel } from '@/utils/date';
import { formatMoney } from '@/utils/money';

export interface AppNotification {
  id: string;
  icon: IconName;
  title: string;
  body: string;
  href: Href;
}

/**
 * The member's notifications, worked out from their account: payments due,
 * upcoming bookings, membership ending, Saturday's run club.
 */
export function useNotifications() {
  const member = useMember();
  const { dataVersion } = useApp();
  return useAsync(async () => {
    const [invoices, bookings, membership] = await Promise.all([
      gym.getInvoices(member.id),
      gym.getBookings(member.id, 'upcoming'),
      gym.getMembership(member.id),
    ]);
    const list: AppNotification[] = [];
    const now = Date.now();

    for (const inv of invoices.filter((i) => i.status === 'overdue' || i.status === 'failed' || i.status === 'due')) {
      list.push({
        id: `inv-${inv.id}-${inv.status}`,
        icon: 'card',
        title: inv.status === 'due' ? 'Payment due' : 'Payment overdue',
        body: `${inv.description}: ${formatMoney(inv.amount)}. Tap to pay.`,
        href: '/billing',
      });
    }

    for (const c of bookings.filter((b) => new Date(b.startsAt).getTime() - now < 48 * 3600_000)) {
      const start = new Date(c.startsAt);
      list.push({
        id: `class-${c.id}`,
        icon: 'calendar',
        title: 'Class reminder',
        body: `${c.name}, ${relativeDayLabel(start).toLowerCase()} at ${formatTime(start)}${c.club ? ` (${c.club})` : ''}.`,
        href: `/class/${c.id}`,
      });
    }

    const daysLeft = Math.ceil((new Date(membership.validUntil).getTime() - now) / 86_400_000);
    if (daysLeft <= 30) {
      list.push({
        id: `membership-${membership.validUntil}`,
        icon: 'crown',
        title: daysLeft < 0 ? 'Membership expired' : 'Membership ending soon',
        body: daysLeft < 0 ? 'Renew to keep training.' : `Your ${membership.planName} ends in ${daysLeft} days.`,
        href: '/membership',
      });
    }

    const toSat = (trailRunClub.weekday - new Date().getDay() + 7) % 7;
    if (toSat <= 2) {
      list.push({
        id: `trail-${new Date(now + toSat * 86_400_000).toDateString()}`,
        icon: 'flame',
        title: trailRunClub.title,
        body: `${toSat === 0 ? 'Today' : toSat === 1 ? 'Tomorrow' : 'This Saturday'}: free trail run. Easy pace, no sign-up needed.`,
        href: '/classes',
      });
    }
    return list;
  }, [member.id, dataVersion]);
}

// Which notifications the member has already seen (this session).
let seen = new Set<string>();
const listeners = new Set<() => void>();

export function markNotificationsSeen(ids: string[]) {
  if (ids.every((id) => seen.has(id))) return;
  seen = new Set([...seen, ...ids]);
  listeners.forEach((l) => l());
}

export function useSeenNotifications() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => seen,
    () => seen,
  );
}
