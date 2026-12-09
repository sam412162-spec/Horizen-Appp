import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Txt } from '@/components/Txt';
import { EmptyState, Screen, ScreenHeader } from '@/components/ui';
import { privacy, terms, type LegalDoc } from '@/data/legal';
import licences from '@/data/licences.json';
import { colors, edge } from '@/theme';

const docs: Record<string, LegalDoc> = { terms, privacy };

export default function LegalScreen() {
  const { doc } = useLocalSearchParams<{ doc: string }>();

  if (doc === 'licences') {
    return (
      <Screen withTabBar={false}>
        <ScreenHeader title="Open Source Licences" />
        <Txt weight="medium" size={13.5} color={colors.muted} style={{ marginTop: 18, lineHeight: 20 }}>
          Horizen is built with these open-source projects. Thank you to everyone who makes them.
        </Txt>
        <Glass elevated="soft" style={{ marginTop: 16, paddingHorizontal: 18, paddingVertical: 4 }}>
          {licences.map((l, i) => (
            <View
              key={l.name}
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: 12,
                paddingVertical: 12,
                borderBottomWidth: i === licences.length - 1 ? 0 : 1,
                borderBottomColor: edge.divider,
              }}
            >
              <View style={{ flex: 1 }}>
                <Txt weight="extrabold" size={13}>
                  {l.name}
                </Txt>
                {!!l.version && (
                  <Txt weight="semibold" size={11.5} color={colors.faint}>
                    {l.version}
                  </Txt>
                )}
              </View>
              <Txt weight="bold" size={12} color={colors.muted}>
                {l.license}
              </Txt>
            </View>
          ))}
        </Glass>
      </Screen>
    );
  }

  const d = doc ? docs[doc] : undefined;
  if (!d) {
    return (
      <Screen withTabBar={false}>
        <ScreenHeader title="Not found" />
        <EmptyState text="This page could not be found." />
      </Screen>
    );
  }

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title={d.title} />
      <Txt weight="bold" size={12} color={colors.muted} style={{ marginTop: 18 }}>
        Last updated {d.updated}
      </Txt>
      {d.draft && (
        <Glass rounded={16} fill={colors.pinkSoft} style={{ marginTop: 12, padding: 14 }}>
          <Txt weight="bold" size={12.5} color={colors.mutedDeep}>
            Draft for testing. Horizen will confirm the final wording before launch.
          </Txt>
        </Glass>
      )}
      {d.sections.map((s) => (
        <View key={s.heading} style={{ marginTop: 22 }}>
          <Txt weight="extrabold" size={15.5} accessibilityRole="header">
            {s.heading}
          </Txt>
          <Txt weight="medium" size={13.5} color={colors.mutedDeep} style={{ marginTop: 6, lineHeight: 21 }}>
            {s.body}
          </Txt>
        </View>
      ))}
    </Screen>
  );
}
