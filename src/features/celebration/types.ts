export type OccasionId =
  | 'wedding'
  | 'housewarming'
  | 'naming'
  | 'engagement'
  | 'birthday'
  | 'religious';

export type GreetingTone = 'warm_respectful' | 'minimalist_modern';

export interface CelebrationFunction {
  id: string;
  name: string;
  category: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  timeZone: string;
  venueMode: 'maps_link' | 'search_location' | 'manual_address';
  venueName: string;
  houseOrPlot: string;
  floorNumber: string;
  buildingOrComplex: string;
  streetOrRoad: string;
  areaOrLocality: string;
  landmark: string;
  city: string;
  district: string;
  state: string;
  pinCode: string;
  country: string;
  directions: string;
  googleMapsUrl?: string;
  mapPinAttached: boolean;
  traditionDetails: string;
  preferredLanguage: string;
  dressCode: string;
  guestInstructions: string;
  notesForInvitees: string;
}

export interface CelebrationFormData {
  occasion: OccasionId;
  eventTitle: string;
  hostFamilyName: string;
  traditionStyle: string;
  visualStyle: string;
  languages: string[];
  functions: CelebrationFunction[];
  invocation: string;
  greetingTone: GreetingTone;
}