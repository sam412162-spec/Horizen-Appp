import { useState } from 'react';
import { Alert, Linking, View, type StyleProp, type ViewStyle } from 'react-native';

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
    if (process.env.EXPO_OS === 'web') return setGoing(false);
    Alert.alert('Cancel your RSVP?', `${trailRunClub.title} • ${dayLabel.toLowerCase()}`, [
      { text: 'Keep', style: 'cancel' },
      { text: 'Cancel RSVP', style: 'destructive', onPress: () => setGoing(false) },
    ]);
  };

  const whatsappUrl = trailRunClub.whatsappUrl;

  return (
    <Glass elevated style={[{ padding: 20 }, style]}>
      <Txt weight="extrabold" size={17} accessibilityRole="header">
        {trailRunClub.title}
      </Txt>
      <Txt weight="medium" size={12.5} color={colors.muted} style={{ marginTop: 3 }}>
        {trailRunClub.tagline}
      </Txt>

      <Txt weight="bold" size={10.5} tracking={1} color={colors.label} style={{ marginTop: 18 }}>
        CHOOSE YOUR ADVENTURE
      </Txt>
      <View style={{ marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {trailRunClub.adventures.map((a) => (
          <View
            key={a}
            style={{
              borderRadius: radius.pill,
              borderWidth: 1,
              borderColor: colors.glassBorderStrong,
              backgroundColor: 'rgba(255,255,255,0.5)',
              paddingHorizontal: 13,
              paddingVertical: 7,
            }}
          >
            <Txt weight="extrabold" size={11.5} color={colors.chipText}>
              {a}
            </Txt>
          </View>
        ))}
      </View>

      <Txt weight="semibold" size={13} color={colors.mutedDeep} style={{ marginTop: 18, lineHeight: 20 }}>
        {trailRunClub.welcome}
      </Txt>
      <Txt weight="medium" size={12.5} color={colors.muted} style={{ marginTop: 8, lineHeight: 19 }}>
        {trailRunClub.details}
      </Txt>

      {going ? (
        <Touchable
          onPress={() => {
            tapFeedback();
            onCancel();
          }}
          disabled={busy}
          accessibilityRole="button"
          accessibilityLabel={`You're going ${dayLabel}. Tap to cancel your RSVP.`}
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
            YOU&apos;RE GOING — {dayLabel.toUpperCase()}
          </Txt>
        </Touchable>
      ) : (
        <CtaButton
          label="RSVP"
          compact
          loading={busy || (rsvp.loading && rsvp.data === undefined)}
          onPress={() => setGoing(true)}
          style={{ marginTop: 20 }}
        />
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
          Link coming soon
        </Txt>
      )}

      <View style={{ marginTop: 18, height: 1, backgroundColor: colors.hairline }} />
      <Txt weight="bold" size={12} color={colors.roseDeep} style={{ marginTop: 14, textAlign: 'center' }}>
        {trailRunClub.footer}
      </Txt>
    </Glass>
  );
}
