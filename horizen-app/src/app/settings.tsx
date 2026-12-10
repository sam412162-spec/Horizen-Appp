import Constants from 'expo-constants';
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { PillToggle, Screen, ScreenHeader, Touchable } from '@/components/ui';
import { useApp } from '@/state/AppState';
import { Alert } from '@/utils/alert';
import { setPreference, usePreferences, type ThemeChoice } from '@/state/preferences';
import { colors, edge } from '@/theme';

/** "System" follows the phone's light/dark setting. */
const themeLabels: Record<ThemeChoice, string> = { light: 'Light', dark: 'Dark', system: 'System' };

const appVersion = Constants.expoConfig?.version ?? '1.0.0';

type Row = {
  icon: IconName;
  name: string;
  /** Second line under the name. */
  subtitle?: string;
  /** Value shown on the right, e.g. "Light". */
  value?: string;
  /** Hides the chevron for rows that only show information. */
  infoOnly?: boolean;
  onPress?: () => void;
  /** Shown under the row while it's open. */
  options?: ReactNode;
  /** Red text, for actions like deleting the account. */
  danger?: boolean;
};

/** Settings: app preferences, about and contact. Opened from the gear on the Profile tab. */
export default function SettingsScreen() {
  const prefs = usePreferences();
  const { showInClassLists, setShowInClassLists } = useApp();
  const setShow = (show: boolean) =>
    setShowInClassLists(show).catch((e) =>
      Alert.alert('Could not save', e instanceof Error ? e.message : 'Please try again.'),
    );
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (name: string) => setOpen((o) => (o === name ? null : name));

  const preferences: Row[] = [
    {
      icon: 'moon',
      name: 'Theme Mode',
      value: themeLabels[prefs.theme],
      onPress: () => toggle('Theme Mode'),
      options: (
        <Options>
          {(Object.keys(themeLabels) as ThemeChoice[]).map((v) => (
            <PillToggle
              key={v}
              label={themeLabels[v]}
              active={prefs.theme === v}
              onPress={() => setPreference('theme', v)}
            />
          ))}
        </Options>
      ),
    },
    {
      icon: 'dumbbell',
      name: 'Workout Default',
      value: prefs.workoutDefault,
      onPress: () => toggle('Workout Default'),
      options: (
        <Options>
          {(['Male', 'Female'] as const).map((v) => (
            <PillToggle
              key={v}
              label={v}
              active={prefs.workoutDefault === v}
              onPress={() => setPreference('workoutDefault', v)}
            />
          ))}
        </Options>
      ),
    },
    {
      icon: 'globe',
      name: 'Language',
      subtitle: 'The app is in English',
      value: 'English',
      infoOnly: true,
    },
    {
      icon: 'watch',
      name: 'Watch App',
      subtitle: 'Comes with the App Store version',
      infoOnly: true,
    },
  ];

  const privacy: Row[] = [
    {
      icon: 'users',
      name: 'Show me in class lists',
      subtitle: 'Members booked into the same class see your first name',
      value: showInClassLists ? 'On' : 'Off',
      onPress: () => toggle('Show me in class lists'),
      options: (
        <View style={{ paddingLeft: 50, paddingBottom: 14, gap: 10 }}>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <PillToggle label="Show me" active={showInClassLists} onPress={() => setShow(true)} />
            <PillToggle label="Keep me private" active={!showInClassLists} onPress={() => setShow(false)} />
          </View>
          <Txt weight="medium" size={11.5} color={colors.muted} style={{ lineHeight: 17 }}>
            Private means you won&apos;t appear in any list, and nobody is told you&apos;re hiding. You can still see
            the members who chose to show.
          </Txt>
        </View>
      ),
    },
  ];

  const account: Row[] = [
    {
      icon: 'trash',
      name: 'Delete account',
      subtitle: 'Close your account and remove your details',
      danger: true,
      onPress: () => router.push('/delete-account'),
    },
  ];

  const about: Row[] = [
    { icon: 'info', name: 'Version', subtitle: 'Test version', value: appVersion, infoOnly: true },
    { icon: 'document', name: 'Terms & Conditions', onPress: () => router.push('/legal/terms') },
    { icon: 'shield', name: 'Privacy Policy', onPress: () => router.push('/legal/privacy') },
    { icon: 'book', name: 'Open Source Licences', onPress: () => router.push('/legal/licences') },
  ];

  const contact: Row[] = [
    {
      icon: 'message',
      name: 'Send us feedback',
      subtitle: 'Report a problem or share an idea',
      onPress: () => router.push('/feedback'),
    },
  ];

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Settings" />
      <Section rows={preferences} open={open} />
      <Section title="Privacy" rows={privacy} open={open} />
      <Section title="About" rows={about} open={open} />
      <Section title="Contact" rows={contact} open={open} />
      <Section title="Account" rows={account} open={open} />
    </Screen>
  );
}

function Section({ title, rows, open }: { title?: string; rows: Row[]; open: string | null }) {
  return (
    <View style={{ marginTop: title ? 26 : 20 }}>
      {title && (
        <Txt weight="extrabold" size={12} tracking={2} color={colors.muted} style={{ marginBottom: 10 }}>
          {title.toUpperCase()}
        </Txt>
      )}
      <Glass elevated="soft" style={{ paddingVertical: 4, paddingHorizontal: 20 }}>
        {rows.map((r, i) => (
          <View
            key={r.name}
            style={{
              borderBottomWidth: i === rows.length - 1 ? 0 : 1,
              borderBottomColor: edge.divider,
            }}
          >
            <SettingsRow row={r} expanded={open === r.name} />
            {open === r.name && r.options}
          </View>
        ))}
      </Glass>
    </View>
  );
}

function SettingsRow({ row, expanded }: { row: Row; expanded: boolean }) {
  const content = (
    <>
      <View
        style={{
          width: 36,
          height: 36,
          borderRadius: 12,
          borderCurve: 'continuous',
          backgroundColor: colors.pinkTile,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Icon name={row.icon} size={15} color={row.danger ? colors.alert : colors.ink} />
      </View>
      <View style={{ flex: 1 }}>
        <Txt weight="bold" size={13.5} color={row.danger ? colors.alert : undefined}>
          {row.name}
        </Txt>
        {row.subtitle && (
          <Txt weight="semibold" size={11.5} color={colors.muted} style={{ marginTop: 2 }}>
            {row.subtitle}
          </Txt>
        )}
      </View>
      {row.value && (
        <Txt weight="bold" size={12} color={colors.muted}>
          {row.value}
        </Txt>
      )}
      {!row.infoOnly && (
        <View style={{ transform: [{ rotate: expanded ? '90deg' : '0deg' }] }}>
          <Icon name="chevron" size={13} color={colors.chevron} strokeWidth={2.2} />
        </View>
      )}
    </>
  );
  const style = { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 15, minHeight: 44 } as const;
  if (row.infoOnly || !row.onPress) return <View style={style}>{content}</View>;
  return (
    <Touchable
      onPress={row.onPress}
      accessibilityRole="button"
      accessibilityState={row.options ? { expanded } : undefined}
      pressedStyle={{ opacity: 0.65 }}
      style={style}
    >
      {content}
    </Touchable>
  );
}

function Options({ children }: { children: ReactNode }) {
  return <View style={{ flexDirection: 'row', gap: 8, paddingLeft: 50, paddingBottom: 14 }}>{children}</View>;
}
