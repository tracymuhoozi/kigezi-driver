// Fare rules (FR-R06). Later the backend calculates the final price; the app
// uses the same rules to show an estimate.

type Point = { latitude: number; longitude: number };

const BASE_FARE = 1000; // UGX
const PER_KM = 800; // UGX per road kilometre
const MINIMUM_FARE = 2000; // UGX
const DELIVERY_SURCHARGE = 1000; // UGX
const ROAD_FACTOR = 1.3; // roads are longer than a straight line in Kabale's hills
const AVERAGE_SPEED_KMH = 25;

// Straight-line distance between two points in kilometres.
export function distanceKm(a: Point, b: Point): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.latitude - a.latitude);
  const dLng = toRad(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.latitude)) * Math.cos(toRad(b.latitude)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export type FareEstimate = {
  distanceKm: number;
  minutes: number;
  total: number;
};

export function estimateFare(from: Point, to: Point, type: 'ride' | 'delivery'): FareEstimate {
  const roadKm = distanceKm(from, to) * ROAD_FACTOR;
  const minutes = Math.max(1, Math.ceil((roadKm / AVERAGE_SPEED_KMH) * 60));
  let fare = BASE_FARE + roadKm * PER_KM;
  if (type === 'delivery') fare += DELIVERY_SURCHARGE;
  fare = Math.max(fare, MINIMUM_FARE);
  const total = Math.ceil(fare / 500) * 500; // round up to the nearest UGX 500
  return { distanceKm: Math.round(roadKm * 10) / 10, minutes, total };
}

// 2500 → "UGX 2,500"
export function formatUgx(amount: number): string {
  return `UGX ${Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}