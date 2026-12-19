export type RsvpStatus = "Accepted" | "Awaiting" | "Declined";

export interface RsvpRecord {
  id: string;
  household: string;
  city: string;
  status: RsvpStatus;
  guestCount: number;
  functionsAttending: string;
  dietaryAccessibility: string;
  history: string;
}