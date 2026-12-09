import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { View } from 'react-native';

import { ClassFilterSheet } from '@/components/ClassFilterSheet';
import { ClassRow } from '@/components/ClassRow';
import { Icon } from '@/components/Icon';
import { MonthCalendar } from '@/components/MonthCalendar';
import { TrailRunClubCard } from '@/components/TrailRunClubCard';
import { Txt } from '@/components/Txt';
import {
  EmptyState,
  ErrorState,
  IconButton,
  Loading,
  Screen,
  ScreenHeader,
  tapFeedback,
  Touchable,
} from '@/components/ui';
import { gym, trailRunClub, type ClassSession, type Coach } from '@/data';
import { useApp } from '@/state/AppState';
import {
  activeFilterCount,
  clearClassFilters,
  goalLabels,
  matchesFilters,
  setClassFilters,
  timeLabels,
  timeOfDay,
  useClassFilters,
  type ClassFilters,
  type TimeOfDay,
} from '@/state/classFilters';
import { useAsync } from '@/state/useAsync';
import { colors, edge } from '@/theme';
import { addDays, dayShort, formatLongDate, isSameDay, startOfDay } from '@/utils/date';

/** How far ahead the calendar lets members look. */
const DAYS_AHEAD = 90;

export default function ClassesScreen() {
  const { bookmarks, toggleBookmark } = useApp();
  const filters = useClassFilters();
  const filterCount = activeFilterCount(filters);
  const [view, setView] = useState<'week' | 'month'>('week');
  const [filterOpen, setFilterOpen] = useState(false);

  const today = useMemo(() => startOfDay(new Date()), []);
  const lastDay = useMemo(() => addDays(today, DAYS_AHEAD), [today]);
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState(today);

  // The week strip: seven days from today, or from the day picked in the calendar if it's later.
  const stripStart = selected.getTime() < addDays(today, 7).getTime() ? today : selected;
  const stripTime = stripStart.getTime();
  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(new Date(stripTime), i)), [stripTime]);

  // One full week of the timetable: filter options, the counts in the filter sheet and the calendar dots.
  const week = useAsync(
    () => Promise.all(Array.from({ length: 7 }, (_, i) => gym.getClassesForDay(addDays(today, i)))),
    [today.getTime()],
  );
  const weekClasses = useMemo(() => (week.data ?? []).flat(), [week.data]);
  const coaches = useMemo(() => {
    const byId = new Map<string, Coach>();
    weekClasses.forEach((c) => c.coach && byId.set(c.coach.id, c.coach));
    return [...byId.values()].sort((a, b) => a.firstName.localeCompare(b.firstName));
  }, [weekClasses]);
  const clubs = useMemo(
    () => [...new Set(weekClasses.map((c) => c.club).filter((c): c is string => !!c))].sort(),
    [weekClasses],
  );
  const countFor = (f: ClassFilters) => weekClasses.filter((c) => matchesFilters(c, f)).length;
  // The timetable repeats weekly, so a date's count is its weekday's.
  const countOn = (d: Date, f: ClassFilters = filters) =>
    (week.data ?? [])
      .find((list) => list[0] && new Date(list[0].startsAt).getDay() === d.getDay())
      ?.filter((c) => matchesFilters(c, f)).length ?? 0;
  // After filtering, move to the first day (from the one showing) that has a matching class.
  const jumpToMatch = (f: ClassFilters) => {
    for (let i = 0; i < 7; i++) {
      const d = addDays(selected, i);
      if (d.getTime() > lastDay.getTime()) break;
      if (countOn(d, f) > 0) {
        setSelected(d);
        setMonth(d);
        return;
      }
    }
  };

  const classes = useAsync(() => gym.getClassesForDay(selected), [selected.getTime()]);
  const shown = (classes.data ?? []).filter((c) => matchesFilters(c, filters));
  const hiddenByFilters = (classes.data?.length ?? 0) - shown.length;
  const isRunClubDay = selected.getDay() === trailRunClub.weekday;

  const groups = (['morning', 'afternoon', 'evening'] as TimeOfDay[])
    .map((t) => ({ t, list: shown.filter((c) => timeOfDay(c) === t) }))
    .filter((g) => g.list.length > 0);

  const pick = (d: Date) => {
    tapFeedback();
    setSelected(d);
  };

  const renderList = (list: ClassSession[]) => (
    <View style={{ marginTop: 12, gap: 10 }}>
      {list.map((c) => (
        <ClassRow
          key={c.id}
          session={c}
          bookmarked={bookmarks.has(c.id)}
          onToggleBookmark={() => toggleBookmark(c.id)}
          onPress={() => router.push(`/class/${c.id}`)}
        />
      ))}
    </View>
  );

  return (
    <Screen>
      <ScreenHeader
        title="Classes"
        onBack={() => router.navigate('/home')}
        right={
          <>
            <IconButton icon="filter" label="Filter classes" badge={filterCount} onPress={() => setFilterOpen(true)} />
            <IconButton
              icon={view === 'week' ? 'calendar' : 'list'}
              label={view === 'week' ? 'Calendar view' : 'Week view'}
              onPress={() => {
                tapFeedback();
                setMonth(selected);
                setView(view === 'week' ? 'month' : 'week');
              }}
            />
            <IconButton icon="bookmark" label="My bookings" onPress={() => router.navigate('/schedule')} />
          </>
        }
      />

      {filterCount > 0 && <ActiveFilters filters={filters} coaches={coaches} />}

      {view === 'week' ? (
        <View style={{ marginTop: 22, flexDirection: 'row', gap: 8 }}>
          {days.map((d) => {
            const active = isSameDay(d, selected);
            const none = filterCount > 0 && week.data && countOn(d) === 0;
            return (
              <Touchable
                key={d.getTime()}
                onPress={() => pick(d)}
                accessibilityRole="button"
                accessibilityLabel={formatLongDate(d)}
                accessibilityState={{ selected: active }}
                style={{
                  flex: 1,
                  borderRadius: 18,
                  borderCurve: 'continuous',
                  borderWidth: 1,
                  borderColor: active ? colors.inkSoft : colors.glassBorderStrong,
                  backgroundColor: active ? colors.inkSoft : edge.soft,
                  paddingVertical: 13,
                  alignItems: 'center',
                  gap: 5,
                  opacity: none && !active ? 0.45 : 1,
                }}
              >
                <Txt
                  weight="extrabold"
                  size={9.5}
                  tracking={1.2}
                  color={active ? colors.cream : colors.ink}
                  style={{ opacity: 0.7 }}
                >
                  {dayShort(d)}
                </Txt>
                <Txt weight="extrabold" size={17} color={active ? colors.cream : colors.ink}>
                  {d.getDate()}
                </Txt>
              </Touchable>
            );
          })}
        </View>
      ) : (
        <View style={{ marginTop: 20 }}>
          <MonthCalendar
            month={month}
            selected={selected}
            onSelect={pick}
            onMonthChange={setMonth}
            dotFor={(d) => countOn(d)}
            minDate={today}
            maxDate={lastDay}
          />
        </View>
      )}

      <Txt weight="bold" size={12.5} color={colors.muted} style={{ marginTop: 18 }}>
        {formatLongDate(selected)}
        {filterCount > 0 && classes.data ? ` · ${shown.length} of ${classes.data.length} classes` : ''}
      </Txt>

      {classes.error && (
        <View style={{ marginTop: 20 }}>
          <ErrorState error={classes.error} onRetry={classes.reload} />
        </View>
      )}
      {classes.loading && !classes.data ? (
        <Loading />
      ) : (
        <View style={{ opacity: classes.loading ? 0.6 : 1 }}>
          {groups.map((g) => (
            <View key={g.t}>
              <Txt weight="extrabold" size={15} style={{ marginTop: 20 }}>
                {timeLabels[g.t]}
              </Txt>
              {renderList(g.list)}
            </View>
          ))}
          {classes.data && shown.length === 0 && (
            <View style={{ marginTop: 20, gap: 12 }}>
              <EmptyState
                text={
                  hiddenByFilters > 0
                    ? `No classes match your filters on this day (${hiddenByFilters} hidden).`
                    : 'No classes scheduled for this day.'
                }
              />
              {hiddenByFilters > 0 && (
                <Touchable
                  onPress={clearClassFilters}
                  accessibilityRole="button"
                  style={{ alignSelf: 'center', padding: 8 }}
                >
                  <Txt weight="extrabold" size={12.5} style={{ textDecorationLine: 'underline' }}>
                    Clear filters
                  </Txt>
                </Touchable>
              )}
            </View>
          )}
        </View>
      )}

      {/* Separate from the gym classes: a free community run, open to non-members. */}
      {isRunClubDay && <TrailRunClubCard key={selected.getTime()} date={selected} style={{ marginTop: 26 }} />}

      {filterOpen && (
        <ClassFilterSheet
          visible
          onClose={() => setFilterOpen(false)}
          current={filters}
          coaches={coaches}
          clubs={clubs}
          countFor={countFor}
          onApply={jumpToMatch}
        />
      )}
    </Screen>
  );
}

/** The filters that are on, each removable with a tap. */
function ActiveFilters({ filters, coaches }: { filters: ClassFilters; coaches: Coach[] }) {
  const chips: { key: string; label: string; remove: () => ClassFilters }[] = [
    ...filters.goals.map((g) => ({
      key: `g-${g}`,
      label: goalLabels[g],
      remove: () => ({ ...filters, goals: filters.goals.filter((x) => x !== g) }),
    })),
    ...filters.times.map((t) => ({
      key: `t-${t}`,
      label: timeLabels[t],
      remove: () => ({ ...filters, times: filters.times.filter((x) => x !== t) }),
    })),
    ...filters.clubs.map((c) => ({
      key: `c-${c}`,
      label: c,
      remove: () => ({ ...filters, clubs: filters.clubs.filter((x) => x !== c) }),
    })),
    ...filters.coaches.map((id) => ({
      key: `p-${id}`,
      label: `Coach ${coaches.find((c) => c.id === id)?.firstName ?? id}`,
      remove: () => ({ ...filters, coaches: filters.coaches.filter((x) => x !== id) }),
    })),
  ];
  return (
    <View style={{ marginTop: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
      {chips.map((c) => (
        <Touchable
          key={c.key}
          onPress={() => setClassFilters(c.remove())}
          accessibilityRole="button"
          accessibilityLabel={`Remove filter ${c.label}`}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 6,
            paddingVertical: 7,
            paddingLeft: 12,
            paddingRight: 10,
            borderRadius: 100,
            backgroundColor: colors.inkSoft,
          }}
        >
          <Txt weight="extrabold" size={11.5} color={colors.cream}>
            {c.label}
          </Txt>
          <Icon name="close" size={10} color={colors.cream} strokeWidth={2.6} />
        </Touchable>
      ))}
      <Touchable onPress={clearClassFilters} accessibilityRole="button" style={{ padding: 6 }}>
        <Txt weight="extrabold" size={11.5} color={colors.muted}>
          Clear all
        </Txt>
      </Touchable>
    </View>
  );
}
