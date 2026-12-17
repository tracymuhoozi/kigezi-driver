import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, text } from '@/theme';

type Props = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
};


export function OutlineButton({ title, onPress, disabled = false }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [styles.button, pressed && styles.pressed, disabled && styles.inactive]}
    >
      <Text style={styles.label}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 48,
    borderRadius: radius.button,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  pressed: { backgroundColor: colors.primaryTint },
  inactive: { opacity: 0.5 },
  label: { ...text.button, color: colors.primary },
});