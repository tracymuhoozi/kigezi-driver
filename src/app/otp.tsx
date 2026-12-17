import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '@/components/BackButton';
import { PrimaryButton } from '@/components/PrimaryButton';
import { DEMO_OTP, sendOtp, verifyOtp } from '@/features/auth/authApi';
import { useAuthStore } from '@/features/auth/authStore';
import { colors, fonts, radius, spacing, text } from '@/theme';
import { formatUgandaPhone } from '@/utils/phone';

const RESEND_SECONDS = 30;

export default function OtpScreen() {
  const { phone } = useLocalSearchParams<{ phone: string }>();
  const signIn = useAuthStore((state) => state.signIn);

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  async function handleVerify(value = code) {
    if (value.length !== 6) {
      setError('Enter the 6-digit code');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      await verifyOtp(phone, value);
      signIn(phone);
      router.replace('/profile-setup');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
      setCode('');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    await sendOtp(phone);
    setSecondsLeft(RESEND_SECONDS);
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <BackButton />

        <Text style={[text.h1, styles.title]}>Enter the code</Text>
        <Text style={text.body}>Sent by SMS to {formatUgandaPhone(phone)}</Text>

        <View style={styles.demo}>
          <Text style={[text.body, styles.demoText]}>Demo mode: no SMS is sent. Use code {DEMO_OTP}.</Text>
        </View>

        <TextInput
          style={[styles.codeInput, error ? styles.codeInputError : null]}
          value={code}
          onChangeText={(value) => {
            const digits = value.replace(/\D/g, '');
            setCode(digits);
            setError(null);
            if (digits.length === 6) handleVerify(digits);
          }}
          placeholder="------"
          placeholderTextColor={colors.textSecondary}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          autoComplete="sms-otp"
          maxLength={6}
          autoFocus
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Pressable onPress={handleResend} disabled={secondsLeft > 0} style={styles.resend}>
          <Text style={[text.body, { color: secondsLeft > 0 ? colors.textSecondary : colors.primary }]}>
            {secondsLeft > 0 ? `Resend code in ${secondsLeft}s` : 'Resend code'}
          </Text>
        </Pressable>

        <View style={styles.footer}>
          <PrimaryButton title="Verify" onPress={() => handleVerify()} loading={loading} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg },
  flex: { flex: 1 },
  title: { marginTop: spacing.lg, marginBottom: spacing.xs },
  demo: {
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.button,
    backgroundColor: colors.primaryTint,
  },
  demoText: { color: colors.primary },
  codeInput: {
    marginTop: spacing.lg,
    height: 64,
    borderRadius: radius.button,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.surface,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 28,
    letterSpacing: 12,
    color: colors.textPrimary,
  },
  codeInputError: { borderColor: colors.error },
  error: { ...text.caption, color: colors.error, marginTop: spacing.sm },
  resend: { alignSelf: 'center', marginTop: spacing.lg, padding: spacing.sm },
  footer: { flex: 1, justifyContent: 'flex-end', paddingBottom: spacing.md },
});