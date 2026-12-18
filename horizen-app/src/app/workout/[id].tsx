import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { FormDemo } from '@/components/FormDemo';
import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { CtaButton, EmptyState, Loading, Screen, ScreenHeader, tapFeedback, Touchable } from '@/components/ui';
import { gym } from '@/data';
import { getExercise } from '@/data/exercises/library';
import { muscleLabel } from '@/data/exercises/muscles';
import { programDays, workoutPlan, type Exercise, type WorkoutPlan } from '@/data/workoutContent';
import { useAsync } from '@/state/useAsync';
import { colors, edge, radius } from '@/theme';

/** A workout's exercises, then a guided step-by-step player with timers. */
export default function WorkoutScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const programIndex = id?.startsWith('program-') ? Number(id.slice(8)) : -1;
  const workouts = useAsync(() => gym.getWorkouts(), []);
  const program = useAsync(() => gym.getRecommendedProgram('me'), []);
  const [step, setStep] = useState<number | null>(null);

  let title: string | undefined;
  let meta: string | undefined;
  let plan: WorkoutPlan | undefined;
  let photo: unknown;
  if (programIndex >= 0 && programDays[programIndex]) {
    const day = programDays[programIndex];
    title = day.title;
    meta = `${day.durationMin} min • ${day.focus}`;
    plan = day.plan;
    photo = program.data?.photo;
  } else {
    const w = workouts.data?.find((x) => x.id === id);
    if (w) {
      title = w.name;
      meta = `${w.durationMin} min • ${w.intensityLabel ?? w.category}`;
      plan = workoutPlan(w);
      photo = w.photo;
    }
  }

  if (!plan || !title) {
    return (
      <Screen withTabBar={false}>
        <ScreenHeader title="Workout" />
        {workouts.loading ? <Loading /> : <EmptyState text="This workout could not be found." />}
      </Screen>
    );
  }

  if (step !== null) {
    return (
      <Player
        key={step}
        title={title}
        exercises={plan.exercises}
        step={step}
        setStep={setStep}
        onExit={() => setStep(null)}
      />
    );
  }

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Workout" />
      {!!photo && (
        <Image
          source={photo as never}
          style={{ marginTop: 18, height: 160, borderRadius: radius.card, backgroundColor: colors.pinkTile }}
          contentFit="cover"
        />
      )}
      <Txt weight="extrabold" size={24} tracking={-0.3} style={{ marginTop: 18 }} accessibilityRole="header">
        {title}
      </Txt>
      <Txt weight="bold" size={12.5} color={colors.muted} style={{ marginTop: 4 }}>
        {meta} • {plan.exercises.length} exercises
      </Txt>
      <Txt weight="medium" size={13.5} color={colors.mutedDeep} style={{ marginTop: 12, lineHeight: 21 }}>
        {plan.summary}
      </Txt>
      <Txt weight="bold" size={12} color={colors.muted} style={{ marginTop: 10 }}>
        You&apos;ll need: {plan.equipment.join(', ')}
      </Txt>

      <CtaButton label="START WORKOUT" variant="dark" onPress={() => setStep(0)} style={{ marginTop: 20 }} />
      <Txt weight="semibold" size={12} color={colors.faint} style={{ marginTop: 14 }}>
        Tap an exercise to see how to do it and the muscles it works.
      </Txt>

      <Glass elevated="soft" style={{ marginTop: 18, paddingHorizontal: 18, paddingVertical: 4 }}>
        {plan.exercises.map((e, i) => {
          const info = getExercise(e.move);
          const last = i === plan.exercises.length - 1;
          return (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 10,
                borderBottomWidth: last ? 0 : 1,
                borderBottomColor: edge.divider,
              }}
            >
              <Touchable
                onPress={() => (info ? router.push(`/exercise/${info.id}`) : setStep(i))}
                accessibilityRole="button"
                accessibilityLabel={info ? `${e.name}: muscles and form` : `Start from ${e.name}`}
                style={{ flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14 }}
              >
                <View
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    backgroundColor: colors.pinkTile,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Txt weight="extrabold" size={12}>
                    {i + 1}
                  </Txt>
                </View>
                <View style={{ flex: 1 }}>
                  <Txt weight="extrabold" size={14}>
                    {e.name}
                  </Txt>
                  <Txt weight="semibold" size={12} color={colors.muted} style={{ marginTop: 2 }}>
                    {e.prescription}
                  </Txt>
                  {info && (
                    <Txt weight="bold" size={11.5} color={colors.rose} style={{ marginTop: 3 }} numberOfLines={1}>
                      {info.primary.map((m) => muscleLabel[m]).join(' · ')}
                    </Txt>
                  )}
                </View>
              </Touchable>
              <Touchable
                onPress={() => setStep(i)}
                accessibilityRole="button"
                accessibilityLabel={`Start from ${e.name}`}
                hitSlop={8}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  backgroundColor: edge.soft,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="play" size={11} color={colors.muted} />
              </Touchable>
            </View>
          );
        })}
      </Glass>
    </Screen>
  );
}

function Player({
  title,
  exercises,
  step,
  setStep,
  onExit,
}: {
  title: string;
  exercises: Exercise[];
  step: number;
  setStep: (n: number) => void;
  onExit: () => void;
}) {
  const done = step >= exercises.length;
  const ex = exercises[step];
  const info = getExercise(ex?.move);
  const [left, setLeft] = useState(ex?.seconds ?? 0);
  const [running, setRunning] = useState(!!ex?.seconds);

  // Player is keyed by step, so each exercise starts with a fresh timer.
  const ticking = running && left > 0;
  useEffect(() => {
    if (!ticking) return;
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [ticking]);

  if (done) {
    return (
      <Screen withTabBar={false}>
        <ScreenHeader title={title} onBack={onExit} />
        <Glass elevated style={{ marginTop: 40, padding: 28, alignItems: 'center', gap: 12 }}>
          <Txt size={44}>🎉</Txt>
          <Txt weight="extrabold" size={22} accessibilityRole="header">
            Workout complete
          </Txt>
          <Txt weight="medium" size={13.5} color={colors.muted} style={{ textAlign: 'center' }}>
            Nice work. You finished all {exercises.length} exercises of {title}.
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

  const mm = Math.floor(left / 60);
  const ss = String(left % 60).padStart(2, '0');

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title={title} onBack={onExit} />
      <Txt weight="extrabold" size={11} tracking={2} color={colors.muted} style={{ marginTop: 22 }}>
        EXERCISE {step + 1} OF {exercises.length}
      </Txt>
      <View style={{ flexDirection: 'row', gap: 4, marginTop: 10 }}>
        {exercises.map((_, i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 2,
              backgroundColor: i <= step ? colors.inkSoft : colors.hairline,
            }}
          />
        ))}
      </View>

      <Glass elevated style={{ marginTop: 22, padding: 26, alignItems: 'center' }}>
        {info && (
          <FormDemo
            demo={info.parts[0].demo}
            label={`How to do ${ex.name}`}
            height={150}
            style={{ alignSelf: 'stretch', marginBottom: 14 }}
          />
        )}
        <Txt weight="extrabold" size={24} tracking={-0.3} style={{ textAlign: 'center' }} accessibilityRole="header">
          {ex.name}
        </Txt>
        <Txt weight="bold" size={14} color={colors.muted} style={{ marginTop: 8 }}>
          {ex.prescription}
        </Txt>
        {info && (
          <Txt weight="bold" size={12.5} color={colors.rose} style={{ marginTop: 6, textAlign: 'center' }}>
            Works: {info.primary.map((m) => muscleLabel[m]).join(', ')}
          </Txt>
        )}
        {ex.seconds ? (
          <>
            <Txt
              weight="extrabold"
              size={64}
              tracking={-1}
              numeric
              style={{ marginTop: 18 }}
              accessibilityLiveRegion="polite"
            >
              {mm}:{ss}
            </Txt>
            <Touchable
              onPress={() => {
                tapFeedback();
                if (left === 0) {
                  setLeft(ex.seconds ?? 0);
                  setRunning(true);
                } else setRunning(!ticking);
              }}
              accessibilityRole="button"
              accessibilityLabel={ticking ? 'Pause timer' : left === 0 ? 'Restart timer' : 'Start timer'}
              style={{
                marginTop: 8,
                width: 58,
                height: 58,
                borderRadius: 29,
                backgroundColor: colors.inkSoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={ticking ? 'pause' : 'play'} size={20} color={colors.pink} />
            </Touchable>
          </>
        ) : (
          <Txt weight="semibold" size={13} color={colors.faint} style={{ marginTop: 18, textAlign: 'center' }}>
            Do your sets at your own pace, then tap Next.
          </Txt>
        )}
        {ex.cue && (
          <Txt weight="medium" size={13} color={colors.mutedDeep} style={{ marginTop: 18, textAlign: 'center' }}>
            Tip: {ex.cue}
          </Txt>
        )}
        {info && (
          <Touchable
            onPress={() => router.push(`/exercise/${info.id}`)}
            accessibilityRole="link"
            hitSlop={8}
            style={{ marginTop: 16, flexDirection: 'row', alignItems: 'center', gap: 6 }}
          >
            <Txt weight="extrabold" size={12.5}>
              How to do it
            </Txt>
            <Icon name="chevron" size={11} />
          </Touchable>
        )}
      </Glass>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 20 }}>
        <View style={{ flex: 1 }}>
          <CtaButton label="BACK" compact disabled={step === 0} onPress={() => setStep(step - 1)} />
        </View>
        <View style={{ flex: 1 }}>
          <CtaButton
            label={step === exercises.length - 1 ? 'FINISH' : 'NEXT'}
            variant="dark"
            compact
            onPress={() => setStep(step + 1)}
          />
        </View>
      </View>
    </Screen>
  );
}
