import type { ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, edge } from '@/theme';
import { Icon } from './Icon';
import { Txt } from './Txt';
import { Touchable } from './ui';

/** Bottom sheet: slides up over the page, tap outside or ✕ to close. */
export function Sheet({
  visible,
  title,
  onClose,
  children,
  footer,
}: {
  visible: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Pinned under the scrolling content, e.g. an Apply button. */
  footer?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          onPress={onClose}
          style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15,10,9,0.4)' }}
        />
        <View
          style={{
            maxHeight: '86%',
            backgroundColor: colors.cream,
            borderTopLeftRadius: 30,
            borderTopRightRadius: 30,
            borderCurve: 'continuous',
            borderWidth: 1,
            borderColor: edge.highlight,
            paddingBottom: insets.bottom + 16,
            boxShadow: '0 -10px 30px rgba(23,18,15,0.18)',
          }}
        >
          <View style={{ alignItems: 'center', paddingTop: 10 }}>
            <View style={{ width: 38, height: 5, borderRadius: 3, backgroundColor: colors.glassBorderStrong }} />
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingHorizontal: 22,
              paddingTop: 12,
              paddingBottom: 6,
            }}
          >
            <Txt weight="extrabold" size={19} accessibilityRole="header">
              {title}
            </Txt>
            <Touchable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" hitSlop={10}>
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: colors.pinkTile,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Icon name="close" size={13} strokeWidth={2.4} />
              </View>
            </Touchable>
          </View>
          <ScrollView contentContainerStyle={{ paddingHorizontal: 22, paddingBottom: 12 }}>{children}</ScrollView>
          {footer && <View style={{ paddingHorizontal: 22, paddingTop: 8 }}>{footer}</View>}
        </View>
      </View>
    </Modal>
  );
}
