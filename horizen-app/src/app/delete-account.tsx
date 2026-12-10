import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { CtaButton, Screen, ScreenHeader } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { colors, radius } from '@/theme';
import { Alert } from '@/utils/alert';

const points: { icon: IconName; text: string }[] = [
  { icon: 'user', text: 'Your name, email, phone number and photo are removed.' },
  { icon: 'calendar', text: 'Your class bookings and Trail Run Club RSVPs are cancelled.' },
  { icon: 'card', text: 'No further payments are taken from you.' },
  {
    icon: 'document',
    text: 'Records of payments you have already made are kept, because the law requires the gym to keep them.',
  },
];

/** Delete account (Apple requires members to be able to do this in the app). Opened from Settings. */
export default function DeleteAccountScreen() {
  const { deleteAccount } = useApp();
  const [busy, setBusy] = useState(false);

  const run = async () => {
    setBusy(true);
    try {
      // Once signed out, the auth guard in the root layout returns to the welcome screen.
      await deleteAccount();
    } catch (e) {
      setBusy(false);
      Alert.alert('Could not delete your account', e instanceof Error ? e.message : 'Please try again.');
    }
  };

  const confirm = () =>
    Alert.alert('Delete your account?', 'This can’t be undone. You’ll need to join again to use the app.', [
      { text: 'Keep my account', style: 'cancel' },
      { text: 'Delete account', style: 'destructive', onPress: () => void run() },
    ]);

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Delete account" />
      <Txt weight="medium" size={14} color={colors.muted} style={{ marginTop: 22, lineHeight: 21 }}>
        Deleting your account closes it for good. Here&apos;s what happens:
      </Txt>

      <Glass elevated rounded={radius.panel} style={{ marginTop: 18, paddingVertical: 8, paddingHorizontal: 18 }}>
        {points.map((p, i) => (
          <View
            key={p.text}
            style={{
              flexDirection: 'row',
              gap: 14,
              paddingVertical: 13,
              borderTopWidth: i === 0 ? 0 : 1,
              borderTopColor: colors.hairline,
            }}
          >
            <View
              style={{
                width: 34,
                height: 34,
                borderRadius: 11,
                borderCurve: 'continuous',
                backgroundColor: colors.pinkTile,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={p.icon} size={15} />
            </View>
            <Txt weight="semibold" size={13} style={{ flex: 1, lineHeight: 19, alignSelf: 'center' }}>
              {p.text}
            </Txt>
          </View>
        ))}
      </Glass>

      <Txt weight="medium" size={12.5} color={colors.muted} style={{ marginTop: 16, lineHeight: 19 }}>
        Only want a break? You can freeze your membership instead. Ask at the front desk or send us a message from Help
        &amp; support.
      </Txt>

      <CtaButton
        label={busy ? 'DELETING…' : 'DELETE MY ACCOUNT'}
        variant="dark"
        loading={busy}
        onPress={confirm}
        style={{ marginTop: 26 }}
      />
      <CtaButton label="KEEP MY ACCOUNT" onPress={() => router.back()} style={{ marginTop: 12 }} />
    </Screen>
  );
}
