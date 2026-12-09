import { Image } from 'expo-image';
import { router } from 'expo-router';
import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Txt } from '@/components/Txt';
import { CtaButton, Screen, ScreenHeader } from '@/components/ui';
import { useMember } from '@/state/AppState';
import { colors, edge } from '@/theme';

/** The member's details as the gym has them. Changes go through the front desk (they're checked against ID). */
export default function MyProfileScreen() {
  const member = useMember();
  const rows: [string, string][] = [
    ['First name', member.firstName],
    ['Last name', member.lastName || '—'],
    ['Email', member.email],
    ['Member number', member.memberNumber],
    ['Level', String(member.level)],
  ];

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="My profile" />
      <View style={{ alignItems: 'center', marginTop: 22 }}>
        <Image
          source={member.avatar}
          style={{ width: 92, height: 92, borderRadius: 46, backgroundColor: colors.pinkTile }}
          contentFit="cover"
          contentPosition={{ top: '15%', left: '50%' }}
        />
        <Txt weight="extrabold" size={22} style={{ marginTop: 12 }}>
          {member.firstName} {member.lastName}
        </Txt>
      </View>
      <Glass elevated="soft" style={{ marginTop: 22, paddingHorizontal: 20, paddingVertical: 4 }}>
        {rows.map(([k, v], i) => (
          <View
            key={k}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 16,
              paddingVertical: 15,
              borderBottomWidth: i === rows.length - 1 ? 0 : 1,
              borderBottomColor: edge.divider,
            }}
          >
            <Txt weight="bold" size={13} color={colors.muted}>
              {k}
            </Txt>
            <Txt weight="extrabold" size={13.5} style={{ flexShrink: 1, textAlign: 'right' }} selectable>
              {v}
            </Txt>
          </View>
        ))}
      </Glass>
      <Txt weight="medium" size={12.5} color={colors.muted} style={{ marginTop: 16, lineHeight: 19 }}>
        Need to change something? Send us a message and the front desk will update it.
      </Txt>
      <CtaButton
        label="REQUEST A CHANGE"
        variant="dark"
        compact
        onPress={() =>
          router.push({ pathname: '/feedback', params: { topic: 'other', prefill: 'Please update my details: ' } })
        }
        style={{ marginTop: 14 }}
      />
    </Screen>
  );
}
