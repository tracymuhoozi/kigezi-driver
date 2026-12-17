import { Ionicons } from '@expo/vector-icons';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { OutlineButton } from '@/components/OutlineButton';
import { colors, fonts, radius, spacing, text } from '@/theme';

const DRIVER = {
  name: 'Byamukama Joseph',
  phone: '+256 772 000 000',
  vehicle: 'Boda boda',
  plate: 'UFE 234K',
  rating: 4.8,
};

export default function DriverAccountScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={text.h1}>Account</Text>

        <View style={styles.profile}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={28} color={colors.primary} />
          </View>
          <View style={styles.flex}>
            <Text style={text.h2}>{DRIVER.name}</Text>
            <Text style={text.body}>{DRIVER.phone}</Text>
            <Text style={text.caption}>★ {DRIVER.rating.toFixed(1)} rating</Text>
          </View>
        </View>

        <Text style={[text.h2, styles.section]}>Vehicle</Text>
        <Info label="Type" value={DRIVER.vehicle} />
        <Info label="Plate" value={DRIVER.plate} />

        <Text style={[text.h2, styles.section]}>Documents</Text>
        <Info label="Driving permit" value="Verified" good />
        <Info label="Boda insurance" value="Expires in 45 days" />

        <View style={styles.signOut}>
          <OutlineButton
            title="Sign out"
            onPress={() => Alert.alert('Sign out', 'Sign-in is added with the backend.')}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Info({ label, value, good }: { label: string; value: string; good?: boolean }) {
  return (
    <View style={styles.infoRow}>
      <Text style={text.body}>{label}</Text>
      <Text style={[styles.infoValue, good && styles.good]}>{value}</Text>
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
  good: { color: colors.success },

  signOut: { marginTop: spacing.xl },
});