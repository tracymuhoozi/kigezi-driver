import type { TextStyle } from 'react-native';

import { colors } from './colors';

export const fonts = {
  regular: 'Inter_400Regular',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const text = {
  h1: { fontFamily: fonts.bold, fontSize: 22, color: colors.textPrimary },
  h2: { fontFamily: fonts.semibold, fontSize: 16, color: colors.textPrimary },
  body: { fontFamily: fonts.regular, fontSize: 14, color: colors.textBody },
  caption: { fontFamily: fonts.regular, fontSize: 12, color: colors.textSecondary },
  button: { fontFamily: fonts.semibold, fontSize: 15 },
} satisfies Record<string, TextStyle>;