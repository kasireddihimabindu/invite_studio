export type RsvpStatus = "Confirmed" | "Declined" | "Pending" | "Maybe";

export interface RsvpRecord {
  id: string;
  household: string;
  relationship: string;
  status: RsvpStatus;
  adults: number;
  children: number;
  dietaryPreference: string;
  eventsAttending: string[];
  updatedAt: string;
  notes?: string;
}