import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OutlineButton } from '@/components/OutlineButton';
import { useAuthStore } from '@/features/auth/authStore';
import { useDriverStore } from '@/features/driver/driverStore';
import { colors, fonts, radius, spacing, text } from '@/theme';
import { formatUgandaPhone } from '@/utils/phone';

export default function DriverAccountScreen() {
  const user = useAuthStore((state) => state.user);
  const signOut = useAuthStore((state) => state.signOut);
  const profile = useDriverStore((state) => state.profile);
  const reset = useDriverStore((state) => state.reset);

  function handleSignOut() {
    reset();
    signOut();
    router.replace('/');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={text.h1}>Account</Text>

        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={28} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <Text style={text.h2}>{profile?.name || user?.fullName || 'Driver'}</Text>
            <Text style={text.body}>{user ? formatUgandaPhone(user.phone) : ''}</Text>
            <Text style={text.caption}>★ {(profile?.rating ?? 5).toFixed(1)} rating</Text>
          </View>
        </View>

        <Text style={[text.h2, styles.section]}>Vehicle</Text>
        <Info label="Type" value={profile?.vehicle || 'Not set'} />
        <Info label="Plate" value={profile?.plate || 'Not set'} />

        <Text style={[text.h2, styles.section]}>Trips</Text>
        <Info label="Completed trips" value={String(profile?.trips ?? 0)} />

        <View style={styles.signOut}>
          <OutlineButton title="Sign out" onPress={handleSignOut} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={text.body}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, paddingBottom: spacing.xl },
  flex: { flex: 1 },
  profile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: radius.card,
    backgroundColor: colors.surface,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: { marginTop: spacing.lg, marginBottom: spacing.sm },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  infoValue: { fontFamily: fonts.semibold, fontSize: 15, color: colors.textPrimary },
  signOut: { marginTop: spacing.xl },
});