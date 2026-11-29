export interface NavLink {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ValueProp {
  icon: 'search' | 'bot' | 'chart' | 'shield';
  title: string;
  description: string;
}

export type DomainCategory =
  | 'all'
  | 'supply-chain'
  | 'revenue-pricing'
  | 'risk-secops'
  | 'support-growth-hr';

export type DomainIconKey =
  | 'boxes'
  | 'truck'
  | 'trending'
  | 'tags'
  | 'cpu'
  | 'shieldAlert'
  | 'headset'
  | 'megaphone'
  | 'users'
  | 'serverCrash';

export interface BusinessDomain {
  id: string;
  number: string;
  title: string;
  category: Exclude<DomainCategory, 'all'>;
  categoryLabel: string;
  icon: DomainIconKey;
  gradient: string;
  shadowHover: string;
  tagStyle: string;
  waterVariant: '' | 'purple' | 'orange' | 'green' | 'blue' | 'red';
  summary: string;
  problem: string;
  mlDlSolution: string;
  techniques: string[];
  outcome: string;
}

export interface SolutionTier {
  id: 'report' | 'dashboard' | 'pipeline';
  name: string;
  price: string;
  priceNote: string;
  badge: string;
  tagline: string;
  highlighted?: boolean;
  gradient: string;
  features: string[];
  formOptionValue: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SocialHandle {
  platform: 'youtube' | 'linkedin' | 'instagram' | 'whatsapp' | 'email' | 'x';
  label: string;
  href: string;
  hoverClass: string;
  external?: boolean;
}

export const SITE_CONFIG = {
  companyName: 'Waterfalls',
  logoPath: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/Logo.png`,
  email: 'bywaterfalls.official@gmail.com',
  whatsappLabel: '+91 85006 95305',
  whatsappHref: 'https://wa.me/918500695305',
  location: 'Bengaluru, India',
  web3formsEndpoint: 'https://api.web3forms.com/submit',
  web3formsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? '',
};

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Domains', href: '#services' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_STATS: StatItem[] = [
  { value: '10', label: 'Core Business Domains' },
  { value: 'ML & DL', label: 'Production Architectures' },
  { value: 'End-to-End', label: 'Data to Deployment' },
  { value: '24/7', label: 'Dedicated Support' },
];

export const VALUE_PROPS: ValueProp[] = [
  {
    icon: 'search',
    title: 'Data-Driven Insights',
    description:
      'Turn raw enterprise telemetry, transactions, and logs into clear operational intelligence.',
  },
  {
    icon: 'bot',
    title: 'ML & Deep Learning',
    description:
      'Custom machine learning and deep neural architectures trained specifically on your business data.',
  },
  {
    icon: 'chart',
    title: 'Scalable Solutions',
    description:
      'Production-ready AI pipelines built to scale seamlessly from lean teams to multi-region enterprises.',
  },
  {
    icon: 'shield',
    title: 'Secure & Reliable',
    description:
      'Enterprise-grade governance, explainability, and resilient pipelines protecting sensitive business data.',
  },
];

export const DOMAIN_CATEGORIES: { id: DomainCategory; label: string }[] = [
  { id: 'all', label: 'All Domains (10)' },
  { id: 'supply-chain', label: 'Supply Chain & Assets' },
  { id: 'revenue-pricing', label: 'Revenue & Pricing' },
  { id: 'risk-secops', label: 'Risk, Credit & SecOps' },
  { id: 'support-growth-hr', label: 'Support, Marketing & HR' },
];

export const BUSINESS_DOMAINS: BusinessDomain[] = [
  {
    id: 'working-capital-inventory',
    number: '01',
    title: 'Working Capital & Inventory Mechanics',
    category: 'supply-chain',
    categoryLabel: 'Supply Chain & Assets',
    icon: 'boxes',
    gradient: 'from-accent to-cyan-400',
    shadowHover: 'hover:shadow-accent/10',
    tagStyle: 'bg-accent/10 text-accent',
    waterVariant: '',
    summary: 'Free trapped cash by balancing SKU availability, safety stock, and supplier lead-time volatility.',
    problem:
      'Excess safety stock locks up working capital while sudden SKU stockouts and erratic vendor lead times erode sales and cash conversion cycles.',
    mlDlSolution:
      'Temporal Fusion Transformers and gradient-boosted multi-echelon demand forecasting paired with dynamic reorder-point and vendor lead-time risk models.',
    techniques: ['Time-Series DL', 'Safety Stock ML', 'Lead-Time Prediction'],
    outcome: 'Leaner inventory holding costs with higher shelf availability',
  },
  {
    id: 'fulfillment-logistics-reverse',
    number: '02',
    title: 'Fulfillment, Logistics & Reverse Supply Chain',
    category: 'supply-chain',
    categoryLabel: 'Supply Chain & Assets',
    icon: 'truck',
    gradient: 'from-orange-500 to-amber-400',
    shadowHover: 'hover:shadow-orange-500/10',
    tagStyle: 'bg-orange-50 text-orange-600',
    waterVariant: 'orange',
    summary: 'Optimize last-mile routing, carrier allocation, and costly product returns end to end.',
    problem:
      'Fragmented fulfillment routing, missed delivery SLAs, rising freight spend, and expensive return-to-origin (RTO) and reverse-logistics leakage.',
    mlDlSolution:
      'Deep reinforcement learning for dynamic route and carrier optimization, real-time ETA prediction networks, and ML-based RTO and return disposition scoring.',
    techniques: ['Route Optimization RL', 'ETA Networks', 'RTO Scoring'],
    outcome: 'Lower freight expenditure and faster, predictable deliveries',
  },
  {
    id: 'revenue-operations-cltv',
    number: '03',
    title: 'Revenue Operations & Customer Lifetime Value (CLTV)',
    category: 'revenue-pricing',
    categoryLabel: 'Revenue & Pricing',
    icon: 'trending',
    gradient: 'from-purple-500 to-pink-500',
    shadowHover: 'hover:shadow-purple-500/10',
    tagStyle: 'bg-purple-50 text-purple-600',
    waterVariant: 'purple',
    summary: 'Forecast pipeline velocity, detect silent churn signals, and maximize long-term account value.',
    problem:
      'Siloed CRM signals, inaccurate revenue forecasts, unpredictable deal slippage, and late detection of customer churn across cohorts.',
    mlDlSolution:
      'Deep sequence and survival-analysis models for early churn warning, probabilistic CLTV modeling, and ML deal-propensity & expansion scoring.',
    techniques: ['Survival Analysis', 'CLTV Modeling', 'Churn Early-Warning'],
    outcome: 'Stronger net revenue retention and predictable pipeline forecasting',
  },
  {
    id: 'pricing-strategy-margin',
    number: '04',
    title: 'Pricing Strategy & Margin Compression',
    category: 'revenue-pricing',
    categoryLabel: 'Revenue & Pricing',
    icon: 'tags',
    gradient: 'from-green-500 to-emerald-400',
    shadowHover: 'hover:shadow-green-500/10',
    tagStyle: 'bg-green-50 text-green-600',
    waterVariant: 'green',
    summary: 'Protect gross margins with elasticity-aware dynamic pricing and smarter discounting.',
    problem:
      'Blanket discounting, rising input costs, and static price books that miss regional and segment willingness-to-pay signals.',
    mlDlSolution:
      'Causal ML and Bayesian price-elasticity estimation models powering dynamic markdowns, targeted quote guidance, and real-time margin guardrails.',
    techniques: ['Price Elasticity ML', 'Causal Inference', 'Dynamic Markdowns'],
    outcome: 'Higher realized gross margin without sacrificing conversion volume',
  },
  {
    id: 'asset-utilization-qa',
    number: '05',
    title: 'Asset Utilization & Quality Assurance',
    category: 'supply-chain',
    categoryLabel: 'Supply Chain & Assets',
    icon: 'cpu',
    gradient: 'from-blue-500 to-indigo-500',
    shadowHover: 'hover:shadow-blue-500/10',
    tagStyle: 'bg-blue-50 text-blue-600',
    waterVariant: 'blue',
    summary: 'Prevent unplanned downtime and catch microscopic defects automatically on the floor.',
    problem:
      'Unscheduled machine breakdowns, underutilized capital equipment, and manual QA bottlenecks letting defects reach customers.',
    mlDlSolution:
      'Computer vision defect detection (CNNs & Vision Transformers) combined with multivariate IoT anomaly detection and Remaining Useful Life (RUL) forecasting.',
    techniques: ['Computer Vision QA', 'Predictive Maintenance', 'Sensor Anomaly DL'],
    outcome: 'Higher OEE, reduced scrap, and proactive maintenance scheduling',
  },
  {
    id: 'financial-risk-credit-fraud',
    number: '06',
    title: 'Financial Risk, Credit & Fraud Operations',
    category: 'risk-secops',
    categoryLabel: 'Risk, Credit & SecOps',
    icon: 'shieldAlert',
    gradient: 'from-red-500 to-rose-400',
    shadowHover: 'hover:shadow-red-500/10',
    tagStyle: 'bg-red-50 text-red-600',
    waterVariant: 'red',
    summary: 'Stop evolving fraud rings in milliseconds while sharpening credit underwriting accuracy.',
    problem:
      'Sophisticated payment/identity fraud, high false-positive declines blocking legitimate revenue, and slow rule-based credit underwriting.',
    mlDlSolution:
      'Graph Neural Networks (GNNs) for fraud-ring detection, real-time autoencoder anomaly scoring on transaction streams, and explainable ML credit-risk models.',
    techniques: ['Graph Neural Nets', 'Transaction Anomaly DL', 'Credit Scoring ML'],
    outcome: 'Rapid fraud containment with fewer false declines and better credit decisions',
  },
  {
    id: 'customer-support-service',
    number: '07',
    title: 'Customer Support & Service Delivery',
    category: 'support-growth-hr',
    categoryLabel: 'Support, Marketing & HR',
    icon: 'headset',
    gradient: 'from-accent to-teal-400',
    shadowHover: 'hover:shadow-accent/10',
    tagStyle: 'bg-accent/10 text-accent',
    waterVariant: '',
    summary: 'Automate ticket triage, empower agents with AI copilots, and eliminate SLA breaches.',
    problem:
      'Overwhelmed support queues, slow manual ticket routing, missed SLAs, and limited visibility into recurring customer pain points.',
    mlDlSolution:
      'Transformer NLP intent & urgency routing, retrieval-augmented AI support assistants, SLA breach prediction, and automated voice/text sentiment mining.',
    techniques: ['NLP Ticket Routing', 'RAG Copilots', 'SLA Risk Forecasting'],
    outcome: 'Faster first-response times, lower ticket backlog, and higher CSAT',
  },
  {
    id: 'marketing-mix-acquisition',
    number: '08',
    title: 'Marketing Mix & Top-of-Funnel Acquisition',
    category: 'support-growth-hr',
    categoryLabel: 'Support, Marketing & HR',
    icon: 'megaphone',
    gradient: 'from-purple-500 to-indigo-500',
    shadowHover: 'hover:shadow-purple-500/10',
    tagStyle: 'bg-purple-50 text-purple-600',
    waterVariant: 'purple',
    summary: 'Allocate ad budgets scientifically and acquire higher-intent cohorts at lower CAC.',
    problem:
      'Rising customer acquisition costs, opaque multi-channel attribution, and wasted ad spend on low-converting or non-incremental audiences.',
    mlDlSolution:
      'Bayesian Marketing Mix Modeling (MMM), Shapley multi-touch attribution, and deep uplift/lookalike modeling targeting high-LTV acquisition segments.',
    techniques: ['Marketing Mix ML', 'Uplift Modeling', 'Attribution AI'],
    outcome: 'Measurably higher ROAS and smarter channel budget allocation',
  },
  {
    id: 'hr-workforce-optimization',
    number: '09',
    title: 'Human Resources, Workforce & Labor Optimization',
    category: 'support-growth-hr',
    categoryLabel: 'Support, Marketing & HR',
    icon: 'users',
    gradient: 'from-orange-500 to-rose-400',
    shadowHover: 'hover:shadow-orange-500/10',
    tagStyle: 'bg-orange-50 text-orange-600',
    waterVariant: 'orange',
    summary: 'Anticipate attrition early, align shift staffing to demand, and accelerate talent matching.',
    problem:
      'Unexpected attrition spikes, costly overstaffing or understaffing across shifts, and slow manual screening across large applicant pools.',
    mlDlSolution:
      'Explainable attrition-risk models, ML labor-demand forecasting for optimal shift rostering, and semantic NLP skill-matching pipelines.',
    techniques: ['Attrition Risk ML', 'Shift Forecasting', 'Skill-Match NLP'],
    outcome: 'Improved workforce retention and balanced labor utilization',
  },
  {
    id: 'it-ops-cybersecurity-secops',
    number: '10',
    title: 'IT Operations & Cybersecurity (SecOps)',
    category: 'risk-secops',
    categoryLabel: 'Risk, Credit & SecOps',
    icon: 'serverCrash',
    gradient: 'from-blue-600 to-cyan-500',
    shadowHover: 'hover:shadow-blue-500/10',
    tagStyle: 'bg-blue-50 text-blue-600',
    waterVariant: 'blue',
    summary: 'Cut through SIEM alert fatigue, correlate outages, and detect threats before impact.',
    problem:
      'High-volume SIEM alert fatigue, slow manual incident root-cause triage, and zero-day or insider anomalies hiding inside distributed telemetry.',
    mlDlSolution:
      'Deep sequence models for AIOps log correlation and root-cause clustering, User & Entity Behavior Analytics (UEBA), and real-time network threat detection.',
    techniques: ['AIOps Correlation', 'UEBA Deep Learning', 'Threat Anomaly ML'],
    outcome: 'Reduced mean time to detect (MTTD) and faster incident containment',
  },
];

export const INDUSTRY_OPTIONS: SelectOption[] = [
  { value: 'retail', label: 'Retail & E-Commerce' },
  { value: 'manufacturing', label: 'Manufacturing & Industrial' },
  { value: 'logistics', label: 'Logistics & Supply Chain' },
  { value: 'finance', label: 'Finance, Banking & Insurance' },
  { value: 'healthcare', label: 'Healthcare & Life Sciences' },
  { value: 'saas-tech', label: 'SaaS & Technology' },
  { value: 'consumer-services', label: 'Hospitality & Consumer Services' },
  { value: 'other', label: 'Other' },
];

export const TIMELINE_OPTIONS: SelectOption[] = [
  { value: 'lt1', label: 'Less than 1 month' },
  { value: '1-3', label: '1 – 3 months' },
  { value: '3-6', label: '3 – 6 months' },
  { value: '6+', label: '6+ months' },
];

export const SOLUTION_TIERS: SolutionTier[] = [
  {
    id: 'report',
    name: 'Report',
    price: '₹20,000',
    priceNote: 'Fixed one-time diagnostic',
    badge: 'Diagnostic & Insights',
    tagline:
      'Deep-dive ML & DL analysis of your business data with quantified findings and an actionable roadmap.',
    gradient: 'from-accent to-cyan-400',
    formOptionValue: 'Report — ₹20,000',
    features: [
      'Data quality & anomaly audit',
      'ML / DL pattern & root-cause analysis',
      'Quantified ROI & bottleneck breakdown',
      'Executive PDF report & walkthrough',
    ],
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    price: '₹60,000',
    priceNote: 'Interactive KPI & ML workspace',
    badge: 'Most Popular',
    highlighted: true,
    tagline:
      'Interactive analytics & predictive intelligence workspace tailored to your operational and executive KPIs.',
    gradient: 'from-primary to-accent',
    formOptionValue: 'Dashboard — ₹60,000',
    features: [
      'Custom ML forecasts & KPI scoring',
      'Interactive drill-downs across segments',
      'Automated refresh on scheduled data',
      'Executive & operations-ready views',
    ],
  },
  {
    id: 'pipeline',
    name: 'Pipeline',
    price: '₹1,00,000+',
    priceNote: '₹1 Lakh+ · Production AI scale',
    badge: 'End-to-End AI',
    tagline:
      'Fully automated ML & Deep Learning pipelines deployed and integrated directly into your business workflows.',
    gradient: 'from-purple-600 to-indigo-600',
    formOptionValue: 'Pipeline — ₹1,00,000+',
    features: [
      'Automated ingestion & feature pipelines',
      'Production batch or real-time inference',
      'Drift monitoring & retraining hooks',
      'Full deployment & team handoff',
    ],
  },
];

export const SOLUTION_FORMAT_OPTIONS: SelectOption[] = [
  { value: 'Report — ₹20,000', label: 'Report (₹20,000)' },
  { value: 'Dashboard — ₹60,000', label: 'Dashboard (₹60,000)' },
  { value: 'Pipeline — ₹1,00,000+', label: 'Pipeline (₹1 Lakh+)' },
  { value: 'Custom Enterprise Scope', label: 'Custom / Multi-Domain Scope' },
];

export const SOCIAL_HANDLES: SocialHandle[] = [
  {
    platform: 'youtube',
    label: 'YouTube',
    href: 'https://www.youtube.com/@bywaterfalls',
    hoverClass: 'hover:bg-red-600',
    external: true,
  },
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/bywaterfalls/',
    hoverClass: 'hover:bg-blue-700',
    external: true,
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    href: 'https://www.instagram.com/bywaterfalls/',
    hoverClass: 'hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500',
    external: true,
  },
  {
    platform: 'whatsapp',
    label: 'WhatsApp',
    href: 'https://wa.me/918500695305',
    hoverClass: 'hover:bg-green-600',
    external: true,
  },
  {
    platform: 'email',
    label: 'Email',
    href: 'mailto:bywaterfalls.official@gmail.com',
    hoverClass: 'hover:bg-accent',
    external: false,
  },
  {
    platform: 'x',
    label: 'X / Twitter',
    href: 'https://x.com/bywaterfalls',
    hoverClass: 'hover:bg-gray-700',
    external: true,
  },
];

export const FOOTER_QUICK_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Problem Domains', href: '#services' },
  { label: 'ML & DL Solutions', href: '#solutions' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_DOMAIN_LINKS: { label: string; href: string }[] = [
  { label: 'Working Capital & Inventory', href: '#solution-working-capital-inventory' },
  { label: 'Logistics & Reverse Supply Chain', href: '#solution-fulfillment-logistics-reverse' },
  { label: 'Revenue Ops & CLTV', href: '#solution-revenue-operations-cltv' },
  { label: 'Financial Risk & Fraud Ops', href: '#solution-financial-risk-credit-fraud' },
  { label: 'IT Ops & Cybersecurity (SecOps)', href: '#solution-it-ops-cybersecurity-secops' },
];
