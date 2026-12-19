import type { RsvpRecord } from "./types";

export const RSVP_KPI_BASE = {
  invited: 186,
  delivered: 178,
  viewed: 164,
  accepted: 118,
  declined: 14,
  awaiting: 54,
};

export const INITIAL_RSVPS: RsvpRecord[] = [
  {
    id: "siddiqui",
    household: "Janab Tariq & Begum Farah Siddiqui",
    city: "Banjara Hills, Hyderabad",
    status: "Accepted",
    guestCount: 4,
    functionsAttending: "Mehendi, Nikah, Walima",
    dietaryAccessibility: "Wheelchair access for elder",
    history: "Confirmed via Home Visit · 12 Jan",
  },
  {
    id: "kurian",
    household: "Mr. Thomas & Mrs. Mary Kurian",
    city: "Indiranagar, Bengaluru",
    status: "Accepted",
    guestCount: 2,
    functionsAttending: "Nikah, Walima",
    dietaryAccessibility: "No special preferences",
    history: "Replied on WhatsApp · 11 Jan",
  },
  {
    id: "gill",
    household: "Sardar Harpreet & Smt. Gurpreet Gill",
    city: "Sector 17, Chandigarh",
    status: "Awaiting",
    guestCount: 0,
    functionsAttending: "Invited: Mehendi, Walima",
    dietaryAccessibility: "Vegetarian",
    history: "Viewed card · 10 Jan",
  },
  {
    id: "sharma",
    household: "Meera & Vikram Sharma",
    city: "Jaipur, Rajasthan",
    status: "Declined",
    guestCount: 0,
    functionsAttending: "—",
    dietaryAccessibility: "Sent warm wishes",
    history: "Replied via card · 09 Jan",
  },
];