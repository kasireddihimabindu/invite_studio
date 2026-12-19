export type ApprovalBucket =
  | "awaiting"
  | "approved"
  | "delivered"
  | "failed";

export type DeliveryStatus =
  | "Awaiting Approval"
  | "Approved & Ready"
  | "Delivered"
  | "Send Failed";

export interface ApprovalItem {
  id: string;
  household: string;
  preview: string;
  channel: string;
  status: DeliveryStatus;
  bucket: ApprovalBucket;
  history: string;
  selected?: boolean;
}