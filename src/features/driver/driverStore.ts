import { Alert } from 'react-native';
import { create } from 'zustand';

import type { Place } from '@/data/places';
import { apiRequest } from '@/features/api';

export type RideType = 'ride' | 'delivery';

export const DRIVER_SHARE = 0.85; 

export type RideRequest = {
  id: string;
  rider: string;
  type: RideType;
  pickup: Place;
  destination: Place;
  distanceKm: number;
  fare: number;
};

export type TripStage = 'to_pickup' | 'arrived' | 'in_progress';

export type CompletedDriverTrip = {
  id: string;
  rider: string;
  type: RideType;
  pickupName: string;
  destinationName: string;
  fare: number;
  earned: number;
  completedAt: string;
};

export type DriverProfile = {
  name: string;
  vehicle: string;
  plate: string;
  rating: number;
  trips: number;
};

type DriverState = {
  online: boolean;
  profile: DriverProfile | null;
  request: RideRequest | null;
  active: { request: RideRequest; stage: TripStage } | null;
  earningsToday: number;
  tripsToday: number;
  history: CompletedDriverTrip[];
  loadDriver: () => Promise<void>;
  goOnline: () => void;
  goOffline: () => void;
  declineRequest: () => void;
  acceptRequest: () => void;
  advanceTrip: () => void;
  reset: () => void;
};

type ServerTrip = {
  id: number;
  type: RideType;
  pickup_name: string;
  pickup_lat: number;
  pickup_lng: number;
  destination_name: string;
  destination_lat: number;
  destination_lng: number;
  fare: number;
  distance_km: number;
  stage: string;
  rider_name: string | null;
  completed_at: string | null;
};

type ServerMe = {
  full_name: string;
  vehicle: string;
  plate: string;
  rating: number;
  trips_count: number;
  is_online: boolean;
};

const POLL_MS = 3000;

const NEXT_STAGE: Record<TripStage, TripStage | 'completed'> = {
  to_pickup: 'arrived',
  arrived: 'in_progress',
  in_progress: 'completed',
};

let pollTimer: ReturnType<typeof setInterval> | null = null;

function stopPolling() {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = null;
}

function toPlace(id: string, name: string, latitude: number, longitude: number) {
  return { id, name, area: '', latitude, longitude };
}

function toRequest(t: ServerTrip): RideRequest {
  return {
    id: String(t.id),
    rider: t.rider_name ?? 'Rider',
    type: t.type,
    pickup: toPlace(`pickup-${t.id}`, t.pickup_name, t.pickup_lat, t.pickup_lng),
    destination: toPlace(`destination-${t.id}`, t.destination_name, t.destination_lat, t.destination_lng),
    distanceKm: t.distance_km,
    fare: t.fare,
  };
}

function toHistory(t: ServerTrip): CompletedDriverTrip {
  return {
    id: String(t.id),
    rider: t.rider_name ?? 'Rider',
    type: t.type,
    pickupName: t.pickup_name,
    destinationName: t.destination_name,
    fare: t.fare,
    earned: Math.round(t.fare * DRIVER_SHARE),
    completedAt: t.completed_at ?? new Date().toISOString(),
  };
}

function summarise(history: CompletedDriverTrip[]) {
  const today = new Date().toDateString();
  const todays = history.filter((h) => new Date(h.completedAt).toDateString() === today);
  return {
    earningsToday: todays.reduce((sum, h) => sum + h.earned, 0),
    tripsToday: todays.length,
  };
}

export const useDriverStore = create<DriverState>((set, get) => ({
  online: false,
  profile: null,
  request: null,
  active: null,
  earningsToday: 0,
  tripsToday: 0,
  history: [],

  loadDriver: async () => {
    try {
      const me = await apiRequest<ServerMe>('GET', '/me');
      set({
        online: me.is_online,
        profile: {
          name: me.full_name,
          vehicle: me.vehicle,
          plate: me.plate,
          rating: me.rating,
          trips: me.trips_count,
        },
      });
      await refreshHistory();
      if (me.is_online) startPolling();
    } catch (error) {
      Alert.alert('Could not load your details', error instanceof Error ? error.message : 'Please try again.');
    }
  },

  goOnline: () => {
    apiRequest('POST', '/driver/status', { online: true })
      .then(() => {
        set({ online: true });
        startPolling();
      })
      .catch((error: Error) => Alert.alert('Could not go online', error.message));
  },

  goOffline: () => {
    stopPolling();
    set({ online: false, request: null });
    apiRequest('POST', '/driver/status', { online: false }).catch(() => {});
  },

  declineRequest: () => {
    const request = get().request;
    set({ request: null });
    if (request) {
      apiRequest('POST', `/trips/${request.id}/decline`).catch(() => {});
    }
  },

  acceptRequest: () => {
    const request = get().request;
    if (!request) return;

    apiRequest<ServerTrip>('POST', `/trips/${request.id}/accept`)
      .then((data) => {
        set({ request: null, active: { request: toRequest(data), stage: 'to_pickup' } });
      })
      .catch((error: Error) => {
        set({ request: null });
        Alert.alert('Could not accept this trip', error.message);
      });
  },

  advanceTrip: () => {
    const active = get().active;
    if (!active) return;
    const next = NEXT_STAGE[active.stage];

    apiRequest<ServerTrip>('POST', `/trips/${active.request.id}/stage`, { stage: next })
      .then(async () => {
        if (next === 'completed') {
          set({ active: null });
          await refreshHistory();
        } else {
          set({ active: { ...active, stage: next } });
        }
      })
      .catch((error: Error) => Alert.alert('Could not update the trip', error.message));
  },

  reset: () => {
    stopPolling();
    set({
      online: false,
      profile: null,
      request: null,
      active: null,
      earningsToday: 0,
      tripsToday: 0,
      history: [],
    });
  },
}));

async function refreshHistory() {
  const trips = await apiRequest<ServerTrip[]>('GET', '/driver/trips');
  const history = trips.map(toHistory);
  useDriverStore.setState({ history, ...summarise(history) });
}

async function checkOffers() {
  try {
    const data = await apiRequest<ServerTrip | null>('GET', '/driver/offer');
    const state = useDriverStore.getState();

    if (!data) {
      if (state.active) {
        useDriverStore.setState({ active: null });
        await refreshHistory();
      }
      if (state.request) useDriverStore.setState({ request: null });
      return;
    }

    if (data.stage === 'searching') {
      if (!state.active) useDriverStore.setState({ request: toRequest(data) });
    } else {
      useDriverStore.setState({
        active: { request: toRequest(data), stage: data.stage as TripStage },
        request: null,
      });
    }
  } catch {
    // Try again on the next check.
  }
}

function startPolling() {
  if (pollTimer) return;
  checkOffers();
  pollTimer = setInterval(checkOffers, POLL_MS);
}