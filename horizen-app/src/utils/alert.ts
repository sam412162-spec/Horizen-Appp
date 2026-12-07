import { Alert as NativeAlert, Platform, type AlertButton } from 'react-native';

/**
 * Drop-in replacement for React Native's Alert. On iOS and Android it is the
 * native alert. On web, React Native's Alert does nothing, so this falls back
 * to the browser's own dialogs: a message uses window.alert, and a choice
 * (e.g. "Cancel booking?") uses window.confirm, running the matching button.
 */
function alert(title: string, message?: string, buttons?: AlertButton[]) {
  if (Platform.OS !== 'web') {
    NativeAlert.alert(title, message, buttons);
    return;
  }
  const text = message ? `${title}\n\n${message}` : title;
  const choices = buttons ?? [];
  if (choices.length <= 1) {
    window.alert(text);
    choices[0]?.onPress?.();
    return;
  }
  const cancel = choices.find((b) => b.style === 'cancel');
  const confirm = choices.find((b) => b !== cancel) ?? choices[choices.length - 1];
  if (window.confirm(text)) confirm.onPress?.();
  else cancel?.onPress?.();
}

export const Alert = { alert };
