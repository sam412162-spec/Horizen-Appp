import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Field } from '@/components/Field';
import { Glass } from '@/components/Glass';
import { Txt } from '@/components/Txt';
import { CtaButton, PillToggle, Screen, ScreenHeader, Touchable } from '@/components/ui';
import { gym, type FeedbackTopic } from '@/data';
import { useMember } from '@/state/AppState';
import { colors } from '@/theme';

const TOPICS: { value: FeedbackTopic; label: string }[] = [
  { value: 'bug', label: 'Something’s broken' },
  { value: 'idea', label: 'An idea' },
  { value: 'class', label: 'A class or coach' },
  { value: 'other', label: 'Something else' },
];

export default function FeedbackScreen() {
  const member = useMember();
  const params = useLocalSearchParams<{ topic?: FeedbackTopic; prefill?: string }>();
  const [topic, setTopic] = useState<FeedbackTopic>(params.topic ?? 'idea');
  const [message, setMessage] = useState(params.prefill ?? '');
  const [contactOk, setContactOk] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const send = async () => {
    setBusy(true);
    setError(null);
    try {
      await gym.sendFeedback(member.id, { topic, message: message.trim(), contactOk });
      setSent(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not send. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <Screen withTabBar={false}>
        <ScreenHeader title="Send us a message" />
        <Glass elevated style={{ marginTop: 32, padding: 26, alignItems: 'center', gap: 10 }}>
          <Txt size={40}>💌</Txt>
          <Txt weight="extrabold" size={20} accessibilityRole="header">
            Thanks, {member.firstName}!
          </Txt>
          <Txt weight="medium" size={13.5} color={colors.muted} style={{ textAlign: 'center', lineHeight: 20 }}>
            Your message is with the Horizen team.{contactOk ? ` We'll reply to ${member.email}.` : ''}
          </Txt>
          <CtaButton
            label="DONE"
            variant="dark"
            onPress={() => router.back()}
            style={{ alignSelf: 'stretch', marginTop: 8 }}
          />
        </Glass>
      </Screen>
    );
  }

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Send us a message" />
      <Txt weight="medium" size={13.5} color={colors.muted} style={{ marginTop: 18, lineHeight: 20 }}>
        Tell us what&apos;s working, what isn&apos;t, or what you&apos;d love to see. Every message is read by the team.
      </Txt>
      <Txt weight="extrabold" size={10.5} tracking={2} color={colors.muted} style={{ marginTop: 20 }}>
        WHAT&apos;S IT ABOUT?
      </Txt>
      <View style={{ marginTop: 10, flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
        {TOPICS.map((t) => (
          <PillToggle key={t.value} label={t.label} active={topic === t.value} onPress={() => setTopic(t.value)} />
        ))}
      </View>
      <View style={{ marginTop: 18 }}>
        <Field
          label="Your message"
          value={message}
          onChangeText={(t) => {
            setMessage(t);
            setError(null);
          }}
          placeholder="Type here…"
          multiline
          invalid={!!error}
        />
      </View>
      <Touchable
        onPress={() => setContactOk(!contactOk)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: contactOk }}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 14, paddingVertical: 4 }}
      >
        <View
          style={{
            width: 22,
            height: 22,
            borderRadius: 7,
            borderWidth: 1.5,
            borderColor: colors.inkSoft,
            backgroundColor: contactOk ? colors.inkSoft : 'transparent',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {contactOk && (
            <Txt weight="extrabold" size={12} color={colors.cream}>
              ✓
            </Txt>
          )}
        </View>
        <Txt weight="semibold" size={13}>
          You can contact me about this
        </Txt>
      </Touchable>
      {error && (
        <Txt weight="bold" size={12.5} color={colors.alert} style={{ marginTop: 12 }} accessibilityLiveRegion="polite">
          {error}
        </Txt>
      )}
      <CtaButton label="SEND" variant="dark" loading={busy} onPress={send} style={{ marginTop: 20 }} />
    </Screen>
  );
}
