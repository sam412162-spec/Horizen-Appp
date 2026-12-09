import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Field } from '@/components/Field';
import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { CtaButton, Screen, ScreenHeader } from '@/components/ui';
import { gym } from '@/data';
import { colors, radius } from '@/theme';

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const send = async () => {
    setBusy(true);
    setError(null);
    try {
      await gym.requestPasswordReset(email);
      setSentTo(email.trim());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Reset password" />
      {sentTo ? (
        <Glass elevated rounded={radius.panel} style={{ marginTop: 28, padding: 24, alignItems: 'center', gap: 12 }}>
          <View
            style={{
              width: 54,
              height: 54,
              borderRadius: 27,
              backgroundColor: colors.pinkTile,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Icon name="mail" size={22} />
          </View>
          <Txt weight="extrabold" size={18} accessibilityRole="header">
            Check your email
          </Txt>
          <Txt weight="medium" size={13.5} color={colors.muted} style={{ textAlign: 'center', lineHeight: 20 }}>
            If {sentTo} has a Horizen account, we&apos;ve sent it a link to set a new password. It can take a few
            minutes, so check your spam folder too.
          </Txt>
          <CtaButton
            label="BACK TO SIGN IN"
            variant="dark"
            onPress={() => router.back()}
            style={{ marginTop: 8, alignSelf: 'stretch' }}
          />
        </Glass>
      ) : (
        <>
          <Txt weight="medium" size={14} color={colors.muted} style={{ marginTop: 22, lineHeight: 21 }}>
            Enter the email you signed up with and we&apos;ll send you a link to set a new password.
          </Txt>
          <View style={{ marginTop: 20 }}>
            <Field
              label="Email"
              value={email}
              onChangeText={(t) => {
                setEmail(t);
                setError(null);
              }}
              placeholder="you@example.com"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
              returnKeyType="send"
              onSubmitEditing={send}
              invalid={!!error}
            />
          </View>
          {error && (
            <Txt
              weight="bold"
              size={12.5}
              color={colors.alert}
              style={{ marginTop: 12 }}
              accessibilityLiveRegion="polite"
            >
              {error}
            </Txt>
          )}
          <CtaButton label="SEND RESET LINK" variant="dark" loading={busy} onPress={send} style={{ marginTop: 22 }} />
        </>
      )}
    </Screen>
  );
}
