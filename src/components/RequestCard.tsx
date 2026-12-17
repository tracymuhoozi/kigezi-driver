import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { OutlineButton } from '@/components/OutlineButton';
import { PrimaryButton } from '@/components/PrimaryButton';
import { DRIVER_SHARE, type RideRequest } from '@/features/driver/driverStore';
import { colors, fonts, spacing, text } from '@/theme';
import { formatUgx } from '@/utils/fare';

const SECONDS = 30;

export function RequestCard({
  request,
  onAccept,
  onDecline,
}: {
  request: RideRequest;
  onAccept: () => void;
  onDecline: () => void;
}) {
  const [left, setLeft] = useState(SECONDS);

  // Each new request gets a fresh 30-second countdown.
  useEffect(() => {
    setLeft(SECONDS);
    const timer = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [request.id]);

  // Time ran out: the request passes on to another driver.
  useEffect(() => {
    if (left <= 0) onDecline();
  }, [left]);

  const earn = Math.round(request.fare * DRIVER_SHARE);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={text.h2}>New {request.type === 'delivery' ? 'delivery' : 'ride'} request</Text>
        <View style={styles.timer}>
          <Text style={styles.timerText}>{Math.max(0, left)}s</Text>
        </View>
      </View>

      <Text style={text.body}>{request.rider}</Text>
      <Text style={styles.route} numberOfLines={1}>Pick up: {request.pickup.name}</Text>
      <Text style={styles.route} numberOfLines={1}>Drop off: {request.destination.name}</Text>
      <Text style={styles.earn}>
        You earn {formatUgx(earn)} · {request.distanceKm.toFixed(1)} km
      </Text>

      <View style={styles.buttons}>
        <View style={styles.flex}>
          <OutlineButton title="Decline" onPress={onDecline} />
        </View>
        <View style={styles.flex}>
          <PrimaryButton title="Accept" onPress={onAccept} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: spacing.xs },
  flex: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  timer: {
    width: 52,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerText: { fontFamily: fonts.bold, fontSize: 14, color: colors.primary },
  route: { fontFamily: fonts.semibold, fontSize: 14, color: colors.textPrimary },
  earn: { fontFamily: fonts.bold, fontSize: 16, color: colors.success, marginTop: spacing.xs },
  buttons: { flexDirection: 'row', gap: spacing.md, marginTop: spacing.md },
});