import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/PrimaryButton';
import { colors, spacing, text } from '@/theme';

const points = [
  { icon: 'shield-checkmark', label: 'Every driver is ID-checked and GPS-tracked' },
  { icon: 'pricetag', label: 'See your fare before you ride. No haggling' },
  { icon: 'cube', label: 'Send packages across Kabale' },
  { icon: 'phone-portrait', label: 'Pay with MTN MoMo, Airtel Money or cash' },
] as const;

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <MaterialCommunityIcons name="motorbike" size={48} color={colors.white} />
        </View>
        <Text style={styles.brand}>Kigezi Ride</Text>
        <Text style={text.body}>Safe, fair boda rides in Kabale</Text>
      </View>

      <View style={styles.points}>
        {points.map((point) => (
          <View key={point.label} style={styles.point}>
            <View style={styles.pointIcon}>
              <Ionicons name={point.icon} size={20} color={colors.primary} />
            </View>
            <Text style={[text.body, styles.pointText]}>{point.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        {/* Goes to the phone login screen in Step 3. */}
        <PrimaryButton title="Get started" onPress={() => router.push('/login')} />
        <Text style={[text.caption, styles.terms]}>
          By continuing you agree to our Terms of Service and Privacy Policy.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: spacing.xl,
  },
  logo: {
    width: 84,
    height: 84,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  brand: {
    ...text.h1,
    fontSize: 32,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  points: {
    gap: spacing.md,
  },
  point: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pointIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  pointText: {
    flex: 1,
    fontSize: 15,
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: spacing.md,
  },
  terms: {
    textAlign: 'center',
    marginTop: spacing.sm,
  },
});