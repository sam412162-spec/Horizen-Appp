import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useEffect, useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { resetTabBarScroll, setTabBarCollapsed, useTabBarCollapsed } from '@/state/tabBar';
import { colors, edge, isDark, shadow } from '@/theme';
import { Glass } from './Glass';
import { Icon, type IconName } from './Icon';
import { Txt } from './Txt';
import { tapFeedback } from './ui';

const TABS: { name: string; label: string; icon: IconName }[] = [
  { name: 'home', label: 'Home', icon: 'home' },
  { name: 'classes', label: 'Classes', icon: 'calendar' },
  { name: 'workouts', label: 'Workouts', icon: 'dumbbell' },
  { name: 'progress', label: 'Progress', icon: 'chart' },
  { name: 'profile', label: 'Profile', icon: 'user' },
];

const BAR_HEIGHT = 64;
const PAD = 5;

/**
 * Floating glass capsule, in the style of Apple Music: the current tab sits in
 * its own lighter capsule that slides between tabs, and scrolling down a page
 * shrinks the bar to a small round button showing the current tab. Scrolling
 * up, or tapping that button, opens it again.
 */
export function TabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const collapsed = useTabBarCollapsed();
  const [fullWidth, setFullWidth] = useState(0);

  const visibleRoutes = TABS.filter((t) => state.routes.some((r) => r.name === t.name));
  const activeName = state.routes[state.index]?.name;
  const activeIndex = Math.max(
    0,
    visibleRoutes.findIndex((t) => t.name === activeName),
  );
  const active = visibleRoutes[activeIndex] ?? TABS[0];

  // 0 = open, 1 = shrunk.
  const [shrink] = useState(() => new Animated.Value(0));
  const [slot] = useState(() => new Animated.Value(activeIndex));

  useEffect(() => {
    Animated.spring(shrink, {
      toValue: collapsed ? 1 : 0,
      useNativeDriver: false,
      damping: 20,
      stiffness: 220,
      mass: 0.9,
    }).start();
  }, [collapsed, shrink]);

  useEffect(() => {
    Animated.spring(slot, { toValue: activeIndex, useNativeDriver: false, damping: 18, stiffness: 240 }).start();
  }, [activeIndex, slot]);

  // A new tab starts with the bar open.
  useEffect(() => {
    resetTabBarScroll();
  }, [activeName]);

  const innerWidth = Math.max(fullWidth - PAD * 2, 0);
  const tabWidth = visibleRoutes.length ? innerWidth / visibleRoutes.length : 0;

  const width = fullWidth
    ? shrink.interpolate({ inputRange: [0, 1], outputRange: [fullWidth, BAR_HEIGHT] })
    : ('100%' as const);
  const rowOpacity = shrink.interpolate({ inputRange: [0, 0.45], outputRange: [1, 0], extrapolate: 'clamp' });
  const rowScale = shrink.interpolate({ inputRange: [0, 1], outputRange: [1, 0.92] });
  const iconOpacity = shrink.interpolate({ inputRange: [0.55, 1], outputRange: [0, 1], extrapolate: 'clamp' });

  const activeColor = colors.ink;
  const capsuleFill = isDark() ? 'rgba(255,240,230,0.13)' : 'rgba(255,255,255,0.78)';

  const press = (name: string) => {
    tapFeedback();
    const route = state.routes.find((r) => r.name === name);
    if (!route) return;
    const focused = name === activeName;
    const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
    if (!focused && !event.defaultPrevented) navigateToTab(route.key);
  };

  return (
    <View
      pointerEvents="box-none"
      onLayout={(e) => setFullWidth(e.nativeEvent.layout.width)}
      style={{
        position: 'absolute',
        left: 16,
        right: 16,
        bottom: insets.bottom > 0 ? Math.max(insets.bottom - 8, 12) : 18,
        height: BAR_HEIGHT,
      }}
    >
      <Animated.View style={[{ width, height: BAR_HEIGHT, borderRadius: BAR_HEIGHT / 2 }, shadow.tabBar]}>
        <Glass
          blur={70}
          fill={colors.glassStrong}
          borderColor={edge.highlight}
          rounded={BAR_HEIGHT / 2}
          style={{ flex: 1, overflow: 'hidden' }}
        >
          {/* Open: every tab, the current one in its own capsule. */}
          <Animated.View
            pointerEvents={collapsed ? 'none' : 'box-none'}
            style={[
              StyleSheet.absoluteFill,
              { width: fullWidth || '100%', opacity: rowOpacity, transform: [{ scale: rowScale }] },
            ]}
          >
            {tabWidth > 0 && (
              <Animated.View
                pointerEvents="none"
                style={{
                  position: 'absolute',
                  top: PAD,
                  bottom: PAD,
                  left: PAD,
                  width: tabWidth,
                  borderRadius: (BAR_HEIGHT - PAD * 2) / 2,
                  backgroundColor: capsuleFill,
                  transform: [{ translateX: Animated.multiply(slot, tabWidth) }],
                }}
              />
            )}
            <View style={{ flex: 1, flexDirection: 'row', paddingHorizontal: PAD }}>
              {visibleRoutes.map((tab) => {
                const focused = tab.name === activeName;
                const color = focused ? activeColor : colors.inactive;
                return (
                  <Pressable
                    key={tab.name}
                    accessibilityRole="tab"
                    accessibilityLabel={tab.label}
                    accessibilityState={{ selected: focused }}
                    onPress={() => press(tab.name)}
                    style={({ pressed }) => ({
                      flex: 1,
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 3,
                      opacity: pressed ? 0.55 : 1,
                    })}
                  >
                    <Icon name={tab.icon} size={21} color={color} />
                    <Txt weight={focused ? 'extrabold' : 'bold'} size={10} tracking={0.1} color={color}>
                      {tab.label}
                    </Txt>
                  </Pressable>
                );
              })}
            </View>
          </Animated.View>

          {/* Shrunk: one round button with the current tab. */}
          <Animated.View
            pointerEvents={collapsed ? 'auto' : 'none'}
            style={[StyleSheet.absoluteFill, { opacity: iconOpacity }]}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${active.label}. Show tabs`}
              onPress={() => {
                tapFeedback();
                setTabBarCollapsed(false);
              }}
              style={({ pressed }) => ({
                width: BAR_HEIGHT - 2,
                height: BAR_HEIGHT - 2,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.6 : 1,
              })}
            >
              <Icon name={active.icon} size={24} color={activeColor} />
            </Pressable>
          </Animated.View>
        </Glass>
      </Animated.View>
    </View>
  );
}
