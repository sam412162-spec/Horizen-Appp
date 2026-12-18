import type { ReactNode } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

import { muscleLabel, type Muscle } from '@/data/exercises/muscles';
import { colors } from '@/theme';
import { Txt } from './Txt';

/**
 * A simple front and back body with the worked muscles filled in: the main
 * muscles in terracotta, the helpers in a lighter tint of it. Drawn for Horizen.
 */
export function MuscleMap({
  primary,
  secondary,
  height = 200,
}: {
  primary: Muscle[];
  secondary: Muscle[];
  height?: number;
}) {
  // Fill and opacity for a region: main muscles solid, helpers a light tint, the rest a faint outline.
  const fill = (m: Muscle) =>
    primary.includes(m)
      ? { fill: colors.rose }
      : secondary.includes(m)
        ? { fill: colors.rose, fillOpacity: 0.38 }
        : { fill: colors.hairline };

  // Shapes are drawn on the figure's left side (screen left) and mirrored for the right.
  const pair = (node: ReactNode) => (
    <>
      {node}
      <G transform="translate(100 0) scale(-1 1)">{node}</G>
    </>
  );
  const base = colors.hairline;

  const shared = (side: 'front' | 'back') => (
    <>
      <Ellipse cx={50} cy={15} rx={9} ry={11} fill={base} />
      <Rect x={45} y={26} width={10} height={7} rx={2} fill={base} />
      {pair(
        <>
          <Ellipse cx={31} cy={40} rx={7} ry={7.5} {...fill('shoulders')} />
          <Ellipse cx={27} cy={57} rx={4.6} ry={10} {...fill(side === 'front' ? 'biceps' : 'triceps')} />
          <Ellipse cx={24} cy={79} rx={4} ry={11} {...fill('forearms')} transform="rotate(8 24 79)" />
          <Circle cx={21.5} cy={95} r={3.4} fill={base} />
          <Ellipse cx={41} cy={123} rx={7.5} ry={19} {...fill(side === 'front' ? 'quads' : 'hamstrings')} />
          <Circle cx={41} cy={146} r={3.8} fill={base} />
          <Ellipse cx={40.5} cy={166} rx={5.2} ry={14} {...fill('calves')} />
          <Ellipse cx={40} cy={186} rx={5.5} ry={3} fill={base} />
        </>,
      )}
    </>
  );

  const front = (
    <>
      {shared('front')}
      {pair(
        <>
          <Path d="M49 35 L38.5 36.5 Q35 45 38.5 53 L49 54.5 Z" {...fill('chest')} />
          <Path d="M42.5 57 L38.5 58 Q37 73 40 88 L42.5 88 Z" {...fill('obliques')} />
          <Path d="M39 92 L48.5 96 L46 103 L39 98 Z" {...fill('hipFlexors')} />
          <Ellipse cx={47.6} cy={115} rx={2.3} ry={11} {...fill('adductors')} />
        </>,
      )}
      <Rect x={44} y={57} width={12} height={32} rx={3} {...fill('abs')} />
    </>
  );

  const back = (
    <>
      {shared('back')}
      {pair(
        <>
          <Path d="M50 30 L40 34.5 L38.5 40 L50 52 Z" {...fill('upperBack')} />
          <Path d="M38.5 43 L49 54.5 L49 68 L42 75 Q37 60 38.5 43 Z" {...fill('lats')} />
          <Ellipse cx={43.5} cy={100} rx={7} ry={8} {...fill('glutes')} />
        </>,
      )}
      <Path d="M44 74 L50 70 L56 74 L57 90 L43 90 Z" {...fill('lowerBack')} />
    </>
  );

  const all = [...primary, ...secondary];
  return (
    <View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 18 }}>
        {[
          { label: 'Front', body: front },
          { label: 'Back', body: back },
        ].map((s) => (
          <View key={s.label} style={{ alignItems: 'center' }}>
            <Svg width={height / 2} height={height} viewBox="0 0 100 200">
              {s.body}
            </Svg>
            <Txt weight="bold" size={11} color={colors.muted} style={{ marginTop: 4 }}>
              {s.label}
            </Txt>
          </View>
        ))}
      </View>
      <View
        style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 14, justifyContent: 'center' }}
        accessible
        accessibilityLabel={`Main muscles: ${primary.map((m) => muscleLabel[m]).join(', ')}.${
          secondary.length ? ` Also works: ${secondary.map((m) => muscleLabel[m]).join(', ')}.` : ''
        }`}
      >
        {all.map((m) => (
          <MuscleChip key={m} muscle={m} main={primary.includes(m)} />
        ))}
      </View>
    </View>
  );
}

/** One muscle as a small pill: filled for a main muscle, outlined for a helper. */
export function MuscleChip({ muscle, main }: { muscle: Muscle; main: boolean }) {
  return (
    <View
      style={{
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 100,
        backgroundColor: main ? colors.rose : 'transparent',
        borderWidth: 1,
        borderColor: main ? colors.rose : colors.pink,
      }}
    >
      <Txt weight="bold" size={11.5} color={main ? colors.cream : colors.chipText}>
        {muscleLabel[muscle]}
      </Txt>
    </View>
  );
}
