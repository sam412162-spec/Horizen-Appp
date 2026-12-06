import { Tabs } from 'expo-router/js-tabs';

import { TabBar } from '@/components/TabBar';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <TabBar {...props} />}
      screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: 'transparent' } }}
    >
      {/* "home" is first, so it is the default tab. */}
      <Tabs.Screen name="home" />
      <Tabs.Screen name="classes" />
      <Tabs.Screen name="workouts" />
      <Tabs.Screen name="progress" />
      <Tabs.Screen name="profile" />
      {/* Reached from Home / Profile; shows the tab bar but has no tab of its own: the custom
          TabBar only draws its fixed TABS list. Don't use `href: null` here — since SDK 58 a
          focused hidden tab is redirected back to the first tab. */}
      <Tabs.Screen name="schedule" />
    </Tabs>
  );
}
