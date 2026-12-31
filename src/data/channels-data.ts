export type ChannelCategoryKey =
  | 'all'
  | 'marketplaces'
  | 'quick-commerce'
  | 'd2c-3pl'
  | 'payment-gateways';

export interface ChannelRow {
  id: string;
  platformDisplay: string;
  platformCount: number;
  categories: Exclude<ChannelCategoryKey, 'all'>[];
  categoryBadge: string;
  urgency: 'urgent' | 'mid' | 'extended' | 'ongoing';
  headlineWindow: string;
  nuances: string;
  csvPrimitives: string;
}

export const CHANNEL_ROWS: ChannelRow[] = [
  {
    id: 'ajio',
    platformDisplay: 'AJIO',
    platformCount: 1,
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace',
    urgency: 'urgent',
    headlineWindow: '3 days (72 hrs)',
    nuances:
      '72-hour marketplace claim deadline; tampered/empty/wrong-return claims require 48-hour CCTV unboxing proof attached at filing.',
    csvPrimitives: 'order_id, return_awb, sku, claim_amt',
  },
  {
    id: 'delhivery',
    platformDisplay: 'Delhivery',
    platformCount: 1,
    categories: ['d2c-3pl'],
    categoryBadge: '3PL',
    urgency: 'urgent',
    headlineWindow: '3d damage / 7d wt / 30d lost',
    nuances:
      '3 days for transit damage claims; 7 days for dead vs. volumetric weight slab disputes; 30 days for lost shipment claims.',
    csvPrimitives: 'awb_code, billed_wt_g, cod_amt, remit_utr',
  },
  {
    id: 'meesho',
    platformDisplay: 'Meesho',
    platformCount: 1,
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace',
    urgency: 'urgent',
    headlineWindow: '7 days',
    nuances:
      '7-day dispute window from delivery/return receipt for wrong, damaged, missing, or unreturned customer/RTO orders.',
    csvPrimitives: 'sub_order_id, sku, settlement_amt, claim_type',
  },
  {
    id: 'shiprocket',
    platformDisplay: 'Shiprocket',
    platformCount: 1,
    categories: ['d2c-3pl'],
    categoryBadge: '3PL Aggregator',
    urgency: 'urgent',
    headlineWindow: '7 working days / 72h delivery',
    nuances:
      '7 working days to contest weight discrepancy charges with package-dimension photos; 72 hours post-delivery for damaged/shortage alerts.',
    csvPrimitives: 'order_id, awb_code, charged_wt, cod_utr',
  },
  {
    id: 'myntra',
    platformDisplay: 'Myntra (SPF v5.1)',
    platformCount: 1,
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace',
    urgency: 'urgent',
    headlineWindow: '7 days (cut from 14d)',
    nuances:
      'SPF v5.1 tightened filing deadline from 14 days down to 7 days. Requires clear unboxing evidence matching SKU and barcode.',
    csvPrimitives: 'seller_order_id, packet_id, spf_amt, status',
  },
  {
    id: 'nykaa',
    platformDisplay: 'Nykaa',
    platformCount: 1,
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace',
    urgency: 'urgent',
    headlineWindow: '7 working days / 48h watches',
    nuances:
      '7 working days standard claim window; watches/high-value categories enforce 48-hour reporting via email-only workflow.',
    csvPrimitives: 'order_id, sku, qty_short, credit_note_ref',
  },
  {
    id: 'xpressbees',
    platformDisplay: 'XpressBees',
    platformCount: 1,
    categories: ['d2c-3pl'],
    categoryBadge: '3PL',
    urgency: 'mid',
    headlineWindow: '10d B2B wt / 24–48h RTO',
    nuances:
      '10 days for B2B weight discrepancy escalations; strict 24–48 hour reporting window for tampered or damaged RTO receipts.',
    csvPrimitives: 'awb_no, declared_wt, billed_wt, rto_status',
  },
  {
    id: 'flipkart',
    platformDisplay: 'Flipkart (SPF)',
    platformCount: 1,
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace',
    urgency: 'mid',
    headlineWindow: '14 days / 7d reopen',
    nuances:
      '14-day Seller Protection Fund (SPF) claim window from return delivery; 7 days to reopen/appeal rejected claims with added evidence.',
    csvPrimitives: 'order_item_id, fsn, spf_status, settlement_val',
  },
  {
    id: 'amazon-safet',
    platformDisplay: 'Amazon.in (SAFE-T)',
    platformCount: 1,
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace',
    urgency: 'mid',
    headlineWindow: '15 cal days / 5 bus days appeal',
    nuances:
      '15 calendar days to file SAFE-T claims; 5 business days to appeal decisions. August 2025 policy excludes outer box damage.',
    csvPrimitives: 'order_id, safet_id, refund_amt, claim_date',
  },
  {
    id: 'amazon-fba',
    platformDisplay: 'Amazon.in (FBA)',
    platformCount: 0, // already counted in Amazon.in above (17 unique platforms total)
    categories: ['marketplaces'],
    categoryBadge: 'Marketplace (FBA)',
    urgency: 'extended',
    headlineWindow: '7d rem / 30d inb* / 60d fee',
    nuances:
      '7d removal-order claims; 30d missing inbound eff. 23 Sep 2026 (*mandatory 14d wait after delivery); 60d fee, weight & warehouse loss. Note: 90d is US only.',
    csvPrimitives: 'shipment_id, fnsku, fee_tier, reimb_amt',
  },
  {
    id: 'quick-commerce',
    platformDisplay: 'Blinkit, Zepto & Swiggy Instamart',
    platformCount: 3,
    categories: ['quick-commerce'],
    categoryBadge: 'Quick Commerce (3)',
    urgency: 'extended',
    headlineWindow: 'T+7 to T+14 & Short-GRN / JBP',
    nuances:
      'Reconcile PO vs. GRN short receipts, fill-rate penalties, visibility/JBP debit notes, and RTV variances prior to monthly cycle closure (up to 45d on Blinkit).',
    csvPrimitives: 'po_number, grn_qty, debit_note_id, utr_ref',
  },
  {
    id: 'd2c-pg',
    platformDisplay: 'Shopify + Razorpay, Cashfree, PayU & Stripe',
    platformCount: 5,
    categories: ['d2c-3pl', 'payment-gateways'],
    categoryBadge: 'D2C (1) + Gateways (4)',
    urgency: 'ongoing',
    headlineWindow: 'T+3 chargeback & MDR drift',
    nuances:
      'Shopify order-to-payment tie-out across Razorpay, Cashfree, PayU, and Stripe: T+3 chargeback evidence deadlines, contracted vs. billed MDR drift, duplicate settlements, and GST/TDS mismatches.',
    csvPrimitives: 'order_id, payment_id, mdr_bps, settlement_utr',
  },
];

export const CHANNEL_FILTER_TABS: Array<{
  key: ChannelCategoryKey;
  label: string;
}> = [
  { key: 'all', label: 'All 17' },
  { key: 'marketplaces', label: 'Marketplaces (6)' },
  { key: 'quick-commerce', label: 'Quick Commerce (3)' },
  { key: 'd2c-3pl', label: 'D2C & 3PLs (4)' },
  { key: 'payment-gateways', label: 'Payment Gateways (4)' },
];
