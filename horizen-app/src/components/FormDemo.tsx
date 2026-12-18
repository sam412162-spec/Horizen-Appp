import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Line, Path, Rect } from 'react-native-svg';

import { demos, type DemoKey } from '@/data/exercises/demos';
import { LIMB, poseAt, solve, viewBox, WIDTH } from '@/data/exercises/figure';
import { colors } from '@/theme';
import { Icon } from './Icon';
import { tapFeedback, Touchable } from './ui';

/** Follows the phone's Reduce Motion setting. */
function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    let live = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((r) => live && setReduce(r))
      .catch(() => {});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduce);
    return () => {
      live = false;
      sub.remove();
    };
  }, []);
  return reduce;
}

/** Milliseconds since the demo started, counting only while it plays. */
function useClock(playing: boolean) {
  const [ms, setMs] = useState(0);
  const elapsed = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const start = Date.now() - elapsed.current;
    const tick = () => {
      elapsed.current = Date.now() - start;
      setMs(elapsed.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  return ms;
}

/**
 * A looping drawing of how to do a move. The body parts doing the work are in
 * terracotta. Tap to pause. With Reduce Motion on it starts paused.
 */
export function FormDemo({
  demo: key,
  label,
  height = 190,
  style,
}: {
  demo: DemoKey;
  /** What the demo shows, for screen readers. */
  label: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const demo = demos[key];
  const reduceMotion = useReduceMotion();
  const [paused, setPaused] = useState<boolean | null>(null);
  const playing = !(paused ?? reduceMotion);
  const ms = useClock(playing);
  const vb = useMemo(() => viewBox(demo, 4 / 3), [demo]);
  // Paused before it ever played (Reduce Motion): show the working position, not the start.
  const still = ms === 0 && !playing && demo.frames.length > 1;
  const fig = solve(demo, still ? demo.frames[1] : poseAt(demo, ms));

  const work = new Set<string>(demo.work);
  const ink = colors.ink;
  const accent = colors.rose;
  const tone = (part: string) => (work.has(part) ? accent : ink);
  const far = fig.lines.filter((l) => l.far);
  const near = fig.lines.filter((l) => !l.far);
  const behind = fig.props.filter((p) => p.kind === 'rect');
  const inFront = fig.props.filter((p) => p.kind !== 'rect');

  return (
    <Touchable
      onPress={() => {
        tapFeedback();
        setPaused(playing);
      }}
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${playing ? 'Tap to pause' : 'Tap to play'}.`}
      pressedStyle={{ opacity: 0.9 }}
      style={[{ height, alignItems: 'center', justifyContent: 'center' }, style]}
    >
      <Svg width="100%" height="100%" viewBox={`${vb.x} ${vb.y} ${vb.w} ${vb.h}`}>
        {fig.floor !== null && (
          <Line
            x1={vb.x + 4}
            x2={vb.x + vb.w - 4}
            y1={fig.floor + 1}
            y2={fig.floor + 1}
            stroke={colors.hairline}
            strokeWidth={2}
            strokeLinecap="round"
          />
        )}
        {behind.map((p, i) =>
          p.kind === 'rect' ? (
            <Rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.r} fill={colors.faint} opacity={0.55} />
          ) : null,
        )}
        {far.map((l, i) => (
          <Line
            key={`f${i}`}
            x1={l.a.x}
            y1={l.a.y}
            x2={l.b.x}
            y2={l.b.y}
            stroke={tone(l.part)}
            strokeOpacity={0.4}
            strokeWidth={l.width}
            strokeLinecap="round"
          />
        ))}
        <Path
          d={`M${fig.torso.a.x} ${fig.torso.a.y} Q${fig.torso.c.x} ${fig.torso.c.y} ${fig.torso.b.x} ${fig.torso.b.y}`}
          stroke={tone('torso')}
          strokeWidth={WIDTH.torso}
          strokeLinecap="round"
          fill="none"
        />
        <Circle cx={fig.head.x} cy={fig.head.y} r={LIMB.head} fill={ink} />
        {near.map((l, i) => (
          <Line
            key={`n${i}`}
            x1={l.a.x}
            y1={l.a.y}
            x2={l.b.x}
            y2={l.b.y}
            stroke={tone(l.part)}
            strokeWidth={l.width}
            strokeLinecap="round"
          />
        ))}
        {inFront.map((p, i) =>
          p.kind === 'plate' ? (
            <Circle key={i} cx={p.at.x} cy={p.at.y} r={p.r} fill="none" stroke={colors.faint} strokeWidth={4} />
          ) : p.kind === 'line' ? (
            <Line
              key={i}
              x1={p.a.x}
              y1={p.a.y}
              x2={p.b.x}
              y2={p.b.y}
              stroke={colors.faint}
              strokeWidth={p.width}
              strokeLinecap="round"
            />
          ) : null,
        )}
      </Svg>
      {!playing && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            right: 8,
            bottom: 8,
            width: 30,
            height: 30,
            borderRadius: 15,
            backgroundColor: colors.pinkTile,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="play" size={11} color={colors.ink} />
        </View>
      )}
    </Touchable>
  );
}
