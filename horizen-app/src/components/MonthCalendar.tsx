import { View } from 'react-native';

import { colors, edge } from '@/theme';
import { addDays, isSameDay, startOfDay } from '@/utils/date';
import { Glass } from './Glass';
import { Icon } from './Icon';
import { Txt } from './Txt';
import { tapFeedback, Touchable } from './ui';

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

/** Month grid, Monday first. Days with classes get a dot; days outside min…max are greyed out. */
export function MonthCalendar({
  month,
  selected,
  onSelect,
  onMonthChange,
  dotFor,
  minDate,
  maxDate,
}: {
  /** Any day in the month to show. */
  month: Date;
  selected: Date;
  onSelect: (d: Date) => void;
  onMonthChange: (firstOfMonth: Date) => void;
  /** How many (filtered) classes are on that day; 0 hides the dot. */
  dotFor: (d: Date) => number;
  minDate: Date;
  maxDate: Date;
}) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const lead = (first.getDay() + 6) % 7; // Monday-first offset
  const gridStart = addDays(first, -lead);
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const rows = Math.ceil((lead + daysInMonth) / 7);
  const today = startOfDay(new Date());

  const prev = new Date(first.getFullYear(), first.getMonth() - 1, 1);
  const next = new Date(first.getFullYear(), first.getMonth() + 1, 1);
  const canPrev = next.getTime() > minDate.getTime() && first.getTime() > minDate.getTime();
  const canNext = next.getTime() <= maxDate.getTime();

  return (
    <Glass elevated="soft" style={{ padding: 16 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <MonthArrow back disabled={!canPrev} onPress={() => onMonthChange(prev)} />
        <Txt weight="extrabold" size={15} accessibilityRole="header">
          {first.toLocaleDateString('en-ZA', { month: 'long', year: 'numeric' })}
        </Txt>
        <MonthArrow disabled={!canNext} onPress={() => onMonthChange(next)} />
      </View>

      <View style={{ flexDirection: 'row', marginTop: 14 }}>
        {WEEKDAYS.map((w, i) => (
          <Txt key={i} weight="extrabold" size={10.5} color={colors.muted} style={{ flex: 1, textAlign: 'center' }}>
            {w}
          </Txt>
        ))}
      </View>

      {Array.from({ length: rows }, (_, r) => (
        <View key={r} style={{ flexDirection: 'row', marginTop: 6 }}>
          {Array.from({ length: 7 }, (_, c) => {
            const d = addDays(gridStart, r * 7 + c);
            const inMonth = d.getMonth() === first.getMonth();
            const inRange = d.getTime() >= minDate.getTime() && d.getTime() <= maxDate.getTime();
            const isSelected = isSameDay(d, selected);
            const isToday = isSameDay(d, today);
            const dots = inMonth && inRange ? dotFor(d) : 0;
            if (!inMonth) return <View key={c} style={{ flex: 1, height: 44 }} />;
            return (
              <Touchable
                key={c}
                disabled={!inRange}
                onPress={() => {
                  tapFeedback();
                  onSelect(d);
                }}
                accessibilityRole="button"
                accessibilityLabel={`${d.toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' })}${dots ? `, ${dots} classes` : ''}`}
                accessibilityState={{ selected: isSelected, disabled: !inRange }}
                style={{ flex: 1, height: 44, alignItems: 'center', justifyContent: 'center' }}
              >
                <View
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 18,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: isSelected ? colors.inkSoft : 'transparent',
                    borderWidth: isToday && !isSelected ? 1 : 0,
                    borderColor: colors.inkSoft,
                  }}
                >
                  <Txt
                    weight="extrabold"
                    size={13.5}
                    color={isSelected ? colors.cream : inRange ? colors.ink : colors.faint}
                    style={{ opacity: inRange ? 1 : 0.45 }}
                  >
                    {d.getDate()}
                  </Txt>
                </View>
                <View
                  style={{
                    position: 'absolute',
                    bottom: 1,
                    width: 5,
                    height: 5,
                    borderRadius: 3,
                    backgroundColor: dots ? colors.rose : 'transparent',
                  }}
                />
              </Touchable>
            );
          })}
        </View>
      ))}
    </Glass>
  );
}

function MonthArrow({ back = false, disabled, onPress }: { back?: boolean; disabled: boolean; onPress: () => void }) {
  return (
    <Touchable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={back ? 'Previous month' : 'Next month'}
      hitSlop={8}
      style={{
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: edge.soft,
        opacity: disabled ? 0.3 : 1,
      }}
    >
      <Icon name={back ? 'back' : 'chevron'} size={13} strokeWidth={2.4} />
    </Touchable>
  );
}
