export interface ExpiryCliffBar {
  id: string;
  label: string;
  shortLabel: string;
  days: number;
  displayWindow: string;
  category: 'urgent' | 'mid' | 'extended';
  mandatoryWaitDays?: number;
  rule: string;
  note?: string;
}

export const EXPIRY_CLIFF_BARS: ExpiryCliffBar[] = [
  {
    id: 'ajio',
    label: 'AJIO',
    shortLabel: 'AJIO',
    days: 3,
    displayWindow: '3d',
    category: 'urgent',
    rule: '72-hour window for marketplace disputes; 48-hour CCTV unboxing proof required for tampered/empty returns.',
  },
  {
    id: 'delhivery',
    label: 'Delhivery (Damage)',
    shortLabel: 'Delhivery',
    days: 3,
    displayWindow: '3d',
    category: 'urgent',
    rule: '3 days for transit damage claims; 7 days for weight/volumetric disputes; 30 days for lost shipments.',
  },
  {
    id: 'meesho',
    label: 'Meesho',
    shortLabel: 'Meesho',
    days: 7,
    displayWindow: '7d',
    category: 'urgent',
    rule: '7-day claim window from delivery/return scan for wrong, damaged, or missing RTO/customer returns.',
  },
  {
    id: 'shiprocket',
    label: 'Shiprocket',
    shortLabel: 'Shiprocket',
    days: 7,
    displayWindow: '7d',
    category: 'urgent',
    rule: '7 working days for weight discrepancy escalation; 72 hours post-delivery for damaged/shortage claims.',
  },
  {
    id: 'amazon-removal',
    label: 'Amazon FBA Removal',
    shortLabel: 'AMZ Removal',
    days: 7,
    displayWindow: '7d',
    category: 'urgent',
    rule: '7-day window from removal order delivery date for damaged, missing, or wrong-SKU units returned from FBA.',
  },
  {
    id: 'myntra-spf',
    label: 'Myntra SPF v5.1',
    shortLabel: 'Myntra SPF',
    days: 7,
    displayWindow: '7d',
    category: 'urgent',
    rule: 'SPF v5.1 tightened the claim window from 14 days down to 7 days with stricter unboxing media requirements.',
  },
  {
    id: 'flipkart-spf',
    label: 'Flipkart SPF',
    shortLabel: 'Flipkart SPF',
    days: 14,
    displayWindow: '14d',
    category: 'mid',
    rule: '14 days from return delivery for Seller Protection Fund claims; 7-day window to reopen rejected tickets.',
  },
  {
    id: 'amazon-safet',
    label: 'Amazon SAFE-T',
    shortLabel: 'AMZ SAFE-T',
    days: 15,
    displayWindow: '15d',
    category: 'mid',
    rule: '15 calendar days to file; 5 business days to appeal. August 2025 policy excludes outer box damage.',
  },
  {
    id: 'amazon-inbound',
    label: 'Amazon FBA Inbound',
    shortLabel: 'AMZ Inbound',
    days: 30,
    displayWindow: '30d*',
    category: 'mid',
    mandatoryWaitDays: 14,
    rule: 'Effective 23 Sep 2026: 30-day window for missing inbound shipments with a mandatory 14-day waiting period after delivery before filing.',
    note: '14d mandatory wait',
  },
  {
    id: 'blinkit',
    label: 'Blinkit Settlement',
    shortLabel: 'Blinkit',
    days: 45,
    displayWindow: '45d',
    category: 'extended',
    rule: 'Settlement cycle T+7 to T+14; short-GRN, visibility deductions, and debit notes require dispute before cycle closure (up to 45d).',
  },
  {
    id: 'amazon-fee',
    label: 'Amazon.in FBA Fee/Wt',
    shortLabel: 'AMZ Fee/Wt',
    days: 60,
    displayWindow: '60d',
    category: 'extended',
    rule: '60-day window on Amazon.in for FBA fee, weight/dimension overcharges, and warehouse lost/damaged inventory. (90d is US only.)',
    note: '90d is US only',
  },
];

export interface SampleBucket {
  id: string;
  label: string;
  amount: number;
  rows: number;
  sharePct: number;
  color: string;
  note: string;
}

export const SAMPLE_BUCKETS: SampleBucket[] = [
  {
    id: 'returns-spf',
    label: 'Unreturned Refunds, SPF, SAFE-T & Short-GRN',
    amount: 468000,
    rows: 612,
    sharePct: 41.0,
    color: '#DC2626',
    note: 'Unreturned customer refunds, damaged/swapped returns, and missing inbound/GRN units.',
  },
  {
    id: 'weight-fees',
    label: 'Weight / Volumetric & Fee Overcharges',
    amount: 294000,
    rows: 1184,
    sharePct: 25.7,
    color: '#0369A1',
    note: 'Dead-weight vs. volumetric slab drift, referral/closing fee tier errors, and FBA dimension mismatches.',
  },
  {
    id: 'cod-awb',
    label: 'Unsettled COD Remittances & Stuck AWBs',
    amount: 258000,
    rows: 348,
    sharePct: 22.6,
    color: '#B45309',
    note: 'Delivered-not-remitted COD orders past T+7/T+14 cycle and AWBs stuck in transit/RTO >15 days.',
  },
  {
    id: 'pg-mdr',
    label: 'Payment Gateway MDR Drift & GST Mismatches',
    amount: 122000,
    rows: 630,
    sharePct: 10.7,
    color: '#059669',
    note: 'Contracted vs. billed MDR/platform fee variance, duplicate settlements, and TCS/TDS/GST credit breaks.',
  },
];

export interface LedgerRow {
  refId: string;
  channel: string;
  category: string;
  evidenceWindow: string;
  claimValue: number;
  day60Status: string;
  feeImpact: string;
  rowType: 'recovered' | 'pending' | 'clawback' | 'excluded';
}

export const SAMPLE_LEDGER_ROWS: LedgerRow[] = [
  {
    refId: '403-8841209-XXXXXXX',
    channel: 'Amazon.in FBA',
    category: 'Inbound Missing (3 units)',
    evidenceWindow: 'Day 18 of 30d window',
    claimValue: 18450,
    day60Status: 'Settled · UTR HDFCN26XXXX912',
    feeImpact: 'Billable (Net Cash)',
    rowType: 'recovered',
  },
  {
    refId: 'OD4329108847XXXXXX',
    channel: 'Flipkart SPF',
    category: 'Wrong Item Return (RTO)',
    evidenceWindow: 'Day 6 of 14d SPF',
    claimValue: 7890,
    day60Status: 'Settled · SPF NEFT Batch #19',
    feeImpact: 'Billable (Net Cash)',
    rowType: 'recovered',
  },
  {
    refId: 'DLV78941203XXXX',
    channel: 'Delhivery B2C',
    category: 'Volumetric Slab Overcharge',
    evidenceWindow: 'Day 4 of 7d dispute',
    claimValue: 4120,
    day60Status: 'Credit Note Applied · CN-8841',
    feeImpact: 'Billable (Credit Note)',
    rowType: 'recovered',
  },
  {
    refId: 'pay_P9xK4mNXXXX81Q',
    channel: 'Razorpay PG',
    category: 'MDR Rate Drift (+0.45% UPI/CC)',
    evidenceWindow: 'T+12 Settlement Tie-Out',
    claimValue: 12640,
    day60Status: 'Settled · Recon Adj UTR #4402',
    feeImpact: 'Billable (Net Cash)',
    rowType: 'recovered',
  },
  {
    refId: '402-5519023-XXXXXXX',
    channel: 'Amazon.in FBA',
    category: 'Warehouse Lost → Reversed Day-42',
    evidenceWindow: '60-Day Clawback Shield',
    claimValue: -18500,
    day60Status: 'Clawed Back (Day-42 Reversal)',
    feeImpact: '100% Fee Credited',
    rowType: 'clawback',
  },
  {
    refId: '407-1190442-XXXXXXX',
    channel: 'Amazon.in FBA',
    category: 'Found Physical Stock (Restocked)',
    evidenceWindow: 'Excluded at Day-30 Tie-Out',
    claimValue: 6400,
    day60Status: 'Inventory Restocked (Not Cash)',
    feeImpact: '₹0 Fee (Excluded)',
    rowType: 'excluded',
  },
];

export interface ExclusionRow {
  category: string;
  amount: number;
  count: string;
  reason: string;
  fee: string;
}

export const SAMPLE_EXCLUSIONS: ExclusionRow[] = [
  {
    category: 'Routine T+7 / T+14 Settlement Payouts',
    amount: 1420000,
    count: '1,910 payouts',
    reason: 'In-cycle receivables still pending normal platform disbursement date.',
    fee: '₹0',
  },
  {
    category: 'Platform Auto-Reimbursements',
    amount: 585000,
    count: '418 orders',
    reason: 'Already reimbursed automatically by Amazon.in / Flipkart prior to CSV export.',
    fee: '₹0',
  },
  {
    category: 'Prior-Filed / Open Seller Portal Tickets',
    amount: 345000,
    count: '142 tickets',
    reason: 'Existing client-submitted disputes already in queue before Waterfalls audit.',
    fee: '₹0',
  },
  {
    category: 'Physically Found / Restocked Warehouse Stock',
    amount: 220000,
    count: '94 units',
    reason: 'Non-cash inventory reinstatement; never billed as recovered cash.',
    fee: '₹0',
  },
];

export const CFO_FAQS = [
  {
    q: 'Do you need our Seller Central password, OTP, sub-user login, or bank credentials?',
    a: 'No—never. You export standard read-only CSV reports from inside your own walled garden, strip buyer PII per Annex B-1, and upload only commercial identifiers (Order ID, SKU, AWB, UTR, amounts). Our team submits zero tickets on your behalf; your ops team keeps full portal control.',
  },
  {
    q: 'How do you prove a recovery was genuinely caused by Waterfalls and not an auto-reimbursement?',
    a: 'Every batch starts with a frozen Day-0 baseline CSV excluding in-cycle payouts, already-reimbursed orders, and prior-filed tickets. At Day-30 and Day-60, we match bank UTRs, settlement adjustment rows, and approved credit notes strictly against the exact Order IDs/AWBs delivered in our 24-hour file.',
  },
  {
    q: 'What happens if Amazon.in or Flipkart pays a claim and reverses it 40 days later?',
    a: 'Our 60-Day Marketplace Clawback Shield applies automatically. Any reversal verified via your Day-60 settlement CSV receives either a 100% fee credit against the next invoice or a direct bank refund within 10 business days if you have paused or exited.',
  },
  {
    q: 'Are we handing over consumer names, phone numbers, or addresses under DPDP Act 2023?',
    a: 'No. Under Annex B-1, consumer PII columns (name, phone, email, street address, VPA, cardholder data) must be stripped before upload—you can verify this locally using our browser-only CSV Header Checker on /security/. Uploaded files are cryptographically purged on Day 45 with an Annex B-2 SHA-256 certificate.',
  },
  {
    q: 'What if the 24-hour SLA is missed or we want to exit after a pilot?',
    a: 'If a confirmed SLA-eligible batch is delivered past 24 hours, you receive a 10% batch fee credit under the MSA. Pilots never auto-convert into paid retainers. Ongoing engagements carry zero auto-renewal price hikes and a mutual 15–30 day termination-for-convenience clause.',
  },
  {
    q: 'Is Waterfalls a CA firm, statutory auditor, or tax/legal advisor?',
    a: 'No. Waterfalls (operated by Madhav Pani, Sole Proprietor, Bhubaneswar, Odisha) is strictly an independent commercial data-reconciliation and cash-recovery service. We do not issue audit opinions, file GST/income-tax returns, perform statutory attestations under the CA Act 1949, or provide legal advice.',
  },
] as const;

export const SAMPLE_CSV_GUIDE_CONTENT = `ANNEX B-1 ZERO-PII SAMPLE CSV SCHEMA & PRE-UPLOAD CHECKLIST (WATERFALLS)
Operated by Madhav Pani, Sole Proprietor, trading as "Waterfalls" (Bhubaneswar, Odisha, India)
Note: Illustrative template only. Strip ALL buyer PII columns before uploading any file.

--- SAMPLE RETAINED HEADERS & SYNTHETIC ROWS ---
channel,order_id,sku,awb,settlement_id,utr_ref,order_date,event_date,event_type,gross_amount_inr,fee_charged_inr,expected_fee_inr,net_settled_inr,gst_rate_pct,dispute_window_days
amazon_in_fba,403-8841209-0000001,SKU-KUR-BLK-M,N/A,SET-2026-12A,HDFCN2600000912,2026-12-01,2026-12-19,INBOUND_MISSING,18450.00,0.00,0.00,0.00,12,30
flipkart_spf,OD4329108847000001,SKU-TSH-NVY-L,FMPP9001122334,FK-SET-2026-50,ICICN2600000419,2026-12-09,2026-12-15,WRONG_RETURN_RTO,7890.00,0.00,0.00,0.00,5,14
delhivery_b2c,ORD-D2C-994102,SKU-JKT-OLV-XL,DLV789412030001,DLV-INV-2026-12,NA,2026-12-14,2026-12-18,WEIGHT_SLAB_OVERCHARGE,4120.00,264.00,132.00,0.00,18,7
razorpay_pg,order_P9xK4mN000001,NA,NA,pay_P9xK4mN000001,UTIBN2600004402,2026-12-04,2026-12-16,MDR_RATE_DRIFT,12640.00,290.72,233.84,12349.28,18,30

--- MANDATORY COLUMNS TO DELETE BEFORE UPLOAD (STRIP) ---
- buyer_name / customer_name / consignee_name / recipient_name
- buyer_email / email / customer_email
- buyer_phone / phone / mobile / alternate_phone
- shipping_address / billing_address / address_line_1 / street / landmark
- vpa / upi_id / cardholder_name / card_last4 (if non-token)
- password / otp / api_secret / session_token (NEVER export or share)

--- DAY-0 TO DAY-60 RECONCILIATION CHECKLIST ---
[ ] Verify headers locally at https://bywaterfalls.github.io/security/#zero-pii
[ ] Freeze Day-0 baseline open tickets and auto-reimbursements
[ ] Confirm read-only CSVs contain zero consumer PII
[ ] Receive Order-ID/AWB claim file within 24-hour SLA
[ ] Submit approved claims directly inside your own seller/3PL/PG portals
[ ] Share Day-30 & Day-60 read-only settlement CSVs for Verified Cash Recovered tie-out
[ ] Receive Annex B-2 SHA-256 Certificate of Data Destruction on Day 45
`;
