import { router, useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { CtaButton, Screen, ScreenHeader } from '@/components/ui';
import { challenges } from '@/data';
import { colors, radius } from '@/theme';

/** One challenge: what it is, the prizes and how to take part. Content is in src/data/challenges.ts. */
export default function ChallengeScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const c = challenges.find((x) => x.id === id);

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Challenge" />
      {!c ? (
        <Txt weight="bold" size={14} color={colors.muted} style={{ marginTop: 24 }}>
          This challenge could not be found.
        </Txt>
      ) : (
        <>
          <Txt weight="extrabold" size={11} tracking={1.5} color={colors.label} style={{ marginTop: 22 }}>
            {c.live ? 'HAPPENING NOW' : 'FINISHED'}
          </Txt>
          <Txt weight="extrabold" size={28} tracking={-0.3} style={{ marginTop: 4 }} accessibilityRole="header">
            {c.name}
          </Txt>
          <Txt weight="medium" size={14} color={colors.muted} style={{ marginTop: 6, lineHeight: 21 }}>
            {c.about ?? c.summary}
          </Txt>

          {c.prizes.length > 0 && (
            <Glass elevated rounded={radius.panel} style={{ marginTop: 20, padding: 18, gap: 12 }}>
              <Txt weight="extrabold" size={12} tracking={1.5} color={colors.label}>
                WHAT YOU CAN WIN
              </Txt>
              {c.prizes.map((p) => (
                <View key={p} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <Icon name="gift" size={16} />
                  <Txt weight="bold" size={14}>
                    {p}
                  </Txt>
                </View>
              ))}
            </Glass>
          )}

          {c.live && (
            <>
              <Glass elevated="soft" rounded={radius.panel} style={{ marginTop: 14, padding: 18, gap: 8 }}>
                <Txt weight="extrabold" size={12} tracking={1.5} color={colors.label}>
                  HOW TO TAKE PART
                </Txt>
                <Txt weight="medium" size={13.5} style={{ lineHeight: 20 }}>
                  {c.howToJoin ?? 'Ask a coach or the front desk at either club and they’ll get you started.'}
                </Txt>
                {c.openTo && (
                  <Txt weight="semibold" size={12.5} color={colors.muted}>
                    Open to: {c.openTo}
                  </Txt>
                )}
              </Glass>
              <CtaButton
                label="ASK US ABOUT IT"
                variant="dark"
                onPress={() => router.push('/help')}
                style={{ marginTop: 22 }}
              />
            </>
          )}
        </>
      )}
    </Screen>
  );
}
