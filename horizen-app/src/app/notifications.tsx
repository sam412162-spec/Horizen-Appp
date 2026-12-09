import { router } from 'expo-router';
import { useEffect } from 'react';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { EmptyState, ErrorState, Loading, Screen, ScreenHeader, Touchable } from '@/components/ui';
import { markNotificationsSeen, useNotifications, useSeenNotifications } from '@/state/notifications';
import { colors } from '@/theme';

export default function NotificationsScreen() {
  const notes = useNotifications();
  const seen = useSeenNotifications();
  // Snapshot of what was unread when the page opened, so the dots stay visible while reading.
  const ids = notes.data?.map((n) => n.id).join(',');

  useEffect(() => {
    if (!ids) return;
    const t = setTimeout(() => markNotificationsSeen(ids.split(',')), 1500);
    return () => clearTimeout(t);
  }, [ids]);

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Notifications" />
      {notes.error && (
        <View style={{ marginTop: 20 }}>
          <ErrorState error={notes.error} onRetry={notes.reload} />
        </View>
      )}
      {!notes.data && notes.loading && <Loading />}
      {notes.data && notes.data.length === 0 && (
        <View style={{ marginTop: 24 }}>
          <EmptyState text="You're all caught up." />
        </View>
      )}
      <View style={{ marginTop: 20, gap: 10 }}>
        {notes.data?.map((n) => (
          <Touchable key={n.id} onPress={() => router.push(n.href)} accessibilityRole="button">
            <Glass
              elevated="soft"
              rounded={22}
              style={{ padding: 16, flexDirection: 'row', gap: 14, alignItems: 'center' }}
            >
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 14,
                  backgroundColor: colors.pinkTile,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name={n.icon} size={16} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                  <Txt weight="extrabold" size={14}>
                    {n.title}
                  </Txt>
                  {!seen.has(n.id) && (
                    <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: colors.rose }} />
                  )}
                </View>
                <Txt weight="medium" size={12.5} color={colors.muted} style={{ marginTop: 3, lineHeight: 18 }}>
                  {n.body}
                </Txt>
              </View>
              <Icon name="chevron" size={13} color={colors.chevron} strokeWidth={2.2} />
            </Glass>
          </Touchable>
        ))}
      </View>
    </Screen>
  );
}
