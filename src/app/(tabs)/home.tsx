import { DriverMap } from '@/components/DriverMap';
import { OutlineButton } from '@/components/OutlineButton';
import { PrimaryButton } from '@/components/PrimaryButton';
import { RequestCard } from '@/components/RequestCard';
import { type TripStage, useDriverStore } from '@/features/driver/driverStore';
import { colors, fonts, radius, spacing, text } from '@/theme';
import { formatUgx } from '@/utils/fare';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';


const STAGE_TEXT: Record<TripStage, string> = {
  to_pickup: 'Heading to pickup',
  arrived: 'Waiting for the rider',
  in_progress: 'Trip in progress',
};

const STAGE_BUTTON: Record<TripStage, string> = {
  to_pickup: "I've arrived",
  arrived: 'Start trip',
  in_progress: 'Complete trip',
};

export default function DriverHomeScreen() {
  const online = useDriverStore((state) => state.online);
  const request = useDriverStore((state) => state.request);
  const active = useDriverStore((state) => state.active);
  const earningsToday = useDriverStore((state) => state.earningsToday);
  const tripsToday = useDriverStore((state) => state.tripsToday);
  const goOnline = useDriverStore((state) => state.goOnline);
  const goOffline = useDriverStore((state) => state.goOffline);
  const acceptRequest = useDriverStore((state) => state.acceptRequest);
  const declineRequest = useDriverStore((state) => state.declineRequest);
  const advanceTrip = useDriverStore((state) => state.advanceTrip);
  const loadDriver = useDriverStore((state) => state.loadDriver);

  useEffect(() => {
    loadDriver();
  }, []);

  return (
    <View style={styles.screen}>
      <DriverMap pickup={active?.request.pickup} destination={active?.request.destination} />

      <SafeAreaView style={styles.panel} edges={['bottom']}>
        <View style={styles.handle} />

        <View style={styles.statsRow}>
          <Stat label="Earned today" value={formatUgx(earningsToday)} />
          <Stat label="Trips today" value={String(tripsToday)} />
        </View>

        {request ? (
          <RequestCard request={request} onAccept={acceptRequest} onDecline={declineRequest} />
        ) : active ? (
          <View style={styles.block}>
            <Text style={text.h2}>{active.request.rider}</Text>
            <Text style={text.body}>{STAGE_TEXT[active.stage]}</Text>
            <Text style={styles.route} numberOfLines={1}>
              {active.request.pickup.name} → {active.request.destination.name}
            </Text>
            <View style={styles.action}>
              <PrimaryButton title={STAGE_BUTTON[active.stage]} onPress={advanceTrip} />
            </View>
          </View>
        ) : (
          <View style={styles.block}>
            <Text style={text.h2}>{online ? "You're online" : "You're offline"}</Text>
            <Text style={text.body}>
              {online ? 'Looking for ride requests near you…' : 'Go online to start receiving requests.'}
            </Text>
            <View style={styles.action}>
              {online ? (
                <OutlineButton title="Go offline" onPress={goOffline} />
              ) : (
                <PrimaryButton title="Go online" onPress={goOnline} />
              )}
            </View>
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  panel: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    elevation: 12,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -2 },
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  statsRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.md },
  stat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.button,
    padding: spacing.md,
  },
  statLabel: { fontFamily: fonts.regular, fontSize: 12, color: colors.textSecondary },
  statValue: { fontFamily: fonts.bold, fontSize: 17, color: colors.textPrimary, marginTop: 2 },
  block: { gap: spacing.xs },
  route: { fontFamily: fonts.semibold, fontSize: 14, color: colors.textPrimary },
  action: { marginTop: spacing.md },
});