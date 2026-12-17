import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '@/components/BackButton';
import { PrimaryButton } from '@/components/PrimaryButton';
import { sendOtp } from '@/features/auth/authApi';
import { colors, fonts, radius, spacing, text } from '@/theme';
import { normalizeUgandaPhone } from '@/utils/phone';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleContinue() {
    const normalized = normalizeUgandaPhone(phone);
    if (!normalized) {
      setError('Enter a valid MTN or Airtel number, e.g. 0772 123 456');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await sendOtp(normalized);
      router.push({ pathname: '/otp', params: { phone: normalized } });
    } catch {
      setError('Could not send the code. Check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <BackButton />

        <Text style={[text.h1, styles.title]}>What is your number?</Text>
        <Text style={text.body}>We will send you a 6-digit code by SMS.</Text>

        <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
          <Text style={styles.prefix}>+256</Text>
          <View style={styles.divider} />
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={(value) => {
              setPhone(value);
              setError(null);
            }}
            placeholder="772 123 456"
            placeholderTextColor={colors.textSecondary}
            keyboardType="phone-pad"
            autoComplete="tel"
            textContentType="telephoneNumber"
            maxLength={16}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleContinue}
          />
        </View>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.footer}>
          <PrimaryButton title="Send code" onPress={handleContinue} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg },
  flex: { flex: 1 },
  title: { marginTop: spacing.lg, marginBottom: spacing.xs },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.xl,
    height: 56,
    borderRadius: radius.button,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.surface,
    paddingHorizontal: spacing.md,
  },
  inputRowError: { borderColor: colors.error },
  prefix: { fontFamily: fonts.semibold, fontSize: 18, color: colors.textPrimary },
  divider: { width: 1, height: 24, backgroundColor: colors.border, marginHorizontal: spacing.md },
  input: { flex: 1, fontFamily: fonts.regular, fontSize: 18, color: colors.textPrimary, height: '100%' },
  error: { ...text.caption, color: colors.error, marginTop: spacing.sm },
  footer: { flex: 1, justifyContent: 'flex-end', paddingBottom: spacing.md },
});