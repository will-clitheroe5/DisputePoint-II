
import { Variance, VarianceStatus, ProofType, ProofArtifact } from './types';

const defaultProofs: ProofArtifact[] = [
  { type: ProofType.POD, present: true, verifiedAt: '2023-10-24T10:00:00Z' },
  { type: ProofType.IN_OUT_TIMES, present: true, verifiedAt: '2023-10-24T11:30:00Z' },
  { type: ProofType.LUMPER_RECEIPT, present: false },
  { type: ProofType.RATE_CON, present: true, verifiedAt: '2023-10-23T09:00:00Z' },
  { type: ProofType.APP_LOG, present: false }
];

export const MOCK_VARIANCES: Variance[] = [
  {
    id: 'v-1',
    invoiceNumber: 'INV-2023-001',
    shipperName: 'Global Logistics Corp',
    invoiceAmount: 2450.00,
    paidAmount: 2100.00,
    varianceAmount: 350.00,
    status: VarianceStatus.SHORT_PAID,
    disputeReason: 'Unpaid detention charges at receiver',
    createdAt: '2023-10-20',
    nextActionDate: '2023-10-27',
    proofs: [
      { type: ProofType.POD, present: true },
      { type: ProofType.IN_OUT_TIMES, present: true },
      { type: ProofType.RATE_CON, present: true },
    ],
    confidence: {
      proofScore: 40,
      ruleScore: 25,
      contractScore: 15,
      historyScore: 8,
      timeScore: 10,
      totalConfidence: 98
    }
  },
  {
    id: 'v-2',
    invoiceNumber: 'INV-2023-002',
    shipperName: 'Aero Freight Systems',
    invoiceAmount: 1800.00,
    paidAmount: 1650.00,
    varianceAmount: 150.00,
    status: VarianceStatus.SHORT_PAID,
    disputeReason: 'Lumper fee discrepancy',
    createdAt: '2023-10-22',
    nextActionDate: '2023-10-28',
    proofs: [
      { type: ProofType.POD, present: true },
      { type: ProofType.LUMPER_RECEIPT, present: false },
      { type: ProofType.RATE_CON, present: true },
    ],
    confidence: {
      proofScore: 20,
      ruleScore: 15,
      contractScore: 10,
      historyScore: 5,
      timeScore: 10,
      totalConfidence: 60
    }
  },
  {
    id: 'v-3',
    invoiceNumber: 'INV-2023-003',
    shipperName: 'Midwest Distribution',
    invoiceAmount: 5200.00,
    paidAmount: 4800.00,
    varianceAmount: 400.00,
    status: VarianceStatus.SHORT_PAID,
    disputeReason: 'Tarping fee not paid',
    createdAt: '2023-10-18',
    nextActionDate: '2023-10-26',
    proofs: [
      { type: ProofType.POD, present: true },
      { type: ProofType.RATE_CON, present: true },
      { type: ProofType.IN_OUT_TIMES, present: true },
    ],
    confidence: {
      proofScore: 35,
      ruleScore: 20,
      contractScore: 15,
      historyScore: 7,
      timeScore: 5,
      totalConfidence: 82
    }
  },
  {
    id: 'v-4',
    invoiceNumber: 'INV-2023-004',
    shipperName: 'Global Logistics Corp',
    invoiceAmount: 1200.00,
    paidAmount: 1200.00,
    varianceAmount: 0,
    status: VarianceStatus.RECOVERED,
    disputeReason: 'Prior short-pay recovered',
    createdAt: '2023-10-10',
    nextActionDate: '2023-10-20',
    proofs: defaultProofs,
    confidence: {
      proofScore: 40,
      ruleScore: 25,
      contractScore: 15,
      historyScore: 10,
      timeScore: 10,
      totalConfidence: 100
    }
  }
];
