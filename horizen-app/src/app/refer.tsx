import { View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { CtaButton, Screen, ScreenHeader } from '@/components/ui';
import { useMember } from '@/state/AppState';
import { colors, radius } from '@/theme';
import { shareText } from '@/utils/share';

export default function ReferScreen() {
  const member = useMember();
  const code = `${member.firstName.replace(/\s+/g, '').toUpperCase().slice(0, 6)}-${member.memberNumber.slice(-4)}`;
  const message = `Train with me at Horizen! Use my code ${code} when you join.`;

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Refer a friend" />
      <Glass elevated style={{ marginTop: 24, padding: 24, alignItems: 'center' }}>
        <View
          style={{
            width: 58,
            height: 58,
            borderRadius: 29,
            backgroundColor: colors.pinkTile,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon name="gift" size={24} />
        </View>
        <Txt weight="extrabold" size={20} style={{ marginTop: 14, textAlign: 'center' }} accessibilityRole="header">
          Bring a friend to Horizen
        </Txt>
        <Txt
          weight="medium"
          size={13.5}
          color={colors.muted}
          style={{ marginTop: 8, textAlign: 'center', lineHeight: 20 }}
        >
          Share your code. When a friend joins with it, the front desk links it to your account.
        </Txt>
        <View
          style={{
            marginTop: 20,
            paddingVertical: 14,
            paddingHorizontal: 22,
            borderRadius: radius.md,
            borderWidth: 1.5,
            borderStyle: 'dashed',
            borderColor: colors.glassBorderStrong,
          }}
        >
          <Txt weight="extrabold" size={22} tracking={3} selectable accessibilityLabel={`Your code ${code}`}>
            {code}
          </Txt>
        </View>
      </Glass>
      <CtaButton
        label="SHARE MY CODE"
        variant="dark"
        onPress={() => shareText(message, 'Your invite message is copied, ready to paste into a chat.')}
        style={{ marginTop: 20 }}
      />
    </Screen>
  );
}
