import { useState } from 'react';
import { View } from 'react-native';

import type { Coach } from '@/data';
import {
  goalLabels,
  setClassFilters,
  timeHints,
  timeLabels,
  type ClassFilters,
  type ClassGoal,
  type TimeOfDay,
} from '@/state/classFilters';
import { colors } from '@/theme';
import { Sheet } from './Sheet';
import { Txt } from './Txt';
import { CtaButton, PillToggle, Touchable } from './ui';

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

/**
 * Filter the timetable by goal, time of day, coach and club. Changes are a draft
 * until "Show classes"; the button counts this week's matching classes.
 */
export function ClassFilterSheet({
  visible,
  onClose,
  current,
  coaches,
  clubs,
  countFor,
  onApply,
}: {
  visible: boolean;
  onClose: () => void;
  current: ClassFilters;
  coaches: Coach[];
  clubs: string[];
  countFor: (f: ClassFilters) => number;
  /** Called with the new filters after "Show classes". */
  onApply?: (f: ClassFilters) => void;
}) {
  // Mounted fresh each time it opens, so the draft starts from the saved filters.
  const [draft, setDraft] = useState(current);

  const count = countFor(draft);
  const anyPicked = draft.coaches.length + draft.times.length + draft.goals.length + draft.clubs.length > 0;

  return (
    <Sheet
      visible={visible}
      title="Filter classes"
      onClose={onClose}
      footer={
        <View style={{ gap: 10 }}>
          <CtaButton
            variant="dark"
            compact
            label={count === 1 ? 'SHOW 1 CLASS' : `SHOW ${count} CLASSES`}
            disabled={count === 0}
            onPress={() => {
              setClassFilters(draft);
              onApply?.(draft);
              onClose();
            }}
          />
          {count === 0 && (
            <Txt weight="semibold" size={12} color={colors.muted} style={{ textAlign: 'center' }}>
              No classes this week match all of these. Try removing one.
            </Txt>
          )}
        </View>
      }
    >
      <Group title="Your goal">
        {(Object.keys(goalLabels) as ClassGoal[]).map((g) => (
          <PillToggle
            key={g}
            label={goalLabels[g]}
            active={draft.goals.includes(g)}
            onPress={() => setDraft({ ...draft, goals: toggle(draft.goals, g) })}
          />
        ))}
      </Group>

      <Group title="Time of day">
        {(Object.keys(timeLabels) as TimeOfDay[]).map((t) => (
          <PillToggle
            key={t}
            label={`${timeLabels[t]} · ${timeHints[t]}`}
            active={draft.times.includes(t)}
            onPress={() => setDraft({ ...draft, times: toggle(draft.times, t) })}
          />
        ))}
      </Group>

      {clubs.length > 0 && (
        <Group title="Club">
          {clubs.map((c) => (
            <PillToggle
              key={c}
              label={c}
              active={draft.clubs.includes(c)}
              onPress={() => setDraft({ ...draft, clubs: toggle(draft.clubs, c) })}
            />
          ))}
        </Group>
      )}

      {coaches.length > 0 && (
        <Group title="Coach">
          {coaches.map((c) => (
            <PillToggle
              key={c.id}
              label={c.firstName}
              active={draft.coaches.includes(c.id)}
              onPress={() => setDraft({ ...draft, coaches: toggle(draft.coaches, c.id) })}
            />
          ))}
        </Group>
      )}

      {anyPicked && (
        <Touchable
          onPress={() => setDraft({ coaches: [], times: [], goals: [], clubs: [] })}
          accessibilityRole="button"
          style={{ alignSelf: 'center', marginTop: 20, padding: 8 }}
        >
          <Txt weight="extrabold" size={12.5} color={colors.muted}>
            Clear all filters
          </Txt>
        </Touchable>
      )}
    </Sheet>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ marginTop: 18 }}>
      <Txt weight="extrabold" size={10.5} tracking={2} color={colors.muted}>
        {title.toUpperCase()}
      </Txt>
      <View style={{ marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>{children}</View>
    </View>
  );
}
