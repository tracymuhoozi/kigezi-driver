import { StyleSheet } from 'react-native';
import MapView, { Marker, Polyline } from 'react-native-maps';

import type { Place } from '@/data/places';
import { colors } from '@/theme';

const KABALE = { latitude: -1.2489, longitude: 29.9895, latitudeDelta: 0.04, longitudeDelta: 0.04 };

export function DriverMap({ pickup, destination }: { pickup?: Place; destination?: Place }) {
  return (
    <MapView style={styles.map} initialRegion={KABALE}>
      {pickup ? <Marker coordinate={pickup} title="Pickup" description={pickup.name} /> : null}
      {destination ? (
        <Marker coordinate={destination} title="Destination" description={destination.name} pinColor="red" />
      ) : null}
      {pickup && destination ? (
        <Polyline coordinates={[pickup, destination]} strokeColor={colors.primary} strokeWidth={4} />
      ) : null}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: { flex: 1 },
});