import { Platform, Share } from 'react-native';

import { Alert } from './alert';

/**
 * Share text with the phone's share sheet. On a computer browser without one,
 * the text is copied instead and the member is told.
 */
export async function shareText(message: string, copiedNote = 'Copied, ready to paste.') {
  if (Platform.OS !== 'web') {
    await Share.share({ message }).catch(() => {});
    return;
  }
  const nav = typeof navigator !== 'undefined' ? navigator : undefined;
  if (nav?.share) {
    try {
      await nav.share({ text: message });
      return;
    } catch (e) {
      if (e instanceof Error && e.name === 'AbortError') return;
    }
  }
  try {
    await nav?.clipboard?.writeText(message);
    Alert.alert('Copied', copiedNote);
  } catch {
    Alert.alert('Share', message);
  }
}
