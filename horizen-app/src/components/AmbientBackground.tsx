import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';

import { brand, colors, isDark } from '@/theme';

const pattern = require('../../assets/images/pattern.jpg');

/**
 * Brand canvas behind every screen: terracotta with the sand "More than
 * movement" swirls in the top-right and bottom-left corners (dark mode: a
 * near-black canvas with the swirls faintly showing).
 */
export function AmbientBackground() {
  return (
    <View
      style={[StyleSheet.absoluteFill, { backgroundColor: isDark() ? colors.bgMid : brand.terracotta }]}
      pointerEvents="none"
    >
      {/* In dark mode the swirls stay as a faint texture on the near-black canvas. */}
      <Image
        source={pattern}
        style={[StyleSheet.absoluteFill, isDark() && { opacity: 0.16 }]}
        contentFit="cover"
        contentPosition="center"
      />
    </View>
  );
}
