import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { FormDemo } from '@/components/FormDemo';
import { Glass } from '@/components/Glass';
import { MuscleMap } from '@/components/MuscleMap';
import { Txt } from '@/components/Txt';
import { EmptyState, Screen, ScreenHeader } from '@/components/ui';
import { getExercise } from '@/data/exercises/library';
import { colors } from '@/theme';

/** One exercise: a form demo, the muscles it works and how to do it. */
export default function ExerciseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const ex = getExercise(id);

  if (!ex) {
    return (
      <Screen withTabBar={false}>
        <ScreenHeader title="Exercise" />
        <EmptyState text="This exercise could not be found." />
      </Screen>
    );
  }

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Exercise" />
      <Txt weight="extrabold" size={24} tracking={-0.3} style={{ marginTop: 18 }} accessibilityRole="header">
        {ex.name}
      </Txt>

      {ex.parts.map((part, i) => (
        <Glass key={i} elevated="soft" style={{ marginTop: 16, padding: 16 }}>
          {part.title && (
            <Txt weight="extrabold" size={11} tracking={2} color={colors.muted}>
              {part.title.toUpperCase()}
            </Txt>
          )}
          <FormDemo demo={part.demo} label={`How to do ${part.title ?? ex.name}`} style={{ marginTop: 6 }} />
        </Glass>
      ))}
      <Txt weight="semibold" size={11.5} color={colors.faint} style={{ marginTop: 8, textAlign: 'center' }}>
        Terracotta shows the parts doing the work. Tap the drawing to pause.
      </Txt>

      <Txt weight="extrabold" size={16} style={{ marginTop: 24 }} accessibilityRole="header">
        Muscles worked
      </Txt>
      <Glass elevated="soft" style={{ marginTop: 12, padding: 18 }}>
        <MuscleMap primary={ex.primary} secondary={ex.secondary} />
      </Glass>

      <Txt weight="extrabold" size={16} style={{ marginTop: 24 }} accessibilityRole="header">
        How to do it
      </Txt>
      {ex.parts.map((part, i) => (
        <Glass key={i} elevated="soft" style={{ marginTop: 12, paddingHorizontal: 18, paddingVertical: 8 }}>
          {part.title && (
            <Txt weight="extrabold" size={13.5} style={{ marginTop: 8 }}>
              {part.title}
            </Txt>
          )}
          {part.steps.map((step, n) => (
            <View key={n} style={{ flexDirection: 'row', gap: 12, paddingVertical: 8 }}>
              <View
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 11,
                  backgroundColor: colors.pinkTile,
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginTop: 1,
                }}
              >
                <Txt weight="extrabold" size={11}>
                  {n + 1}
                </Txt>
              </View>
              <Txt weight="medium" size={13.5} color={colors.mutedDeep} style={{ flex: 1, lineHeight: 20 }}>
                {step}
              </Txt>
            </View>
          ))}
        </Glass>
      ))}

      {ex.dataset && (
        <Txt weight="medium" size={11} color={colors.faint} style={{ marginTop: 16, lineHeight: 16 }}>
          Steps and muscles adapted from the open Exercises Dataset by Hasan Emir Yıldırım (MIT licence). Drawings by
          Horizen.
        </Txt>
      )}
    </Screen>
  );
}
