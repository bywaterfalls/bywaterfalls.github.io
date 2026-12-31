'use client';

import { useMemo, useRef, useState } from 'react';
import { Lock, ShieldAlert, ShieldCheck, Upload } from 'lucide-react';

interface Preset {
  id: string;
  label: string;
  headers: string;
}

const PLATFORM_PRESETS: Preset[] = [
  {
    id: 'shopify',
    label: 'Shopify',
    headers:
      'order_id,sku,fulfillment_status,financial_status,subtotal,shipping_amount,total_tax,discount_code,customer_name,email,phone,shipping_address_street,billing_address_name',
  },
  {
    id: 'amazon',
    label: 'Amazon.in',
    headers:
      'order-id,settlement-id,sku,asin,transaction-type,amount-type,amount,posted-date,recipient-name,buyer-email,buyer-phone-number,ship-address-1,bill-postal-code',
  },
  {
    id: 'flipkart',
    label: 'Flipkart',
    headers:
      'order_item_id,order_id,fsn,sku,settlement_value,commission_fee,shipping_fee,spf_claim_status,customer_name,shipping_address,mobile_number,buyer_email',
  },
  {
    id: 'shiprocket',
    label: 'Shiprocket',
    headers:
      'order_id,awb_code,courier_name,charged_weight,applied_weight_amount,cod_amount,remittance_utr,shipment_status,consignee_name,consignee_phone,consignee_address,street_landmark',
  },
  {
    id: 'razorpay',
    label: 'Razorpay',
    headers:
      'payment_id,order_id,amount,fee,tax,method,status,settlement_id,settlement_utr,email,contact_mobile,vpa,cardholder_name',
  },
];

const STRIP_PATTERNS = [
  'name',
  'email',
  'phone',
  'mobile',
  'address',
  'street',
  'vpa',
  'cardholder',
  'consignee',
  'recipient',
  'contact',
  'upi',
  'password',
  'otp',
  'token',
  'secret',
  'api_key',
  'apikey',
  'aadhaar',
  'pan_number',
  'landmark',
  'postal',
];

function classifyHeader(raw: string): {
  header: string;
  strip: boolean;
  reason: string;
} {
  const cleaned = raw.trim().replace(/^["']|["']$/g, '');
  const normalized = cleaned.toLowerCase().replace(/[\s-]+/g, '_');

  // Keep order/SKU/product/channel/courier/company-level commercial identifiers
  const commercialSafe = [
    'courier_name',
    'channel_name',
    'brand_name',
    'store_name',
    'product_name',
    'item_name',
    'warehouse_name',
    'marketplace_name',
    'fc_name',
  ];
  if (commercialSafe.some((safe) => normalized === safe)) {
    return { header: cleaned, strip: false, reason: 'Non-PII commercial field' };
  }

  for (const pat of STRIP_PATTERNS) {
    if (normalized.includes(pat)) {
      return {
        header: cleaned,
        strip: true,
        reason: `Matches PII / credential pattern "${pat}"`,
      };
    }
  }

  return {
    header: cleaned,
    strip: false,
    reason: 'Commercial reconciliation attribute',
  };
}

function parseFirstRowHeaders(input: string): string[] {
  const firstLine = input
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .find((l) => l.length > 0);
  if (!firstLine) return [];

  const cols: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < firstLine.length; i += 1) {
    const ch = firstLine[i];
    if (ch === '"') {
      if (inQuotes && firstLine[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      if (current.trim()) cols.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) cols.push(current.trim());
  return cols;
}

export function CsvHeaderChecker() {
  const [selectedPreset, setSelectedPreset] = useState<string>('shopify');
  const [headerInput, setHeaderInput] = useState<string>(
    PLATFORM_PRESETS[0].headers
  );
  const [fileName, setFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const parsed = useMemo(() => {
    const cols = parseFirstRowHeaders(headerInput);
    const results = cols.map(classifyHeader);
    return {
      results,
      retainCount: results.filter((r) => !r.strip).length,
      stripCount: results.filter((r) => r.strip).length,
    };
  }, [headerInput]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Read ONLY the first 8KB locally to extract the header row; zero upload.
    const chunk = await file.slice(0, 8192).text();
    const firstLine = chunk
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .find((l) => l.length > 0);
    if (firstLine) {
      setSelectedPreset('custom');
      setHeaderInput(firstLine);
      setFileName(file.name);
    }
    e.target.value = '';
  };

  return (
    <div className="wf-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-wf-border bg-wf-surface-slate px-4 py-3 sm:px-6">
        <div>
          <h3 className="text-sm font-semibold text-wf-navy-900 sm:text-base">
            Interactive Local CSV Header Checker
          </h3>
          <p className="text-xs text-wf-ink-muted">
            Select a preset, paste a header row, or pick a local CSV file to
            verify Annex B-1 compliance before exporting.
          </p>
        </div>
        <span className="inline-flex items-start gap-1.5 rounded-lg border border-emerald-300 bg-[#ECFDF5] px-3 py-1.5 text-[11px] font-semibold leading-snug text-wf-emerald-text sm:items-center sm:rounded-full">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 sm:mt-0" aria-hidden="true" />
          <span>
            Parsed 100% locally in your browser; zero bytes are transmitted to
            Waterfalls servers.
          </span>
        </span>
      </div>

      <div className="space-y-5 p-4 sm:p-6">
        {/* Preset Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-wf-ink-muted">
            Platform Presets:
          </span>
          {PLATFORM_PRESETS.map((preset) => {
            const active = selectedPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setSelectedPreset(preset.id);
                  setHeaderInput(preset.headers);
                  setFileName(null);
                }}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-wf-navy-900 text-white'
                    : 'border border-wf-border bg-white text-wf-blue-text hover:bg-wf-surface-slate'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-wf-border bg-white px-3 py-1.5 text-xs font-semibold text-wf-navy-900 hover:bg-wf-surface-slate"
          >
            <Upload className="h-3.5 w-3.5 text-wf-blue-text" aria-hidden="true" />
            <span>Inspect Local CSV Header</span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Choose a local CSV file to inspect its header row offline"
          />
        </div>

        {/* Input Textarea */}
        <div>
          <label
            htmlFor="csv-header-input"
            className="mb-1.5 flex items-center justify-between text-xs font-semibold text-wf-navy-900"
          >
            <span>CSV Header Row (comma-separated)</span>
            {fileName && (
              <span className="font-mono text-[11px] font-normal text-wf-ink-muted">
                Loaded locally: {fileName}
              </span>
            )}
          </label>
          <textarea
            id="csv-header-input"
            rows={2}
            value={headerInput}
            onChange={(e) => {
              setSelectedPreset('custom');
              setHeaderInput(e.target.value);
            }}
            placeholder="order_id,sku,awb_code,amount,customer_name,email,phone"
            className="w-full rounded-lg border border-wf-border bg-wf-surface-slate/50 px-3 py-2 font-mono text-xs text-wf-navy-900 focus:border-wf-blue-text focus:bg-white focus:outline-none"
          />
        </div>

        {/* Summary Counters */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#ECFDF5] px-2.5 py-1 font-semibold text-wf-emerald-text wf-tabular">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            RETAIN: {parsed.retainCount}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md bg-[#FEF2F2] px-2.5 py-1 font-semibold text-wf-crimson-text wf-tabular">
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            STRIP BEFORE UPLOAD: {parsed.stripCount}
          </span>
        </div>

        {/* Column Classification Grid */}
        {parsed.results.length === 0 ? (
          <p className="rounded-lg border border-wf-border bg-wf-surface-slate p-4 text-xs text-wf-ink-muted">
            Paste a comma-separated CSV header row above or click a preset to
            classify columns.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {parsed.results.map((col, i) => (
              <div
                key={`${col.header}-${i}`}
                className={`flex items-start justify-between gap-2 rounded-lg border px-3 py-2.5 ${
                  col.strip
                    ? 'border-red-200 bg-[#FEF2F2]'
                    : 'border-emerald-200 bg-[#ECFDF5]'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs font-medium text-wf-navy-900">
                    {col.header}
                  </p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      col.strip ? 'text-wf-crimson-text' : 'text-wf-emerald-text'
                    }`}
                  >
                    {col.reason}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                    col.strip
                      ? 'bg-wf-crimson-alert text-white'
                      : 'bg-wf-emerald-text text-white'
                  }`}
                >
                  {col.strip ? 'STRIP BEFORE UPLOAD' : 'RETAIN'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
