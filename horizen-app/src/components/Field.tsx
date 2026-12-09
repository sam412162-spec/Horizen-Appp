import { TextInput, type TextInputProps } from 'react-native';

import { colors, fonts, radius } from '@/theme';
import { Glass } from './Glass';
import { Txt } from './Txt';

/** Labelled text box, as on the sign-in screen. */
export function Field({
  label,
  invalid = false,
  multiline = false,
  ...input
}: TextInputProps & { label: string; invalid?: boolean }) {
  return (
    <Glass
      tone="input"
      rounded={radius.md}
      borderColor={invalid ? colors.alertBorder : undefined}
      style={{ paddingVertical: 12, paddingHorizontal: 17, gap: 3, borderWidth: 1.5 }}
    >
      <Txt weight="extrabold" size={10} tracking={1} color={colors.label}>
        {label.toUpperCase()}
      </Txt>
      <TextInput
        placeholderTextColor={colors.faint}
        accessibilityLabel={label}
        multiline={multiline}
        {...input}
        style={[
          { fontFamily: fonts.bold, fontSize: 14.5, color: colors.ink, padding: 0, minHeight: 22 },
          multiline && { minHeight: 110, textAlignVertical: 'top' },
          input.style,
        ]}
      />
    </Glass>
  );
}
