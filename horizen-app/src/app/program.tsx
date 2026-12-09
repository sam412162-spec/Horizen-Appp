import { router } from 'expo-router';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Loading, Screen, ScreenHeader, Touchable } from '@/components/ui';
import { gym } from '@/data';
import { programDays } from '@/data/workoutContent';
import { useMember } from '@/state/AppState';
import { useAsync } from '@/state/useAsync';
import { colors, edge } from '@/theme';

export default function ProgramScreen() {
  const member = useMember();
  const program = useAsync(() => gym.getRecommendedProgram(member.id), [member.id]);

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Programme" />
      {!program.data ? (
        <Loading />
      ) : (
        <>
          <Txt weight="extrabold" size={26} tracking={-0.3} style={{ marginTop: 20 }} accessibilityRole="header">
            {program.data.title.replace('\n', ' ')}
          </Txt>
          <Txt weight="medium" size={13.5} color={colors.muted} style={{ marginTop: 6, lineHeight: 20 }}>
            {programDays.length} sessions picked for your goals. Do them in order, with a rest day whenever you need
            one.
          </Txt>
          <Glass elevated="soft" style={{ marginTop: 20, paddingHorizontal: 18, paddingVertical: 4 }}>
            {programDays.map((d, i) => (
              <Touchable
                key={d.title}
                onPress={() => router.push(`/workout/program-${i}`)}
                accessibilityRole="button"
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  paddingVertical: 15,
                  borderBottomWidth: i === programDays.length - 1 ? 0 : 1,
                  borderBottomColor: edge.divider,
                }}
              >
                <View style={{ flex: 1 }}>
                  <Txt weight="extrabold" size={14}>
                    {d.title}
                  </Txt>
                  <Txt weight="semibold" size={12} color={colors.muted} style={{ marginTop: 2 }}>
                    {d.durationMin} min • {d.focus}
                  </Txt>
                </View>
                <Icon name="chevron" size={13} color={colors.chevron} strokeWidth={2.2} />
              </Touchable>
            ))}
          </Glass>
        </>
      )}
    </Screen>
  );
}
