import { useState } from 'react';

import { TrailRunClubCard } from '@/components/TrailRunClubCard';
import { Screen, ScreenHeader } from '@/components/ui';
import { trailRunClub } from '@/data';
import { addDays, startOfDay } from '@/utils/date';

/** Horizen Run Club, opened from Home. Shows the next Saturday's run (today, if it's Saturday). */
export default function RunClubScreen() {
  const [day] = useState(() => {
    const today = startOfDay(new Date());
    return addDays(today, (trailRunClub.weekday - today.getDay() + 7) % 7);
  });
  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Run Club" />
      <TrailRunClubCard date={day} style={{ marginTop: 20 }} />
    </Screen>
  );
}
