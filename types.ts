
export enum VarianceStatus {
  UNPAID = 'Unpaid',
  SHORT_PAID = 'Short-Paid',
  PAID = 'Paid',
  RECOVERED = 'Recovered',
  ARCHIVED = 'Archived'
}

export enum ProofType {
  POD = 'Proof of Delivery (POD)',
  IN_OUT_TIMES = 'In/Out Times',
  LUMPER_RECEIPT = 'Lumper Receipt',
  RATE_CON = 'Rate Confirmation',
  APP_LOG = 'Appointment Log'
}

export interface ProofArtifact {
  type: ProofType;
  present: boolean;
  fileUrl?: string;
  verifiedAt?: string;
}

export interface ConfidenceProfile {
  proofScore: number;       // 40%
  ruleScore: number;        // 25%
  contractScore: number;    // 15%
  historyScore: number;     // 10%
  timeScore: number;        // 10%
  totalConfidence: number;
}

export interface Variance {
  id: string;
  invoiceNumber: string;
  shipperName: string;
  invoiceAmount: number;
  paidAmount: number;
  varianceAmount: number;
  status: VarianceStatus;
  confidence: ConfidenceProfile;
  proofs: ProofArtifact[];
  nextActionDate: string;
  createdAt: string;
  disputeReason: string;
}

export interface EmailCase {
  id: string;
  varianceId: string;
  subject: string;
  body: string;
  sentAt?: string;
  threadId?: string;
}

export interface DashboardStats {
  recoverableAmount: number; // >= 90%
  pendingReviewAmount: number; // 75-89%
  recoveredAmount: number;
  avgConfidence: number;
}
