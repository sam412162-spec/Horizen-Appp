import { Image } from 'expo-image';
import { useState } from 'react';
import { Linking, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';

import { Alert } from '@/utils/alert';

import { gym, trailRunClub } from '@/data';
import { useMember } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { colors, radius } from '@/theme';
import { relativeDayLabel, toDateKey } from '@/utils/date';
import { Glass } from './Glass';
import { Icon } from './Icon';
import { Txt } from './Txt';
import { CtaButton, tapFeedback, Touchable } from './ui';

/**
 * The Saturday Trail Run Club: a free community run, kept separate from the gym
 * classes. `date` is the Saturday being shown; RSVPs are per Saturday.
 */
export function TrailRunClubCard({ date, style }: { date: Date; style?: StyleProp<ViewStyle> }) {
  const member = useMember();
  const dateKey = toDateKey(date);
  const rsvp = useAsync(() => gym.getTrailRunRsvp(member.id, dateKey), [member.id, dateKey]);
  const [busy, setBusy] = useState(false);
  const going = rsvp.data === true;
  const dayLabel = relativeDayLabel(date);

  const setGoing = async (next: boolean) => {
    setBusy(true);
    try {
      await gym.setTrailRunRsvp(member.id, dateKey, next);
      rsvp.reload();
    } catch (e) {
      Alert.alert('RSVP failed', e instanceof Error ? e.message : 'Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const onCancel = () => {
    Alert.alert('Not coming after all?', `${trailRunClub.title} • ${dayLabel.toLowerCase()}`, [
      { text: 'Keep', style: 'cancel' },
      { text: 'Not coming', style: 'destructive', onPress: () => setGoing(false) },
    ]);
  };

  const whatsappUrl = trailRunClub.whatsappUrl;

  return (
    <Glass elevated style={[{ padding: 20 }, style]}>
      <Txt weight="extrabold" size={10.5} tracking={2} color={colors.label}>
        {trailRunClub.kicker}
      </Txt>
      <Txt weight="extrabold" size={19} style={{ marginTop: 4 }} accessibilityRole="header">
        {trailRunClub.title}
      </Txt>
      <Txt weight="semibold" size={13} color={colors.mutedDeep} style={{ marginTop: 4, lineHeight: 19 }}>
        {trailRunClub.tagline}
      </Txt>

      <RunPhotos style={{ marginTop: 16 }} />

      <View
        style={{
          marginTop: 16,
          flexDirection: 'row',
          alignItems: 'center',
          gap: 12,
          padding: 14,
          borderRadius: radius.md,
          borderCurve: 'continuous',
          backgroundColor: colors.pinkTile,
        }}
      >
        <Icon name="calendar" size={16} />
        <View style={{ flex: 1 }}>
          <Txt weight="extrabold" size={13.5}>
            {trailRunClub.sessionTitle}
          </Txt>
          <Txt weight="medium" size={12} color={colors.muted} style={{ marginTop: 2, lineHeight: 17 }}>
            {trailRunClub.sessionText}
          </Txt>
        </View>
      </View>

      {going ? (
        <Touchable
          onPress={() => {
            tapFeedback();
            onCancel();
          }}
          disabled={busy}
          accessibilityRole="button"
          accessibilityLabel={`You're coming ${dayLabel}. Tap to change.`}
          style={{
            marginTop: 20,
            paddingVertical: 15,
            borderRadius: radius.lg,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: 'rgba(126,74,51,0.35)',
            backgroundColor: colors.pinkTile,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <Icon name="check" size={15} color={colors.roseDeep} strokeWidth={2.5} />
          <Txt weight="extrabold" size={12.5} tracking={2.5} color={colors.roseDeep}>
            YOU&apos;RE COMING — {dayLabel.toUpperCase()}
          </Txt>
        </Touchable>
      ) : (
        <CtaButton
          label="I'M COMING"
          compact
          loading={busy || (rsvp.loading && rsvp.data === undefined)}
          onPress={() => setGoing(true)}
          style={{ marginTop: 20 }}
        />
      )}

      {!going && (
        <Txt weight="semibold" size={11} color={colors.faint} style={{ marginTop: 6, textAlign: 'center' }}>
          Optional. It just lets the coaches know who to look out for.
        </Txt>
      )}

      <CtaButton
        label="JOIN THE WHATSAPP GROUP"
        variant="dark"
        compact
        disabled={!whatsappUrl}
        onPress={() => {
          if (whatsappUrl) Linking.openURL(whatsappUrl).catch(() => {});
        }}
        style={{ marginTop: 10 }}
      />
      {!whatsappUrl && (
        <Txt weight="semibold" size={11} color={colors.faint} style={{ marginTop: 8, textAlign: 'center' }}>
          The group link is on its way. Ask at the front desk to be added.
        </Txt>
      )}

      <View style={{ marginTop: 18, height: 1, backgroundColor: colors.hairline }} />
      <Txt weight="bold" size={12} color={colors.roseDeep} style={{ marginTop: 14, textAlign: 'center' }}>
        {trailRunClub.rhythm}
      </Txt>
    </Glass>
  );
}

/** Swipeable strip of photos from past runs. */
export function RunPhotos({ style, height = 170 }: { style?: StyleProp<ViewStyle>; height?: number }) {
  return (
    <View style={style}>
      <Txt weight="extrabold" size={13}>
        {trailRunClub.galleryTitle}
      </Txt>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginTop: 10, marginHorizontal: -20 }}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }}
      >
        {trailRunClub.photos.map((photo, i) => (
          <Image
            key={i}
            source={photo}
            style={{ width: height * 0.75, height, borderRadius: 16 }}
            contentFit="cover"
            accessibilityLabel={`Run Club photo ${i + 1} of ${trailRunClub.photos.length}`}
          />
        ))}
      </ScrollView>
    </View>
  );
}
