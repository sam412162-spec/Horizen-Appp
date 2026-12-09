import { router } from 'expo-router';
import { useState } from 'react';
import { Linking, View } from 'react-native';

import { Glass } from '@/components/Glass';
import { Icon, type IconName } from '@/components/Icon';
import { Txt } from '@/components/Txt';
import { Screen, ScreenHeader, Touchable } from '@/components/ui';
import { faqs, gymInfo, internationalNumber, type Club } from '@/data/gymInfo';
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
      <View style={{ marginTop: 10, gap: 10 }}>
        {gymInfo.clubs.map((c) => (
          <ClubCard key={c.name} club={c} />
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

function ClubCard({ club }: { club: Club }) {
  const actions: { icon: IconName; label: string; url: string }[] = [
    {
      icon: 'pin',
      label: 'Directions',
      url: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`Horizen Gym, ${club.address}`)}`,
    },
  ];
  if (club.phone) actions.push({ icon: 'phone', label: 'Call', url: `tel:+${internationalNumber(club.phone)}` });
  if (club.whatsapp)
    actions.push({ icon: 'message', label: 'WhatsApp', url: `https://wa.me/${internationalNumber(club.whatsapp)}` });
  if (club.email) actions.push({ icon: 'mail', label: 'Email', url: `mailto:${club.email}` });

  return (
    <Glass elevated="soft" rounded={22} style={{ padding: 18 }}>
      <Txt weight="extrabold" size={16} accessibilityRole="header">
        Horizen {club.name}
      </Txt>
      <Txt weight="semibold" size={12.5} color={colors.muted} style={{ marginTop: 4 }} selectable>
        {club.address}
      </Txt>
      {(club.phone || club.email) && (
        <Txt weight="semibold" size={12.5} color={colors.muted} style={{ marginTop: 2 }} selectable>
          {[club.phone, club.email].filter(Boolean).join('  ·  ')}
        </Txt>
      )}
      <View style={{ flexDirection: 'row', gap: 8, marginTop: 14 }}>
        {actions.map((a) => (
          <Touchable
            key={a.label}
            onPress={() => Linking.openURL(a.url)}
            accessibilityRole="link"
            accessibilityLabel={`${a.label}, Horizen ${club.name}`}
            style={{
              flex: 1,
              alignItems: 'center',
              gap: 6,
              paddingVertical: 11,
              borderRadius: 16,
              borderCurve: 'continuous',
              backgroundColor: colors.pinkTile,
            }}
          >
            <Icon name={a.icon} size={16} />
            <Txt weight="extrabold" size={11}>
              {a.label}
            </Txt>
          </Touchable>
        ))}
      </View>
    </Glass>
  );
}
