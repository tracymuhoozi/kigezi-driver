import { create } from 'zustand';

import { PLACES, type Place } from '@/data/places';
import { estimateFare } from '@/utils/fare';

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

type DriverState = {
  online: boolean;
  request: RideRequest | null;
  active: { request: RideRequest; stage: TripStage } | null;
  earningsToday: number;
  tripsToday: number;
  history: CompletedDriverTrip[];
  goOnline: () => void;
  goOffline: () => void;
  declineRequest: () => void;
  acceptRequest: () => void;
  advanceTrip: () => void;
};

const RIDERS = ['Aine Tumwesigye', 'Mugisha Peter', 'Akello Sarah', 'Nuwagaba Ruth', 'Kyomuhendo Brian'];

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function makeRequest(): RideRequest {
  const pickup = pick(PLACES);
  let destination = pick(PLACES);
  while (destination.id === pickup.id) destination = pick(PLACES);

  const type: RideType = Math.random() < 0.2 ? 'delivery' : 'ride';
  const { distanceKm, total } = estimateFare(pickup, destination, type);

  return {
    id: `req_${Date.now()}`,
    rider: pick(RIDERS),
    type,
    pickup,
    destination,
    distanceKm,
    fare: total,
  };
}

let requestTimer: ReturnType<typeof setTimeout> | null = null;

function clearRequestTimer() {
  if (requestTimer) clearTimeout(requestTimer);
  requestTimer = null;
}

function scheduleRequest(delay: number) {
  clearRequestTimer();
  requestTimer = setTimeout(() => {
    const { online, active, request } = useDriverStore.getState();
    if (online && !active && !request) {
      useDriverStore.setState({ request: makeRequest() });
    }
  }, delay);
}

export const useDriverStore = create<DriverState>((set, get) => ({
  online: false,
  request: null,
  active: null,
  earningsToday: 0,
  tripsToday: 0,
  history: [],

  goOnline: () => {
    set({ online: true });
    scheduleRequest(3000);
  },

  goOffline: () => {
    clearRequestTimer();
    set({ online: false, request: null });
  },

  declineRequest: () => {
    set({ request: null });
    if (get().online) scheduleRequest(4000);
  },

  acceptRequest: () => {
    const request = get().request;
    if (!request) return;
    clearRequestTimer();
    set({ request: null, active: { request, stage: 'to_pickup' } });
  },

  advanceTrip: () => {
    const active = get().active;
    if (!active) return;

    if (active.stage === 'to_pickup') {
      set({ active: { ...active, stage: 'arrived' } });
    } else if (active.stage === 'arrived') {
      set({ active: { ...active, stage: 'in_progress' } });
    } else {
      const { request } = active;
      const earned = Math.round(request.fare * DRIVER_SHARE);

      set((state) => ({
        active: null,
        earningsToday: state.earningsToday + earned,
        tripsToday: state.tripsToday + 1,
        history: [
          {
            id: request.id,
            rider: request.rider,
            type: request.type,
            pickupName: request.pickup.name,
            destinationName: request.destination.name,
            fare: request.fare,
            earned,
            completedAt: new Date().toISOString(),
          },
          ...state.history,
        ],
      }));

      if (get().online) scheduleRequest(4000);
    }
  },
}));