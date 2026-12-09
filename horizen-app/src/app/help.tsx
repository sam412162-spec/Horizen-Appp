import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Screen, ScreenHeader, Touchable } from '@/components/ui';
import { faqs, gymInfo } from '@/data/gymInfo';
import { colors, edge } from '@/theme';

export default function HelpScreen() {
  const [open, setOpen] = useState<number | null>(null);

  const contacts: { icon: IconName; label: string; detail: string; onPress: () => void }[] = [
    {
      icon: 'message',
      label: 'Send us a message',
      detail: 'We reply by email',
      onPress: () => router.push('/feedback'),
    },
  ];
  if (gymInfo.whatsapp)
    contacts.push({
      icon: 'message',
      label: 'WhatsApp',
      detail: 'Chat with the front desk',
      onPress: () => Linking.openURL(`https://wa.me/${gymInfo.whatsapp}`),
    });
  if (gymInfo.phone)
    contacts.push({
      icon: 'phone',
      label: 'Call us',
      detail: gymInfo.phone,
      onPress: () => Linking.openURL(`tel:+27${gymInfo.phone!.replace(/\s/g, '').replace(/^0/, '')}`),
    });
  if (gymInfo.email)
    contacts.push({
      icon: 'mail',
      label: 'Email',
      detail: gymInfo.email,
      onPress: () => Linking.openURL(`mailto:${gymInfo.email}`),
    });
  if (gymInfo.website)
    contacts.push({
      icon: 'globe',
      label: 'Website',
      detail: gymInfo.website.replace(/^https?:\/\//, ''),
      onPress: () => Linking.openURL(gymInfo.website!),
    });

  return (
    <Screen withTabBar={false}>
      <ScreenHeader title="Help & support" />

      <Txt weight="extrabold" size={10.5} tracking={2} color={colors.muted} style={{ marginTop: 24 }}>
        CONTACT US
      </Txt>
      <Glass elevated="soft" style={{ marginTop: 10, paddingHorizontal: 18, paddingVertical: 4 }}>
        {contacts.map((c, i) => (
          <Touchable
            key={c.label}
            onPress={c.onPress}
            accessibilityRole="button"
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 14,
              paddingVertical: 14,
              borderBottomWidth: i === contacts.length - 1 ? 0 : 1,
              borderBottomColor: edge.divider,
            }}
          >
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                backgroundColor: colors.pinkTile,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Icon name={c.icon} size={15} />
            </View>
            <View style={{ flex: 1 }}>
              <Txt weight="extrabold" size={14}>
                {c.label}
              </Txt>
              <Txt weight="semibold" size={12} color={colors.muted}>
                {c.detail}
              </Txt>
            </View>
            <Icon name="chevron" size={13} color={colors.chevron} strokeWidth={2.2} />
          </Touchable>
        ))}
      </Glass>

      <Txt weight="extrabold" size={10.5} tracking={2} color={colors.muted} style={{ marginTop: 26 }}>
        OUR CLUBS
      </Txt>
      <View style={{ marginTop: 10, flexDirection: 'row', gap: 10 }}>
        {gymInfo.clubs.map((c) => (
          <Touchable
            key={c.name}
            disabled={!c.address}
            onPress={() =>
              Linking.openURL(
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Horizen Gym ${c.address}`)}`,
              )
            }
            accessibilityRole={c.address ? 'link' : undefined}
            accessibilityLabel={c.address ? `${c.name}, ${c.address}. Open in maps` : c.name}
            style={{ flex: 1 }}
          >
            <Glass elevated="soft" rounded={20} style={{ flex: 1, padding: 16, gap: 6 }}>
              <Icon name="pin" size={16} />
              <Txt weight="extrabold" size={14}>
                {c.name}
              </Txt>
              {c.address ? (
                <>
                  <Txt weight="semibold" size={12} color={colors.muted}>
                    {c.address}
                  </Txt>
                  <Txt weight="extrabold" size={11.5} color={colors.roseDeep}>
                    Open in maps
                  </Txt>
                </>
              ) : (
                <Txt weight="semibold" size={12} color={colors.faint}>
                  Address to follow
                </Txt>
              )}
            </Glass>
          </Touchable>
        ))}
      </View>

      <Txt weight="extrabold" size={10.5} tracking={2} color={colors.muted} style={{ marginTop: 26 }}>
        QUESTIONS
      </Txt>
      <Glass elevated="soft" style={{ marginTop: 10, paddingHorizontal: 18, paddingVertical: 4 }}>
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <Touchable
              key={f.q}
              onPress={() => setOpen(isOpen ? null : i)}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              pressedStyle={{ opacity: 0.7 }}
              style={{
                paddingVertical: 14,
                borderBottomWidth: i === faqs.length - 1 ? 0 : 1,
                borderBottomColor: edge.divider,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                <Txt weight="extrabold" size={13.5} style={{ flex: 1 }}>
                  {f.q}
                </Txt>
                <View style={{ transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }}>
                  <Icon name="chevron" size={13} color={colors.chevron} strokeWidth={2.2} />
                </View>
              </View>
              {isOpen && (
                <Txt weight="medium" size={13} color={colors.mutedDeep} style={{ marginTop: 8, lineHeight: 20 }}>
                  {f.a}
                </Txt>
              )}
            </Touchable>
          );
        })}
      </Glass>
    </Screen>
  );
}
