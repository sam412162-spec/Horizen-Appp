import Constants from 'expo-constants';
import { useState, type ReactNode } from 'react';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { PillToggle, Screen, ScreenHeader, Touchable } from '@/components/ui';
import { setPreference, usePreferences, type ThemeChoice } from '@/state/preferences';
import { colors, edge } from '@/theme';
import { Alert } from '@/utils/alert';

const comingSoon = (what: string, message = 'This is coming soon.') => Alert.alert(what, message);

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
};

/** Settings: app preferences, about and contact. Opened from the gear on the Profile tab. */
export default function SettingsScreen() {
  const prefs = usePreferences();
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
      value: 'English (US)',
      onPress: () => comingSoon('Language', 'The app is in English (US). More languages are coming soon.'),
    },
    {
      icon: 'watch',
      name: 'Watch App',
      subtitle: 'Pair with Apple Watch app',
      onPress: () => comingSoon('Watch App', 'Pairing with the Apple Watch app is coming soon.'),
    },
  ];

  const about: Row[] = [
    { icon: 'info', name: 'Version', subtitle: 'Test version', value: appVersion, infoOnly: true },
    { icon: 'document', name: 'Terms & Conditions', onPress: () => comingSoon('Terms & Conditions') },
    { icon: 'shield', name: 'Privacy Policy', onPress: () => comingSoon('Privacy Policy') },
    { icon: 'book', name: 'Open Source Licences', onPress: () => comingSoon('Open Source Licences') },
  ];

  const contact: Row[] = [
    {
      icon: 'message',
      name: 'Send us feedback',
      onPress: () =>
        comingSoon('Send us feedback', 'In-app feedback is coming soon. For now, please tell the Horizen front desk.'),
    },
  ];

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Settings" />
      <Section rows={preferences} open={open} />
      <Section title="About" rows={about} open={open} />
      <Section title="Contact" rows={contact} open={open} />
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
        <Icon name={row.icon} size={15} />
      </View>
      <View style={{ flex: 1 }}>
        <Txt weight="bold" size={13.5}>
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
