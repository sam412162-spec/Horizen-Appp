import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ClassRow } from '@/components/ClassRow';
import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { EmptyState, IconButton, Loading } from '@/components/ui';
import { gym } from '@/data';
import { useApp } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { brandColors, colors, radius } from '@/theme';
import { addDays, dayShort, startOfDay } from '@/utils/date';

/** A coach's profile: photo, roles, bio, highlights and their classes this week. */
export default function CoachScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const { bookmarks, toggleBookmark } = useApp();
  const coach = useAsync(() => gym.getCoach(id ?? ''), [id]);
  const classes = useAsync(async () => {
    const today = startOfDay(new Date());
    const days = await Promise.all(Array.from({ length: 8 }, (_, i) => gym.getClassesForDay(addDays(today, i))));
    const now = Date.now();
    // Eight days, so a weekly class that already happened today still shows next week's.
    return days
      .flat()
      .filter((c) => c.coach?.id === id && new Date(c.startsAt).getTime() > now)
      .filter((c) => new Date(c.startsAt).getTime() < addDays(today, 7).getTime() + 86_400_000);
  }, [id]);
  const c = coach.data;
  const photoHeight = Math.min(height * 0.5, 440);

  const goBack = () => (router.canGoBack() ? router.back() : router.replace('/classes'));

  return (
    <View style={{ flex: 1, backgroundColor: colors.bgMid }}>
      <StatusBar style="light" />
      <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 40 }} showsVerticalScrollIndicator={false}>
        <View style={{ height: photoHeight, backgroundColor: brandColors.ink }}>
          {c?.photo && (
            <Image
              source={c.photo}
              style={StyleSheet.absoluteFill}
              contentFit="cover"
              contentPosition={{ top: '25%', left: '50%' }}
              accessibilityLabel={`Photo of ${c.fullName}`}
            />
          )}
          <LinearGradient
            colors={['rgba(15,10,9,0.35)', 'rgba(15,10,9,0)', 'rgba(15,10,9,0.85)']}
            locations={[0, 0.35, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={{ position: 'absolute', top: insets.top + 12, left: 20 }}>
            <IconButton icon="back" label="Back" dark onPress={goBack} />
          </View>
          {c && (
            <View style={{ position: 'absolute', left: 22, right: 22, bottom: 22 }}>
              <Txt weight="extrabold" size={30} tracking={-0.4} color={brandColors.cream} accessibilityRole="header">
                {c.fullName}
              </Txt>
              {!!c.roles?.length && (
                <Txt
                  weight="extrabold"
                  size={10.5}
                  tracking={1.6}
                  color={brandColors.onDarkMuted}
                  style={{ marginTop: 6 }}
                >
                  {c.roles.join(' · ').toUpperCase()}
                </Txt>
              )}
              {c.club && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 10 }}>
                  <Icon name="pin" size={13} color={brandColors.cream} />
                  <Txt weight="bold" size={12.5} color={brandColors.cream}>
                    {c.club}
                  </Txt>
                </View>
              )}
            </View>
          )}
        </View>

        <View style={{ paddingHorizontal: 22 }}>
          {coach.loading && !c && <Loading />}
          {!coach.loading && !c && (
            <View style={{ marginTop: 24 }}>
              <EmptyState text="This coach could not be found." />
            </View>
          )}
          {c && (
            <>
              {c.bio ? (
                <Txt weight="medium" size={14} color={colors.mutedDeep} style={{ marginTop: 22, lineHeight: 22 }}>
                  {c.bio}
                </Txt>
              ) : (
                <Txt weight="medium" size={13.5} color={colors.muted} style={{ marginTop: 22 }}>
                  Coach at Horizen. A full profile is on its way.
                </Txt>
              )}

              {!!c.highlights?.length && (
                <Glass elevated="soft" rounded={radius.card} style={{ marginTop: 20, padding: 18, gap: 12 }}>
                  {c.highlights.map((h) => (
                    <View key={h} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                      <View style={{ marginTop: 2 }}>
                        <Icon name="check" size={14} color={colors.roseDeep} strokeWidth={2.6} />
                      </View>
                      <Txt weight="semibold" size={13.5} style={{ flex: 1, lineHeight: 19 }}>
                        {h}
                      </Txt>
                    </View>
                  ))}
                </Glass>
              )}

              <Txt weight="extrabold" size={16} style={{ marginTop: 28 }}>
                Upcoming classes with {c.firstName}
              </Txt>
              {classes.loading && !classes.data && <Loading />}
              {classes.data && classes.data.length === 0 && (
                <View style={{ marginTop: 12 }}>
                  <EmptyState text={`${c.firstName} has no classes on the timetable this week.`} />
                </View>
              )}
              <View style={{ marginTop: 12, gap: 10 }}>
                {classes.data?.map((s) => (
                  <View key={s.id}>
                    <Txt weight="extrabold" size={10.5} tracking={1.4} color={colors.muted} style={{ marginBottom: 6 }}>
                      {dayShort(new Date(s.startsAt))} {new Date(s.startsAt).getDate()}
                    </Txt>
                    <ClassRow
                      session={s}
                      bookmarked={bookmarks.has(s.id)}
                      onToggleBookmark={() => toggleBookmark(s.id)}
                      onPress={() => router.push(`/class/${s.id}`)}
                    />
                  </View>
                ))}
              </View>
            </>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
