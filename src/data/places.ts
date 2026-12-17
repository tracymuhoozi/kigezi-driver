export type Place = {
  id: string;
  name: string;
  area: string;
  latitude: number;
  longitude: number;
};

export const PLACES: Place[] = [
  { id: 'market', name: 'Kabale Central Market', area: 'Kabale Town', latitude: -1.2493, longitude: 29.9868 },
  { id: 'buspark', name: 'Kabale Bus Park', area: 'Kabale Town', latitude: -1.248, longitude: 29.9881 },
  { id: 'university', name: 'Kabale University', area: 'Kikungiri Hill', latitude: -1.2601, longitude: 29.9853 },
  { id: 'hospital', name: 'Kabale Regional Referral Hospital', area: 'Hospital Road', latitude: -1.2556, longitude: 29.9876 },
  { id: 'whitehorse', name: 'White Horse Inn', area: 'Rwamafa', latitude: -1.2436, longitude: 29.9896 },
  { id: 'rushoroza', name: 'Rushoroza Cathedral', area: 'Rushoroza Hill', latitude: -1.2385, longitude: 29.9952 },
  { id: 'makanga', name: 'Makanga', area: 'Southern Division', latitude: -1.2552, longitude: 29.9935 },
  { id: 'kigongi', name: 'Kigongi', area: 'Northern Division', latitude: -1.2402, longitude: 29.9832 },
  { id: 'highland', name: 'Highland Hotel', area: 'Kabale-Kisoro Road', latitude: -1.2509, longitude: 29.9842 },
  { id: 'bunyonyi', name: 'Lake Bunyonyi (Rutinda Landing)', area: 'Rutinda', latitude: -1.2817, longitude: 29.9432 },
];