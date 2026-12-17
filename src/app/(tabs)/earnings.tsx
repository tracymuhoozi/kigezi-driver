import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { type CompletedDriverTrip, useDriverStore } from '@/features/driver/driverStore';
import { colors, fonts, radius, spacing, text } from '@/theme';
import { formatUgx } from '@/utils/fare';

export default function EarningsScreen() {
  const history = useDriverStore((state) => state.history);
  const earningsToday = useDriverStore((state) => state.earningsToday);
  const tripsToday = useDriverStore((state) => state.tripsToday);

  const average = tripsToday > 0 ? Math.round(earningsToday / tripsToday) : 0;

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <Text style={[text.h1, styles.title]}>Earnings</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>Today</Text>
        <Text style={styles.summaryTotal}>{formatUgx(earningsToday)}</Text>
        <Text style={styles.summarySub}>
          {tripsToday} {tripsToday === 1 ? 'trip' : 'trips'} · average {formatUgx(average)} per trip
        </Text>
      </View>

      <Text style={[text.h2, styles.section]}>Trip history</Text>

      {history.length === 0 ? (
        <Text style={[text.body, styles.empty]}>Completed trips will appear here.</Text>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => <EarningRow trip={item} />}
        />
      )}
    </SafeAreaView>
  );
}

function EarningRow({ trip }: { trip: CompletedDriverTrip }) {
  const time = new Date(trip.completedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={styles.row}>
      <View style={styles.flex}>
        <Text style={styles.rowTitle} numberOfLines={1}>
          {trip.pickupName} → {trip.destinationName}
        </Text>
        <Text style={text.caption}>
          {trip.rider} · {time}
        </Text>
      </View>
      <Text style={styles.earned}>+{formatUgx(trip.earned)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  title: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.sm },

  summary: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: radius.card,
    padding: spacing.lg,
  },
  summaryLabel: { fontFamily: fonts.regular, fontSize: 13, color: colors.white },
  summaryTotal: { fontFamily: fonts.bold, fontSize: 30, color: colors.white, marginTop: 2 },
  summarySub: { fontFamily: fonts.regular, fontSize: 13, color: colors.white, marginTop: spacing.xs },

  section: { marginHorizontal: spacing.lg, marginTop: spacing.lg, marginBottom: spacing.sm },
  empty: { marginHorizontal: spacing.lg, color: colors.textSecondary },

  list: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl, gap: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.button,
    padding: spacing.md,
  },
  rowTitle: { fontFamily: fonts.semibold, fontSize: 14, color: colors.textPrimary },
  earned: { fontFamily: fonts.bold, fontSize: 15, color: colors.success },
});