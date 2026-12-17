import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuthStore } from '@/features/auth/authStore';
import { colors, fonts, radius, spacing, text } from '@/theme';

export default function ProfileSetupScreen() {
  const updateProfile = useAuthStore((state) => state.updateProfile);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  function handleContinue() {
    const name = fullName.trim();
    const mail = email.trim();
    if (name.length < 2) {
      setError('Enter your name');
      return;
    }
    if (mail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)) {
      setError('Enter a valid email, or leave it empty');
      return;
    }
    updateProfile(name, mail || undefined);
    router.replace('/home');
  }

  return (
    <SafeAreaView style={styles.screen}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Text style={[text.h1, styles.title]}>What should we call you?</Text>
        <Text style={text.body}>Your customer will see your first name.</Text>

        <Text style={styles.label}>Full name</Text>
        <TextInput
          style={styles.input}
          value={fullName}
          onChangeText={(value) => {
            setFullName(value);
            setError(null);
          }}
          placeholder="e.g. Nakato Amina"
          placeholderTextColor={colors.textSecondary}
          autoCapitalize="words"
          autoComplete="name"
          autoFocus
          returnKeyType="next"
        />

        <Text style={styles.label}>Email (optional)</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={(value) => {
            setEmail(value);
            setError(null);
          }}
          placeholder="For trip receipts"
          placeholderTextColor={colors.textSecondary}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
          returnKeyType="done"
          onSubmitEditing={handleContinue}
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <View style={styles.footer}>
          <PrimaryButton title="Continue" onPress={handleContinue} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background, paddingHorizontal: spacing.lg },
  flex: { flex: 1 },
  title: { marginTop: spacing.xl, marginBottom: spacing.xs },
  label: { ...text.h2, fontSize: 14, marginTop: spacing.lg, marginBottom: spacing.sm },
  input: {
    height: 52,
    borderRadius: radius.button,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.textPrimary,
  },
  error: { ...text.caption, color: colors.error, marginTop: spacing.sm },
  footer: { flex: 1, justifyContent: 'flex-end', paddingBottom: spacing.md },
});