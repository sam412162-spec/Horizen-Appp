import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Field } from '@/components/Field';
import { Txt } from '@/components/Txt';
import { CtaButton, Screen, ScreenHeader } from '@/components/ui';
import type { NewMemberDetails } from '@/data';
import { useApp } from '@/state/AppState';
import { colors } from '@/theme';

/** Create an account. Choosing and paying for a membership happens in the app afterwards (Profile → Membership). */
export default function JoinScreen() {
  const { register } = useApp();
  const [form, setForm] = useState<NewMemberDetails>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const set = (k: keyof NewMemberDetails) => (v: string) => {
    setForm({ ...form, [k]: v });
    setError(null);
  };

  const submit = async () => {
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in your name, email and a password.');
      return;
    }
    setBusy(true);
    try {
      await register(form);
      // The auth guard in the root layout takes the new member into the app.
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not create your account.');
      setBusy(false);
    }
  };

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Join Horizen" />
      <Txt weight="medium" size={14} color={colors.muted} style={{ marginTop: 18, lineHeight: 21 }}>
        Create your account, then pick a membership in the app. You can also sign up at the front desk at Sea Point or
        Gardens.
      </Txt>
      <View style={{ marginTop: 20, gap: 10 }}>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <Field
              label="First name"
              value={form.firstName}
              onChangeText={set('firstName')}
              autoComplete="given-name"
            />
          </View>
          <View style={{ flex: 1 }}>
            <Field label="Last name" value={form.lastName} onChangeText={set('lastName')} autoComplete="family-name" />
          </View>
        </View>
        <Field
          label="Email"
          value={form.email}
          onChangeText={set('email')}
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <Field
          label="Mobile number"
          value={form.phone}
          onChangeText={set('phone')}
          placeholder="082 123 4567"
          keyboardType="phone-pad"
          autoComplete="tel"
        />
        <Field
          label="Password"
          value={form.password}
          onChangeText={set('password')}
          placeholder="At least 6 characters"
          secureTextEntry
          autoComplete="new-password"
          onSubmitEditing={submit}
        />
      </View>
      {error && (
        <Txt weight="bold" size={12.5} color={colors.alert} style={{ marginTop: 12 }} accessibilityLiveRegion="polite">
          {error}
        </Txt>
      )}
      <CtaButton label="CREATE ACCOUNT" variant="dark" loading={busy} onPress={submit} style={{ marginTop: 22 }} />
      <Txt
        weight="medium"
        size={11.5}
        color={colors.faint}
        style={{ marginTop: 14, textAlign: 'center', lineHeight: 17 }}
      >
        By creating an account you agree to Horizen&apos;s{' '}
        <Txt
          weight="extrabold"
          size={11.5}
          color={colors.muted}
          onPress={() => router.push('/legal/terms')}
          accessibilityRole="link"
        >
          Terms & Conditions
        </Txt>{' '}
        and{' '}
        <Txt
          weight="extrabold"
          size={11.5}
          color={colors.muted}
          onPress={() => router.push('/legal/privacy')}
          accessibilityRole="link"
        >
          Privacy Policy
        </Txt>
        .
      </Txt>
    </Screen>
  );
}
