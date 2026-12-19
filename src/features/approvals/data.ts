import type { ApprovalItem, ApprovalBucket } from "./types";

export const INITIAL_APPROVAL_ITEMS: ApprovalItem[] = [
  {
    id: "kurian",
    household: "Mr. Thomas & Mrs. Mary Kurian",
    preview:
      '"Dear Thomas Uncle & Mary Aunty, we warmly invite you to the Nikah & Walima..."',
    channel: "Host Video + WhatsApp",
    status: "Awaiting Approval",
    bucket: "awaiting",
    history: "Prepared by Zoya · Not yet sent",
    selected: true,
  },
  {
    id: "siddiqui",
    household: "Janab Tariq & Begum Farah Siddiqui",
    preview: '"...محترم طارق چچا اور فرح چچی" (Urdu + English Digital Card)',
    channel: "WhatsApp + Printed",
    status: "Delivered",
    bucket: "delivered",
    history: "Approved by Farhan · Sent 11 Jan, 6:15 PM",
  },
  {
    id: "deshmukh",
    household: "Rohan Deshmukh & Ananya Sen",
    preview:
      '"Dear Rohan & Ananya, join us for the Walima Reception in Hyderabad..."',
    channel: "WhatsApp Digital Card",
    status: "Send Failed",
    bucket: "failed",
    history: "Approved by Zoya · Number unreachable",
  },
  {
    id: "kapoor",
    household: "Shri Rajeshwar & Smt. Kamla Kapoor",
    preview:
      '"आदरणीय मामा जी एवं मामी जी..." (Hindi Voice + Digital Card)',
    channel: "Voice Note + WhatsApp",
    status: "Approved & Ready",
    bucket: "approved",
    history: "Approved by Imran Mirza · Ready to share",
  },
];

export const BUCKET_COUNTS: Record<ApprovalBucket, number> = {
  awaiting: 14,
  approved: 28,
  delivered: 142,
  failed: 2,
};