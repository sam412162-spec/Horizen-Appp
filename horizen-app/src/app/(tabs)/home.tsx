import { router } from 'expo-router';
import { View } from 'react-native';

import { Wordmark } from '@/components/Brand';
import { MembershipCard, PhotoCard } from '@/components/cards';
import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { MemberQR } from '@/components/MemberQR';
import { Txt } from '@/components/Txt';
import { ArrowBadge, ErrorState, IconButton, Loading, Screen, SectionHeader, Touchable } from '@/components/ui';
import { challenges, gym, trailRunClub } from '@/data';
import { Image } from 'expo-image';
import { useApp, useMember } from '@/state/AppState';
import { useNotifications, useSeenNotifications } from '@/state/notifications';
import { useAsync } from '@/state/useAsync';
import { colors } from '@/theme';
import { formatDuration, formatNumber, formatTime, greeting, relativeDayLabel } from '@/utils/date';

export default function HomeScreen() {
  const member = useMember();
  const { dataVersion } = useApp();

  const home = useAsync(
    () =>
      Promise.all([
        gym.getMembership(member.id),
        gym.getTodayOverview(member.id),
        gym.getNextClass(member.id),
        gym.getCheckInStatus(member.id),
      ]),
    [member.id, dataVersion],
  );
  const [membership, overview, nextClass, checkIn] = home.data ?? [];
  const inGym = checkIn?.current;
  const notes = useNotifications();
  const seen = useSeenNotifications();
  const unread = notes.data?.filter((n) => !seen.has(n.id)).length ?? 0;

  const stats: { icon: IconName; label: string; value: string; sub: string }[] = overview
    ? [
        { icon: 'dumbbell', label: 'Workouts', value: String(overview.workoutsThisWeek), sub: 'This week' },
        { icon: 'flame', label: 'Calories', value: formatNumber(overview.caloriesToday), sub: 'kcal' },
        { icon: 'clock', label: 'Active time', value: formatDuration(overview.activeMinutesToday), sub: 'Today' },
      ]
    : [];

  return (
    <Screen>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Wordmark width={131} />
        <IconButton
          icon="bell"
          label="Notifications"
          size={17}
          badge={unread}
          onPress={() => router.push('/notifications')}
        />
      </View>

      <View style={{ marginTop: 24 }}>
        <Txt weight="semibold" size={15} color={colors.muted}>
          {greeting()}
        </Txt>
        <Txt weight="extrabold" size={31} tracking={-0.3}>
          {member.firstName} 👋
        </Txt>
        <Txt weight="medium" size={13.5} color={colors.muted} style={{ marginTop: 4 }}>
          Let&apos;s keep your momentum going.
        </Txt>
      </View>

      {home.error && (
        <View style={{ marginTop: 22 }}>
          <ErrorState error={home.error} onRetry={home.reload} />
        </View>
      )}
      {!home.data && home.loading && <Loading />}

      {membership && (
        <>
          {/* Check-in */}
          <Touchable
            onPress={() => router.push('/check-in')}
            accessibilityRole="button"
            accessibilityLabel="Check in or out"
          >
            <Glass
              elevated
              style={{
                marginTop: 22,
                padding: 20,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <View>
                <Txt weight="extrabold" size={16}>
                  Check-in
                </Txt>
                <Txt weight="medium" size={12.5} color={colors.mutedDeep} style={{ marginTop: 3 }}>
                  {inGym ? `Checked in since ${formatTime(new Date(inGym.checkedInAt))}` : 'Scan to check-in'}
                </Txt>
                <View style={{ marginTop: 16 }}>
                  <ArrowBadge size={32} />
                </View>
              </View>
              <View
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 18,
                  borderCurve: 'continuous',
                  padding: 9,
                  backgroundColor: 'rgba(255,255,255,0.85)',
                  borderWidth: 1,
                  borderColor: 'rgba(255,255,255,0.9)',
                }}
              >
                <MemberQR value={membership.checkInCode} size={76} />
              </View>
            </Glass>
          </Touchable>

          <View style={{ marginTop: 14 }}>
            <MembershipCard membership={membership} variant="home" onPress={() => router.push('/membership')} />
          </View>
        </>
      )}

      {overview && (
        <>
          <SectionHeader
            title="Today's overview"
            action="View all"
            onAction={() => router.navigate('/progress')}
            style={{ marginTop: 28 }}
          />
          <View style={{ marginTop: 12, flexDirection: 'row', gap: 10 }}>
            {stats.map((st) => (
              <Glass
                key={st.label}
                elevated="soft"
                rounded={22}
                style={{ flex: 1, paddingVertical: 16, paddingHorizontal: 14 }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 10,
                    borderCurve: 'continuous',
                    backgroundColor: colors.pinkSoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon name={st.icon} size={14} />
                </View>
                <Txt weight="bold" size={10.5} color={colors.muted} style={{ marginTop: 12 }}>
                  {st.label}
                </Txt>
                <Txt
                  weight="extrabold"
                  size={20}
                  style={{ marginTop: 3, lineHeight: 22 }}
                  numeric
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {st.value}
                </Txt>
                <Txt weight="semibold" size={10} color={colors.faint} style={{ marginTop: 2 }}>
                  {st.sub}
                </Txt>
              </Glass>
            ))}
          </View>
        </>
      )}

      {nextClass && (
        <>
          <SectionHeader
            title="Upcoming class"
            action="View all"
            onAction={() => router.navigate('/schedule')}
            style={{ marginTop: 28 }}
          />
          <PhotoCard
            photo={nextClass.photo}
            focus={{ top: '25%', left: '50%' }}
            onPress={() => router.push(`/class/${nextClass.id}`)}
            style={{ marginTop: 12 }}
            accessibilityLabel={`${nextClass.name}, ${relativeDayLabel(new Date(nextClass.startsAt))} at ${formatTime(new Date(nextClass.startsAt))}`}
          >
            <View style={{ gap: 3 }}>
              <Txt weight="extrabold" size={17} color={colors.cream}>
                {nextClass.name}
              </Txt>
              <Txt weight="medium" size={12.5} color={colors.onDarkMuted}>
                {relativeDayLabel(new Date(nextClass.startsAt))} • {formatTime(new Date(nextClass.startsAt))}
              </Txt>
              {nextClass.coach && (
                <Txt weight="medium" size={12} color={colors.onDarkFaint}>
                  with Coach {nextClass.coach.firstName}
                </Txt>
              )}
            </View>
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.pinkButton,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name="arrow" size={15} strokeWidth={2.5} />
            </View>
          </PhotoCard>
        </>
      )}

      <ChallengesSection />

      <SectionHeader
        title="Run Club"
        action="Open"
        onAction={() => router.push('/run-club')}
        style={{ marginTop: 28 }}
      />
      <Touchable
        onPress={() => router.push('/run-club')}
        accessibilityRole="button"
        accessibilityLabel={`${trailRunClub.title}. ${trailRunClub.tagline}`}
        style={{ marginTop: 12 }}
      >
        <Glass
          elevated="soft"
          rounded={24}
          style={{ padding: 12, flexDirection: 'row', gap: 14, alignItems: 'center' }}
        >
          <View style={{ flexDirection: 'row' }}>
            {trailRunClub.photos.slice(0, 3).map((photo, i) => (
              <Image
                key={i}
                source={photo}
                style={{
                  width: 54,
                  height: 72,
                  borderRadius: 12,
                  marginLeft: i === 0 ? 0 : -22,
                  borderWidth: 2,
                  borderColor: colors.cream,
                  transform: [{ rotate: `${(i - 1) * 6}deg` }],
                }}
                contentFit="cover"
              />
            ))}
          </View>
          <View style={{ flex: 1 }}>
            <Txt weight="extrabold" size={10} tracking={1.5} color={colors.label}>
              {trailRunClub.kicker}
            </Txt>
            <Txt weight="extrabold" size={15} style={{ marginTop: 2 }}>
              {trailRunClub.sessionTitle}
            </Txt>
            <Txt weight="medium" size={12} color={colors.muted} style={{ marginTop: 2, lineHeight: 17 }}>
              {trailRunClub.tagline}
            </Txt>
          </View>
          <Icon name="chevron" size={13} color={colors.chevron} strokeWidth={2.2} />
        </Glass>
      </Touchable>
    </Screen>
  );
}

/** Live challenge (prizes: memberships, deals, merch) and past ones. Content is in src/data/challenges.ts. */
function ChallengesSection() {
  const live = challenges.filter((c) => c.live);
  const past = challenges.filter((c) => !c.live);
  if (!live.length && !past.length) return null;
  return (
    <>
      <SectionHeader title="Challenges" style={{ marginTop: 28 }} />
      {live.map((c) => (
        <Touchable
          key={c.id}
          onPress={() => router.push(`/challenge/${c.id}`)}
          accessibilityRole="button"
          accessibilityLabel={`${c.name}, happening now. ${c.summary}`}
          style={{ marginTop: 12 }}
        >
          <View
            style={{
              borderRadius: 26,
              borderCurve: 'continuous',
              padding: 20,
              backgroundColor: colors.ink,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: '#E0644A' }} />
              <Txt weight="extrabold" size={10.5} tracking={1.5} color={colors.pink}>
                HAPPENING NOW
              </Txt>
            </View>
            <Txt weight="extrabold" size={21} color={colors.cream} style={{ marginTop: 8 }}>
              {c.name}
            </Txt>
            <Txt weight="medium" size={12.5} color={colors.pink} style={{ marginTop: 4, lineHeight: 18 }}>
              {c.summary}
            </Txt>
            {c.prizes.length > 0 && (
              <View style={{ marginTop: 14, flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
                {c.prizes.map((p) => (
                  <View
                    key={p}
                    style={{
                      paddingHorizontal: 11,
                      paddingVertical: 6,
                      borderRadius: 99,
                      borderWidth: 1,
                      borderColor: 'rgba(198,173,157,0.45)',
                    }}
                  >
                    <Txt weight="bold" size={11} color={colors.cream}>
                      {p}
                    </Txt>
                  </View>
                ))}
              </View>
            )}
            <View style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <Txt weight="extrabold" size={12} tracking={1.5} color={colors.cream}>
                HOW TO TAKE PART
              </Txt>
              <Icon name="arrow" size={13} color={colors.cream} strokeWidth={2.5} />
            </View>
          </View>
        </Touchable>
      ))}
      {past.length > 0 && (
        <Txt weight="semibold" size={12} color={colors.muted} style={{ marginTop: 10 }}>
          Past challenges: {past.map((c) => c.name).join(', ')}
        </Txt>
      )}
    </>
  );
}
