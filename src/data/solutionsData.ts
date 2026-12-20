import heroAiStudioImg from '../assets/images/hero_ai_studio_1797760970947.jpg';
import solutionDubbingImg from '../assets/images/solution_dubbing_1797760971159.jpg';
import solutionCallCenterImg from '../assets/images/solution_call_center_1797760971578.jpg';
import solutionSalesAgentImg from '../assets/images/solution_sales_agent_1797760972498.jpg';
import solutionDocumentsImg from '../assets/images/solution_documents_1797760974179.jpg';

export type SolutionId = 'dubbing' | 'call-center' | 'sales-agent' | 'documents';

export interface SolutionItem {
  id: SolutionId;
  index: string;
  title: string;
  category: string;
  metric: string;
  summary: string;
  capabilities: string[];
  image: string;
  imageAlt: string;
  wide: boolean;
}

export const HERO_IMAGE = heroAiStudioImg;

export const OVERVIEW_METRICS = [
  {
    value: '42+',
    label: 'Dubbing languages',
    detail: 'With speaker voice retention',
  },
  {
    value: '100%',
    label: 'Calls SOP-audited',
    detail: 'Across training & live QA',
  },
  {
    value: '3.1x',
    label: 'Qualified meetings',
    detail: 'Booked across outbound queues',
  },
  {
    value: '99.4%',
    label: 'Field extraction accuracy',
    detail: 'On invoices, MSAs, and bills',
  },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    id: 'dubbing',
    index: '01.',
    title: 'Voice Dubbing & Localization',
    category: 'Audio & Media',
    metric: '42+ languages',
    summary:
      'Translate training libraries, product launches, and broadcast video while keeping each speaker’s natural cadence, timbre, and lip timing intact.',
    capabilities: [
      'Speaker-matched vocal synthesis',
      'Glossary & brand term lock',
      'Time-coded SRT & VTT export',
      'Multi-speaker track separation',
    ],
    image: solutionDubbingImg,
    imageAlt: 'Broadcast voice dubbing studio with condenser microphone and acoustic wood panels',
    wide: true,
  },
  {
    id: 'call-center',
    index: '02.',
    title: 'Call Center Solutions',
    category: 'Training & SOP Assessment',
    metric: '2 specialized modules',
    summary:
      'Two focused systems for contact centers: simulated roleplay environments for onboarding agents, and automated voice assessment that audits every recorded call against your SOPs and compliance rules.',
    capabilities: [
      'AI roleplay for agent training',
      '100% call SOP & rule auditing',
      'Timestamped violation flagging',
      'Automated coaching scorecards',
    ],
    image: solutionCallCenterImg,
    imageAlt: 'Modern customer operations workspace with frosted glass dividers and headset',
    wide: false,
  },
  {
    id: 'sales-agent',
    index: '03.',
    title: 'Autonomous Sales Agents',
    category: 'Revenue Operations',
    metric: 'Under 90s response',
    summary:
      'Engage inbound leads within seconds, run structured discovery over voice or email, answer product questions, and book qualified slots directly on rep calendars.',
    capabilities: [
      'Instant inbound lead follow-up',
      'BANT & MEDDIC qualification',
      'Direct calendar scheduling',
      'Bi-directional CRM sync',
    ],
    image: solutionSalesAgentImg,
    imageAlt: 'Sunlit executive meeting room with pale stone table and laptop',
    wide: false,
  },
  {
    id: 'documents',
    index: '04.',
    title: 'Document Processing Tools',
    category: 'Back-Office Automation',
    metric: 'Seconds per packet',
    summary:
      'Parse scanned PDFs, invoices, purchase orders, vendor contracts, and shipping manifests into validated tables and ERP-ready JSON or CSV exports.',
    capabilities: [
      'Handwriting & scan OCR',
      'Nested line-item extraction',
      'Cross-field variance checks',
      'ERP & webhook delivery',
    ],
    image: solutionDocumentsImg,
    imageAlt: 'Overhead studio photograph of neatly aligned business contracts, pen, and tablet',
    wide: true,
  },
];

/* ------------------ Interactive Preview Data ------------------ */

export interface DubbingSegment {
  time: string;
  startPct: number;
  endPct: number;
  text: string;
}

export interface DubbingLanguageOption {
  code: string;
  bcp47: string;
  label: string;
  segments: DubbingSegment[];
}

export interface DubbingClip {
  id: string;
  title: string;
  duration: string;
  speaker: string;
  sourceInfo: string;
  languages: Record<string, DubbingLanguageOption>;
}

export const DUBBING_CLIPS: DubbingClip[] = [
  {
    id: 'keynote',
    title: 'Product Launch Keynote',
    duration: '0:24',
    speaker: 'Clara Jensen, VP Product',
    sourceInfo: 'English master · 48 kHz WAV',
    languages: {
      es: {
        code: 'es',
        bcp47: 'es-ES',
        label: 'Spanish',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Hoy presentamos la versión regional de nuestra plataforma de operaciones.',
          },
          {
            time: '0:08',
            startPct: 34,
            endPct: 68,
            text: 'Cada equipo puede publicar en su idioma sin volver a grabar en estudio.',
          },
          {
            time: '0:16',
            startPct: 68,
            endPct: 100,
            text: 'Conservamos el tono original del orador y la sincronización exacta.',
          },
        ],
      },
      ja: {
        code: 'ja',
        bcp47: 'ja-JP',
        label: 'Japanese',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: '本日は、業務プラットフォームの地域対応版をご案内いたします。',
          },
          {
            time: '0:08',
            startPct: 34,
            endPct: 68,
            text: 'スタジオでの再収録なしに、すべての拠点で現地語の展開が可能です。',
          },
          {
            time: '0:16',
            startPct: 68,
            endPct: 100,
            text: '話者本来の声質と自然な間をそのまま維持してお届けします。',
          },
        ],
      },
      de: {
        code: 'de',
        bcp47: 'de-DE',
        label: 'German',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Heute stellen wir die regionale Ausgabe unserer Betriebsplattform vor.',
          },
          {
            time: '0:08',
            startPct: 34,
            endPct: 68,
            text: 'Jedes Team veröffentlicht Inhalte in seiner Sprache ohne neue Studioaufnahme.',
          },
          {
            time: '0:16',
            startPct: 68,
            endPct: 100,
            text: 'Tonfall und Sprechtempo bleiben präzise auf das Original abgestimmt.',
          },
        ],
      },
      fr: {
        code: 'fr',
        bcp47: 'fr-FR',
        label: 'French',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Nous lançons aujourd’hui l’édition régionale de notre plateforme opérationnelle.',
          },
          {
            time: '0:08',
            startPct: 34,
            endPct: 68,
            text: 'Chaque équipe publie dans sa langue sans nouvelle session en studio.',
          },
          {
            time: '0:16',
            startPct: 68,
            endPct: 100,
            text: 'Le timbre vocal d’origine et la cadence restent parfaitement préservés.',
          },
        ],
      },
      en: {
        code: 'en',
        bcp47: 'en-US',
        label: 'English (Source)',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Today we are introducing the regional release of our operations platform.',
          },
          {
            time: '0:08',
            startPct: 34,
            endPct: 68,
            text: 'Every team can publish in its local language without booking another studio session.',
          },
          {
            time: '0:16',
            startPct: 68,
            endPct: 100,
            text: 'We preserve the original speaker timbre and exact lip timing throughout.',
          },
        ],
      },
    },
  },
  {
    id: 'training',
    title: 'Safety Onboarding Module',
    duration: '0:21',
    speaker: 'Tomasz Nowak, Field Director',
    sourceInfo: 'English master · 24 fps MP4',
    languages: {
      es: {
        code: 'es',
        bcp47: 'es-ES',
        label: 'Spanish',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Antes de ingresar al almacén, verifique que la válvula principal esté cerrada.',
          },
          {
            time: '0:07',
            startPct: 34,
            endPct: 68,
            text: 'Registre la presión inicial en la tableta antes de iniciar la inspección.',
          },
          {
            time: '0:14',
            startPct: 68,
            endPct: 100,
            text: 'Ante cualquier lectura anómala, notifique al supervisor de turno.',
          },
        ],
      },
      ja: {
        code: 'ja',
        bcp47: 'ja-JP',
        label: 'Japanese',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: '倉庫に入る前に、メインバルブが閉じていることを必ず確認してください。',
          },
          {
            time: '0:07',
            startPct: 34,
            endPct: 68,
            text: '点検を開始する前に、初期圧力をタブレットへ記録します。',
          },
          {
            time: '0:14',
            startPct: 68,
            endPct: 100,
            text: '異常値が表示された場合は、直ちに当直の責任者へ報告してください。',
          },
        ],
      },
      de: {
        code: 'de',
        bcp47: 'de-DE',
        label: 'German',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Prüfen Sie vor dem Betreten der Halle, ob das Hauptventil geschlossen ist.',
          },
          {
            time: '0:07',
            startPct: 34,
            endPct: 68,
            text: 'Erfassen Sie den Ausgangsdruck auf dem Tablet vor Beginn der Kontrolle.',
          },
          {
            time: '0:14',
            startPct: 68,
            endPct: 100,
            text: 'Melden Sie abweichende Messwerte umgehend der Schichtleitung.',
          },
        ],
      },
      fr: {
        code: 'fr',
        bcp47: 'fr-FR',
        label: 'French',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Avant d’entrer dans l’entrepôt, vérifiez que la vanne principale est fermée.',
          },
          {
            time: '0:07',
            startPct: 34,
            endPct: 68,
            text: 'Notez la pression initiale sur la tablette avant toute inspection.',
          },
          {
            time: '0:14',
            startPct: 68,
            endPct: 100,
            text: 'En cas de lecture inhabituelle, prévenez immédiatement le chef d’équipe.',
          },
        ],
      },
      en: {
        code: 'en',
        bcp47: 'en-US',
        label: 'English (Source)',
        segments: [
          {
            time: '0:00',
            startPct: 0,
            endPct: 34,
            text: 'Before entering the warehouse bay, verify that the main shutoff valve is closed.',
          },
          {
            time: '0:07',
            startPct: 34,
            endPct: 68,
            text: 'Record the baseline pressure reading on your tablet prior to inspection.',
          },
          {
            time: '0:14',
            startPct: 68,
            endPct: 100,
            text: 'If any gauge falls outside tolerance, notify your shift supervisor right away.',
          },
        ],
      },
    },
  },
];

export interface SalesVertical {
  id: string;
  label: string;
  context: string;
  qualificationItems: { label: string; value: string }[];
  bookedSlot: string;
  phoneScript: string;
  emailSubject: string;
  emailBody: string;
  smsText: string;
}

export const SALES_VERTICALS: SalesVertical[] = [
  {
    id: 'logistics',
    label: 'Freight & Logistics',
    context: 'Inbound request · Freight automation',
    qualificationItems: [
      { label: 'Monthly packet volume', value: '4,200 bills of lading' },
      { label: 'Current bottleneck', value: 'Manual invoice keying (6 FTE)' },
      { label: 'ERP stack', value: 'NetSuite & CargoWise' },
      { label: 'Target rollout', value: 'Q1 pilot (1 region)' },
    ],
    bookedSlot: 'Thu, Dec 24 · 10:30 AM PST',
    phoneScript:
      'Hi {contact}, this is Maya from Illimite following up on the document automation inquiry from {company}. Most freight teams your size spend hours manually keying bills of lading into NetSuite. Are you free for two minutes so I can check your monthly packet volume and see if a quick pilot fits?',
    emailSubject: 'Following up on {company} document processing workflow',
    emailBody:
      'Hi {contact},\n\nThanks for reaching out about automating invoice and bill-of-lading intake at {company}. Based on teams moving 3,000+ monthly packets into NetSuite, we usually start with a two-week parallel sandbox on anonymized samples.\n\nI reserved Thu, Dec 24 at 10:30 AM PST on our solutions engineer calendar—reply here if another time works better.\n\nBest,\nMaya',
    smsText:
      'Hi {contact}, Maya at Illimite here. I just emailed two sandbox options for {company} and held Thu 10:30 AM PST for a quick walkthrough. Reply YES to confirm.',
  },
  {
    id: 'industrial',
    label: 'Industrial Supply',
    context: 'Outbound follow-up · After-hours desk',
    qualificationItems: [
      { label: 'Monthly call volume', value: '9,800 dealer inquiries' },
      { label: 'Missed call rate', value: '24% after 5:00 PM local' },
      { label: 'CRM stack', value: 'Salesforce Service Cloud' },
      { label: 'Decision timeline', value: 'Vendor shortlist in 30 days' },
    ],
    bookedSlot: 'Mon, Dec 28 · 09:00 AM EST',
    phoneScript:
      'Hi {contact}, Maya calling from Illimite. I noticed {company} distributes across three time zones, and distributors we work with often lose dealer quote requests after 5:00 PM. Could I send over a short recording showing how our voice desk handles part lookups and books rep callbacks automatically?',
    emailSubject: 'Capturing after-hours dealer calls for {company}',
    emailBody:
      'Hi {contact},\n\nWhen regional distributors cover multiple time zones, late-day part lookup and quote calls routinely roll to voicemail. Our call desk answers with live inventory context and writes structured callback tasks straight into Salesforce.\n\nWould Mon, Dec 28 at 9:00 AM EST work for a 15-minute live walkthrough for {company}?\n\nBest,\nMaya',
    smsText:
      'Hi {contact}, Maya from Illimite. Following up on capturing after-hours dealer calls for {company}. Want me to send a 60-second audio sample?',
  },
  {
    id: 'media',
    label: 'Enterprise Media',
    context: 'Outbound sequence · Global dubbing',
    qualificationItems: [
      { label: 'Content backlog', value: '180 training & product videos' },
      { label: 'Target languages', value: 'Spanish, German, Japanese, French' },
      { label: 'Approval workflow', value: 'Regional marketing review' },
      { label: 'Launch deadline', value: 'Next product release cycle' },
    ],
    bookedSlot: 'Mon, Dec 28 · 11:00 AM GMT',
    phoneScript:
      'Hi {contact}, Maya at Illimite. Reaching out because {company} publishes frequent product updates across international teams. We help media groups dub English masters into four or more languages in a single afternoon while preserving each speaker’s original tone. Would you be open to testing one two-minute clip at no cost?',
    emailSubject: 'Sample multilingual dub for {company} video library',
    emailBody:
      'Hi {contact},\n\nRe-recording product and onboarding videos across regional studios slows every launch window. If you share one short English clip from {company}, we will return Spanish, German, and Japanese versions with synced subtitles within 24 hours.\n\nI penciled in Mon, Dec 28 at 11:00 AM GMT to review the test files together.\n\nBest,\nMaya',
    smsText:
      'Hi {contact}, Maya from Illimite. Happy to run a free 2-minute sample dub in ES/DE/JA for {company}. Should I send the upload link?',
  },
];

export interface DocumentField {
  key: string;
  label: string;
  value: string;
  confidence: string;
}

export interface DocumentSample {
  id: string;
  title: string;
  type: string;
  pages: string;
  processingTime: string;
  sourceHeader: string;
  sourceRef: string;
  sourceDate: string;
  sourceParty: string;
  sourceLines: { desc: string; meta: string; amount: string }[];
  sourceTotal: string;
  fields: DocumentField[];
}

export const DOCUMENT_SAMPLES: DocumentSample[] = [
  {
    id: 'invoice',
    title: 'Commercial Invoice',
    type: 'Accounts Payable PDF',
    pages: '2 pages · Scanned',
    processingTime: '1.8 s',
    sourceHeader: 'HARBORVIEW PACKAGING LTD.',
    sourceRef: 'INV-2026-88412',
    sourceDate: '14 Dec 2026',
    sourceParty: 'Bill to: Keller Industrial Supply',
    sourceLines: [
      { desc: 'Corrugated export cartons (200x)', meta: 'SKU CV-440', amount: '$3,400.00' },
      { desc: 'Moisture-barrier pallet wrap (40 rolls)', meta: 'SKU MB-12', amount: '$1,120.00' },
      { desc: 'Cross-dock freight surcharge', meta: 'Zone 4', amount: '$380.00' },
    ],
    sourceTotal: '$4,900.00',
    fields: [
      { key: 'vendor_name', label: 'Vendor name', value: 'Harborview Packaging Ltd.', confidence: '99.8%' },
      { key: 'invoice_number', label: 'Invoice number', value: 'INV-2026-88412', confidence: '99.9%' },
      { key: 'invoice_date', label: 'Invoice date', value: '2026-12-14', confidence: '99.6%' },
      { key: 'payment_terms', label: 'Payment terms', value: 'Net 30', confidence: '98.7%' },
      { key: 'po_reference', label: 'PO reference', value: 'PO-71904', confidence: '99.4%' },
      { key: 'subtotal_usd', label: 'Subtotal', value: '4520.00', confidence: '99.5%' },
      { key: 'freight_usd', label: 'Freight charge', value: '380.00', confidence: '99.2%' },
      { key: 'total_usd', label: 'Total due (USD)', value: '4900.00', confidence: '99.9%' },
    ],
  },
  {
    id: 'msa',
    title: 'Vendor MSA Clause Sheet',
    type: 'Legal Contract PDF',
    pages: '18 pages · Digital',
    processingTime: '3.2 s',
    sourceHeader: 'MASTER SERVICES AGREEMENT',
    sourceRef: 'MSA-EMEA-2026-19',
    sourceDate: '02 Dec 2026',
    sourceParty: 'Counterparty: Nordik Logistics AB',
    sourceLines: [
      { desc: 'Section 4.2 — Initial contract term', meta: 'Auto-renews annually', amount: '24 months' },
      { desc: 'Section 6.1 — Termination notice window', meta: 'Written notice', amount: '60 days' },
      { desc: 'Section 9.3 — Aggregate liability cap', meta: 'Fees paid trailing 12m', amount: '1x ACV' },
    ],
    sourceTotal: 'Governing law: England & Wales',
    fields: [
      { key: 'agreement_id', label: 'Agreement ID', value: 'MSA-EMEA-2026-19', confidence: '99.7%' },
      { key: 'counterparty', label: 'Counterparty', value: 'Nordik Logistics AB', confidence: '99.6%' },
      { key: 'effective_date', label: 'Effective date', value: '2026-12-02', confidence: '99.4%' },
      { key: 'term_months', label: 'Initial term', value: '24 months', confidence: '99.1%' },
      { key: 'renewal_type', label: 'Renewal', value: 'Auto-renew (annual)', confidence: '98.8%' },
      { key: 'notice_period', label: 'Notice window', value: '60 days prior', confidence: '99.3%' },
      { key: 'liability_cap', label: 'Liability cap', value: '12 months fees', confidence: '98.5%' },
      { key: 'governing_law', label: 'Governing law', value: 'England & Wales', confidence: '99.7%' },
    ],
  },
  {
    id: 'bol',
    title: 'Freight Bill of Lading',
    type: 'Logistics Scan JPG',
    pages: '1 page · Mobile photo',
    processingTime: '1.4 s',
    sourceHeader: 'PACIFIC INTERMODAL FREIGHT',
    sourceRef: 'BOL-604918',
    sourceDate: '19 Dec 2026',
    sourceParty: 'Consignee: Alderwood Medical Depot',
    sourceLines: [
      { desc: 'Origin terminal: Port of Tacoma, WA', meta: 'Container MSKU-481209', amount: 'Seal #8841' },
      { desc: 'Palletized medical disposables (14 pallets)', meta: 'Class 70', amount: '6,420 kg' },
      { desc: 'Temperature band: Ambient controlled', meta: '15–25 °C', amount: 'Verified' },
    ],
    sourceTotal: 'ETA: 22 Dec 2026 · Chicago Hub',
    fields: [
      { key: 'bol_number', label: 'BOL number', value: 'BOL-604918', confidence: '99.5%' },
      { key: 'carrier_name', label: 'Carrier', value: 'Pacific Intermodal Freight', confidence: '99.3%' },
      { key: 'container_id', label: 'Container ID', value: 'MSKU-481209', confidence: '99.6%' },
      { key: 'origin_port', label: 'Origin terminal', value: 'Port of Tacoma, WA', confidence: '99.2%' },
      { key: 'destination_hub', label: 'Destination', value: 'Chicago Hub, IL', confidence: '99.4%' },
      { key: 'pallet_count', label: 'Pallet count', value: '14', confidence: '99.8%' },
      { key: 'gross_weight_kg', label: 'Gross weight (kg)', value: '6420', confidence: '99.1%' },
      { key: 'eta_date', label: 'Estimated arrival', value: '2026-12-22', confidence: '98.9%' },
    ],
  },
];

/* ------------------ Case Studies ------------------ */

export interface CaseStudy {
  id: string;
  company: string;
  industry: string;
  solutionUsed: string;
  headlineMetric: string;
  timeframe: string;
  challenge: string;
  outcome: string;
  quote: string;
  author: string;
  role: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'northstar',
    company: 'Northstar Freight',
    industry: 'Logistics & Supply Chain',
    solutionUsed: 'Document Processing · Call Center',
    headlineMetric: '68% faster',
    timeframe: 'Invoice & BOL clearing within 90 days',
    challenge:
      'Dispatchers and AP clerks were manually re-keying 18,000 scanned carrier bills and taking repetitive window-change calls across six regional depots.',
    outcome:
      'Automated extraction cut manual entry to exception-only review, while Voice & SOP Assessment audited 100% of dispatcher calls against escalation rules and shortened new-hire ramp time.',
    quote:
      'We cut our invoice backlog in the first month and our supervisors finally review every policy-sensitive call instead of sampling two percent.',
    author: 'Hannah Lindholm',
    role: 'VP of Operations, Northstar Freight',
  },
  {
    id: 'redwood',
    company: 'Redwood Media Group',
    industry: 'Publishing & Training',
    solutionUsed: 'Voice Dubbing & Localization',
    headlineMetric: '14 markets',
    timeframe: 'Launched simultaneously in 6 weeks',
    challenge:
      'Regional teams waited up to seven weeks for external voice-over studios to localize English product releases and compliance courses.',
    outcome:
      'Glossaries locked product terminology across every market, producing broadcast-ready audio tracks and verified subtitles in under 24 hours per release.',
    quote:
      'Our German and Japanese teams now ship on launch day with the same presenter voice, not a flat readout arriving a month after the keynote.',
    author: 'David Okafor',
    role: 'Head of Distribution, Redwood Media Group',
  },
  {
    id: 'keller',
    company: 'Keller Industrial Supply',
    industry: 'B2B Distribution',
    solutionUsed: 'Autonomous Sales Agents',
    headlineMetric: '+142%',
    timeframe: 'Qualified inbound demos in Q1',
    challenge:
      'Nearly one in four after-hours dealer inquiries reached voicemail, and sales reps averaged 14 hours before returning first contact.',
    outcome:
      'Illimite sales agents responded within 90 seconds across voice and email, screened account volume and ERP fit, and booked qualified demos directly into rep calendars.',
    quote:
      'Reps walk in every morning to a clean queue of pre-qualified dealer meetings instead of spending half their day playing phone tag.',
    author: 'Martin Keller',
    role: 'Commercial Director, Keller Industrial Supply',
  },
];

/* ------------------ Deployment Process ------------------ */

export interface ProcessStep {
  index: string;
  title: string;
  duration: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Workflow audit & scoping',
    duration: 'Week 1',
    description:
      'We review real call recordings, document packets, glossaries, or sales scripts with your operations leads and agree on concrete accuracy targets.',
  },
  {
    index: '02.',
    title: 'Private sandbox integration',
    duration: 'Weeks 2–3',
    description:
      'We connect a zero-retention test environment to your telephony, CRM, or ERP staging endpoints and run your historical samples side-by-side.',
  },
  {
    index: '03.',
    title: 'Guardrail & policy testing',
    duration: 'Week 4',
    description:
      'Teams stress-test escalation rules, pricing limits, regional pronunciation glossaries, and human approval checkpoints before any live traffic moves.',
  },
  {
    index: '04.',
    title: 'Production rollout & tuning',
    duration: 'Week 5+',
    description:
      'Gradual traffic ramp with daily QA digests, versioned prompt and glossary updates, and dedicated solutions engineering support.',
  },
];

/* ------------------ Extended Multi-Page Content ------------------ */

export interface SolutionDetailMeta {
  leadHeadline: string;
  overview: string;
  stats: { value: string; label: string }[];
  deliverables: string[];
  integrations: string[];
  securityNotes: string[];
  deploymentTime: string;
  primaryChannels: string;
  erpCrmFit: string;
  billingModel: string;
}

export const SOLUTION_DETAILS: Record<SolutionId, SolutionDetailMeta> = {
  dubbing: {
    leadHeadline: 'Localize every video release without re-booking studios',
    overview:
      'Upload English or regional master tracks, lock brand terminology inside a shared glossary, and generate natural-sounding dubbed audio paired with frame-accurate SRT and VTT captions.',
    stats: [
      { value: '42+', label: 'Supported languages' },
      { value: '< 24 h', label: 'Turnaround per 10-min clip' },
      { value: '48 kHz', label: 'Broadcast WAV export' },
    ],
    deliverables: [
      'Multi-speaker track diarization with original ambient audio preserved',
      'Custom pronunciation and product-term glossary enforcement',
      'Human-in-the-loop review editor for regional marketing sign-off',
      'Time-coded SRT, VTT, and burnt-in subtitle packages',
    ],
    integrations: ['Frame.io', 'Vimeo Enterprise', 'AWS S3', 'Google Cloud Storage', 'REST API'],
    securityNotes: [
      'Pre-release media stored in isolated single-tenant buckets',
      'Zero retention on third-party model endpoints',
      'Role-based approval links for regional reviewers',
    ],
    deploymentTime: '2–3 weeks',
    primaryChannels: 'MP4, WAV, SRT, VTT',
    erpCrmFit: 'CMS & MAM storage',
    billingModel: 'Per finished minute',
  },
  'call-center': {
    leadHeadline: 'Train agents faster and audit every call against your SOPs',
    overview:
      'Our Call Center practice includes two dedicated modules: an AI Agent Training simulator for onboarding and objection drills, and automated Voice & Call Assessment that checks 100% of recorded calls for SOP, script, and compliance adherence.',
    stats: [
      { value: '100%', label: 'Recorded calls assessed' },
      { value: '42% faster', label: 'New-hire ramp time' },
      { value: '2 modules', label: 'Training & SOP QA' },
    ],
    deliverables: [
      'Agent Training: realistic simulated callers across escalation and policy scenarios',
      'Agent Training: instant feedback on empathy, discovery, and exact resolution steps',
      'Voice Assessment: automated checks for disclosures, identity verification, and scripts',
      'Voice Assessment: timestamped rule violations with supervisor coaching summaries',
    ],
    integrations: ['Twilio', 'Amazon Connect', 'Genesys Cloud', 'Zendesk', 'Salesforce Service Cloud'],
    securityNotes: [
      'PCI-DSS redaction for card numbers during audio ingestion and playback',
      'Custom rulebooks synced directly from your internal SOP documentation',
      'Complete timestamped audit trail for regulatory and QA sign-off',
    ],
    deploymentTime: '3–5 weeks',
    primaryChannels: 'Roleplay voice, Recorded calls',
    erpCrmFit: 'Genesys, Zendesk, Salesforce',
    billingModel: 'Per seat (training) / per minute (QA)',
  },
  'sales-agent': {
    leadHeadline: 'Follow up with every inbound lead in under ninety seconds',
    overview:
      'Connect web forms, dealer portals, and inbound voicemails to an agent that runs calm discovery conversations over phone, email, and SMS, screens for account fit, and books verified meetings onto rep calendars.',
    stats: [
      { value: '< 90 s', label: 'Median first response' },
      { value: '3.1x', label: 'Booked discovery calls' },
      { value: '100%', label: 'CRM note hygiene' },
    ],
    deliverables: [
      'Instant outbound call or email trigger from form submissions',
      'Customizable BANT, MEDDIC, or distributor qualification rubrics',
      'Multi-touch follow-up cadences that stop automatically on reply',
      'Direct Google Calendar and Outlook availability scheduling',
    ],
    integrations: ['Salesforce', 'HubSpot', 'Google Calendar', 'Microsoft 365', 'Slack Alerts'],
    securityNotes: [
      'Opt-out, DNC, and regional quiet-hours rules enforced automatically',
      'Approved pricing and objection playbooks locked against drift',
      'Immediate human handoff for named strategic accounts',
    ],
    deploymentTime: '3–4 weeks',
    primaryChannels: 'Voice, Email, SMS',
    erpCrmFit: 'HubSpot, Salesforce',
    billingModel: 'Platform + qualified meeting',
  },
  documents: {
    leadHeadline: 'Turn scanned packets and contracts into validated data',
    overview:
      'Ingest multi-page PDFs, faxed bills of lading, mobile photos, and complex MSAs. Extract nested line items, run cross-field variance checks, and export clean records directly to your ERP or accounting ledger.',
    stats: [
      { value: '99.4%', label: 'Key-field accuracy' },
      { value: '1.8 s', label: 'Median invoice parse' },
      { value: '68%', label: 'Reduction in manual keying' },
    ],
    deliverables: [
      'High-accuracy OCR for skewed scans, tables, and handwritten notes',
      'Three-way PO, receipt, and invoice variance flagging',
      'Exception-only review queue with bounding-box source citations',
      'Automated JSON, CSV, webhook, and ERP line-item delivery',
    ],
    integrations: ['NetSuite', 'SAP S/4HANA', 'CargoWise', 'SharePoint', 'Email Intake'],
    securityNotes: [
      'Field-level encryption at rest and TLS 1.3 in transit',
      'Automated document retention purging after verified export',
      'Complete reviewer sign-off trail for financial audits',
    ],
    deploymentTime: '2–4 weeks',
    primaryChannels: 'PDF, Scan JPG/PNG, Email',
    erpCrmFit: 'NetSuite, SAP, CargoWise',
    billingModel: 'Per processed page',
  },
};

export interface CaseStudyExtended extends CaseStudy {
  solutionId: SolutionId;
  beforeAfter: { metric: string; before: string; after: string }[];
  stack: string;
}

export const CASE_STUDIES_EXTENDED: CaseStudyExtended[] = [
  {
    ...CASE_STUDIES[0],
    solutionId: 'documents',
    stack: 'NetSuite · Twilio SIP · Custom freight glossary',
    beforeAfter: [
      { metric: 'Packet processing time', before: '11 min / packet', after: '1.9 min (exception review)' },
      { metric: 'Reschedule call wait time', before: '8m 40s average', after: 'Instant answer (< 1s)' },
      { metric: 'Coordinator admin load', before: '6 FTE keying bills', after: '1.5 FTE reviewing flags' },
    ],
  },
  {
    ...CASE_STUDIES[1],
    solutionId: 'dubbing',
    stack: 'Frame.io · AWS S3 · 14-language brand glossary',
    beforeAfter: [
      { metric: 'Time to regional launch', before: '7 weeks post-release', after: 'Under 24 hours' },
      { metric: 'Cost per localized hour', before: '$4,200 studio avg', after: '$680 end-to-end' },
      { metric: 'Brand term errors', before: 'Manual QA catches', after: 'Glossary locked' },
    ],
  },
  {
    ...CASE_STUDIES[2],
    solutionId: 'sales-agent',
    stack: 'Salesforce Service Cloud · Outlook Calendar · SMS',
    beforeAfter: [
      { metric: 'Lead first response', before: '14 hours average', after: '78 seconds median' },
      { metric: 'After-hours missed calls', before: '24% voicemail drop', after: '0% unanswered' },
      { metric: 'Qualified Q1 demos', before: '118 per quarter', after: '286 per quarter' },
    ],
  },
];

export const COMPANY_PRINCIPLES = [
  {
    index: '01.',
    title: 'Measured against your own baselines',
    body: 'Before any workflow goes live, we run parallel shadow tests on historical calls, scripts, or documents so you see exact error rates against your current process.',
  },
  {
    index: '02.',
    title: 'Designed around human handoffs',
    body: 'Automation stops cleanly at policy boundaries. Dollar thresholds, upset callers, and low-confidence invoice fields always route to your team with full context.',
  },
  {
    index: '03.',
    title: 'Private by architecture',
    body: 'Client audio, sales transcripts, and financial PDFs are never pooled for model training. Deploy inside isolated regions across the US, EU, or APAC.',
  },
  {
    index: '04.',
    title: 'Built with operations teams',
    body: 'Every deployment is led by practicing solutions engineers who sit with dispatchers, AP clerks, and sales managers to refine real edge cases after launch.',
  },
];

export const LEADERSHIP_TEAM = [
  {
    name: 'Priya Subramanian',
    role: 'Co-Founder & Chief Executive',
    location: 'San Francisco',
    bio: 'Previously led applied speech infrastructure for enterprise contact centers across North America and Europe.',
  },
  {
    name: 'Henrik Solberg',
    role: 'Co-Founder & Head of Engineering',
    location: 'London',
    bio: 'Twelve years building document OCR pipelines, ERP integrations, and low-latency telephony systems.',
  },
  {
    name: 'Camila Duarte',
    role: 'VP of Solutions Delivery',
    location: 'San Francisco',
    bio: 'Oversees parallel sandbox pilots, security reviews, and rollout operations across logistics and media clients.',
  },
  {
    name: 'Kenji Takahashi',
    role: 'Director of Audio & Localization',
    location: 'Singapore',
    bio: 'Former broadcast post-production lead specializing in multilingual dubbing glossaries and voice QA.',
  },
];

export const OFFICES = [
  {
    city: 'San Francisco',
    region: 'Americas Headquarters',
    address: '548 Market Street, Suite 41200, San Francisco, CA',
    hours: 'Mon–Fri · 08:30–18:00 PST',
  },
  {
    city: 'London',
    region: 'EMEA Operations',
    address: '14 Devonshire Square, London EC2M 4YT',
    hours: 'Mon–Fri · 09:00–17:30 GMT',
  },
  {
    city: 'Singapore',
    region: 'APAC Delivery',
    address: '18 Robinson Road, Level 14, Singapore 048547',
    hours: 'Mon–Fri · 09:00–18:00 SGT',
  },
];

export const CONTACT_FAQS = [
  {
    question: 'Do you train shared models on our calls or documents?',
    answer:
      'No. All client audio, transcripts, customer records, and financial documents are processed under zero-training-retention agreements in isolated storage.',
  },
  {
    question: 'Can we start with just one solution before expanding?',
    answer:
      'Yes. Most clients launch a single narrow scope—such as invoice extraction or after-hours call routing—in a two-to-four week sandbox before adding other workflows.',
  },
  {
    question: 'How do you handle pricing?',
    answer:
      'Pricing scales with concrete usage units: finished audio minutes for dubbing, connected minutes for call centers, qualified meetings for sales agents, and processed pages for documents.',
  },
  {
    question: 'Which telephony, CRM, and ERP platforms do you connect with?',
    answer:
      'We integrate natively with Twilio, Amazon Connect, Genesys, Salesforce, HubSpot, Zendesk, NetSuite, SAP, CargoWise, Frame.io, and custom REST/webhook endpoints.',
  },
];

/* ------------------ Call Center Dual Tracks ------------------ */

export interface CallCenterSubSolution {
  id: 'training' | 'assessment';
  index: string;
  title: string;
  audience: string;
  metric: string;
  description: string;
  bullets: string[];
}

export const CALL_CENTER_SUB_SOLUTIONS: CallCenterSubSolution[] = [
  {
    id: 'training',
    index: '02.A',
    title: 'Agent Training Simulator',
    audience: 'Onboarding & Enablement Leads',
    metric: '42% faster ramp time',
    description:
      'Let new hires and tenured agents practice high-friction customer calls with simulated voice callers before handling live queues. Score empathy, objection handling, and SOP adherence after every drill.',
    bullets: [
      'Scenario libraries for refunds, upset callers, and policy exceptions',
      'Adjustable caller tone and difficulty levels per cohort',
      'Instant post-call critique with suggested phrasing improvements',
      'Readiness tracking before clearing trainees for live queues',
    ],
  },
  {
    id: 'assessment',
    index: '02.B',
    title: 'Voice & Call Assessment (SOP QA)',
    audience: 'QA Managers & Compliance Teams',
    metric: '100% of calls reviewed',
    description:
      'Audit every recorded or live support call against your exact Standard Operating Procedures, mandatory disclosures, identity verification steps, and prohibited promise rules—replacing manual 2% call sampling.',
    bullets: [
      'Rule-by-rule verification for greetings, KYC, and disclaimers',
      'Exact timestamped citations for every passed or flagged rule',
      'Detects missed escalations, unapproved discounts, and silence gaps',
      'Automated supervisor coaching notes exported to QA dashboards',
    ],
  },
];

export interface TrainingOption {
  id: string;
  label: string;
  reply: string;
  result: 'Strong' | 'Needs polish' | 'Policy issue';
  sopStatus: string;
  feedback: string;
  betterPhrase: string;
}

export interface AgentTrainingScenario {
  id: string;
  title: string;
  difficulty: string;
  persona: string;
  goal: string;
  customerPrompt: string;
  options: TrainingOption[];
}

export const AGENT_TRAINING_SCENARIOS: AgentTrainingScenario[] = [
  {
    id: 'billing-upset',
    title: 'Duplicate Charge Dispute',
    difficulty: 'Escalated',
    persona: 'Frustrated SMB account owner',
    goal: 'Acknowledge urgency, verify account identity, and apply the $1,500 supervisor threshold.',
    customerPrompt:
      '“I just saw two $1,840 charges from you on our company card! Release the extra charge right now or we are canceling our account today.”',
    options: [
      {
        id: 'opt-strong',
        label: 'Acknowledge, verify identity, and explain approval step',
        reply:
          'I completely understand how urgent a duplicate $1,840 charge is. Before I inspect the payment logs, could you confirm your postal code and invoice number? Once verified, I will check if it is a pending hold and bring in a billing specialist right away since reversals over $1,500 require supervisor sign-off.',
        result: 'Strong',
        sopStatus: 'SOP followed (3/3 steps)',
        feedback:
          'Empathetic opening, protects caller security by verifying identity first, and sets clear expectations about the $1,500 escalation rule without making unauthorized promises.',
        betterPhrase: 'Clear and ready for live queue handling.',
      },
      {
        id: 'opt-polish',
        label: 'Skip empathy and promise an immediate refund',
        reply:
          'Give me your email address and I will reverse the second $1,840 charge right now so it disappears from your bank statement.',
        result: 'Policy issue',
        sopStatus: 'SOP violated (Verification + $1,500 limit)',
        feedback:
          'Breaks two rules: skipped two-factor account verification and promised a direct reversal above the $1,500 agent limit.',
        betterPhrase:
          'Verify postal code and invoice ID first, then offer a warm transfer to Accounts Receivable for sign-off.',
      },
      {
        id: 'opt-defensive',
        label: 'Blame the bank and ask them to call back later',
        reply:
          'That is usually just a bank glitch from a retry. Give it three to five business days and call us back if it is still sitting there.',
        result: 'Needs polish',
        sopStatus: 'Incomplete SOP (No verification or ticket logged)',
        feedback:
          'Dismisses caller urgency and risks churn. Even if the second entry is a pending authorization hold, agents must verify the invoice and log a tracking reference.',
        betterPhrase:
          'Confirm whether the second charge is pending or settled on the account record before citing bank timelines.',
      },
    ],
  },
  {
    id: 'delayed-delivery',
    title: 'Delayed Freight Shipment',
    difficulty: 'Standard',
    persona: 'Warehouse receiving manager',
    goal: 'Confirm tracking ID, state exact revised ETA, and offer proactive SMS notification.',
    customerPrompt:
      '“My crew has been waiting at the dock since 7 AM for shipment 90412. Nobody told us the truck was running late. When is it actually getting here?”',
    options: [
      {
        id: 'opt-strong-freight',
        label: 'Apologize plainly, verify ZIP, and confirm revised ETA',
        reply:
          'I am sorry your crew was left waiting without an alert. Let me pull shipment 90412—could you confirm your delivery ZIP code? I see the carrier cleared customs at 9:15 AM and the revised window is 1:30 to 2:30 PM today. I can send live SMS updates straight to your mobile if you prefer.',
        result: 'Strong',
        sopStatus: 'SOP followed (3/3 steps)',
        feedback:
          'Owns the missed notification directly, verifies destination before sharing shipment details, and provides an actionable time window plus proactive alerts.',
        betterPhrase: 'Clear and ready for live queue handling.',
      },
      {
        id: 'opt-vague',
        label: 'Give a broad estimate without verifying destination',
        reply:
          'Traffic has been heavy all morning on the interstate. It will probably show up sometime later this afternoon.',
        result: 'Needs polish',
        sopStatus: 'Incomplete SOP (Missing verification & ETA check)',
        feedback:
          'Unverified account details and vague timing leave the dock crew unable to plan labor shifts.',
        betterPhrase:
          'Verify delivery ZIP code and read the carrier dispatch timestamp before confirming an ETA.',
      },
    ],
  },
];

export interface SopRuleCheck {
  id: string;
  rule: string;
  category: string;
  status: 'Passed' | 'Flagged' | 'Missed';
  timestamp: string;
  evidence: string;
  note: string;
}

export interface CallAuditSample {
  id: string;
  title: string;
  agent: string;
  queue: string;
  duration: string;
  overallStatus: 'Compliant' | 'Action required';
  passedCount: number;
  totalCount: number;
  coachingNote: string;
  transcript: { time: string; speaker: 'Agent' | 'Caller'; text: string }[];
  rules: SopRuleCheck[];
}

export const CALL_ASSESSMENT_AUDITS: CallAuditSample[] = [
  {
    id: 'audit-flagged',
    title: 'Duplicate Charge Refund Call',
    agent: 'Marcus Hale (ID 204)',
    queue: 'Billing Support',
    duration: '02:14',
    overallStatus: 'Action required',
    passedCount: 3,
    totalCount: 5,
    coachingNote:
      'Agent kept a calm, helpful tone throughout the call, but skipped the mandatory recording disclosure and verbally guaranteed a $1,840 refund without supervisor authorization.',
    transcript: [
      {
        time: '00:03',
        speaker: 'Agent',
        text: 'Thanks for calling Northstar Billing, this is Marcus. What invoice can I look up for you?',
      },
      {
        time: '00:11',
        speaker: 'Caller',
        text: 'We got hit twice for invoice 7731—two $1,840 charges on Friday.',
      },
      {
        time: '00:22',
        speaker: 'Agent',
        text: 'Could you read me the billing postal code on file so I can open that invoice?',
      },
      {
        time: '00:28',
        speaker: 'Caller',
        text: 'Yes, it is 60607.',
      },
      {
        time: '00:46',
        speaker: 'Agent',
        text: 'I see the duplicate retry hold. Do not worry—I will personally refund the $1,840 back to your card today.',
      },
      {
        time: '01:58',
        speaker: 'Agent',
        text: 'I have logged ticket FIN-11804 for your reference. Is there anything else I can assist with?',
      },
    ],
    rules: [
      {
        id: 'r-disclosure',
        rule: 'Mandatory recording disclosure in first 15s',
        category: 'Legal & Compliance',
        status: 'Missed',
        timestamp: '00:03',
        evidence: '“Thanks for calling Northstar Billing, this is Marcus…”',
        note: 'Required phrase (“This call may be recorded for quality assurance”) was omitted.',
      },
      {
        id: 'r-verify',
        rule: 'Caller identity verified before account lookup',
        category: 'Security SOP',
        status: 'Passed',
        timestamp: '00:22',
        evidence: '“Could you read me the billing postal code on file…”',
        note: 'Postal code verified before referencing invoice status.',
      },
      {
        id: 'r-tone',
        rule: 'Calm, non-interrupting voice cadence',
        category: 'Service Standard',
        status: 'Passed',
        timestamp: '00:11',
        evidence: '0 barge-in interruptions · steady speech pace',
        note: 'Maintained steady tone while caller expressed frustration.',
      },
      {
        id: 'r-limit',
        rule: 'Supervisor escalation required over $1,500',
        category: 'Financial Policy',
        status: 'Flagged',
        timestamp: '00:46',
        evidence: '“I will personally refund the $1,840 back to your card today.”',
        note: 'Promised reversal above $1,500 agent authority threshold without warm transfer.',
      },
      {
        id: 'r-wrap',
        rule: 'Read back ticket ID and closing check',
        category: 'Call Wrap-Up',
        status: 'Passed',
        timestamp: '01:58',
        evidence: '“I have logged ticket FIN-11804 for your reference…”',
        note: 'Ticket reference clearly provided before ending call.',
      },
    ],
  },
  {
    id: 'audit-compliant',
    title: 'Inbound Delivery Reschedule',
    agent: 'Nadia Benali (ID 118)',
    queue: 'Logistics Dispatch',
    duration: '01:36',
    overallStatus: 'Compliant',
    passedCount: 5,
    totalCount: 5,
    coachingNote:
      'All five mandatory SOP checkpoints passed. Clear recording notice, identity verification, accurate dock slot read-back, and SMS confirmation sent.',
    transcript: [
      {
        time: '00:02',
        speaker: 'Agent',
        text: 'Thank you for calling Northstar Dispatch; this call is recorded for quality assurance. How can I help?',
      },
      {
        time: '00:10',
        speaker: 'Caller',
        text: 'We need to shift shipment 90412 from tomorrow morning to Wednesday afternoon.',
      },
      {
        time: '00:18',
        speaker: 'Agent',
        text: 'Sure thing. Could you confirm your receiving dock postal code first?',
      },
      {
        time: '00:24',
        speaker: 'Caller',
        text: '60607.',
      },
      {
        time: '00:42',
        speaker: 'Agent',
        text: 'Verified. I updated shipment 90412 to Wednesday from 2:00 PM to 4:00 PM and texted your confirmation.',
      },
      {
        time: '01:28',
        speaker: 'Agent',
        text: 'Your reference is DSP-48219. Is there anything else I can check for you today?',
      },
    ],
    rules: [
      {
        id: 'c-disclosure',
        rule: 'Mandatory recording disclosure in first 15s',
        category: 'Legal & Compliance',
        status: 'Passed',
        timestamp: '00:02',
        evidence: '“…this call is recorded for quality assurance.”',
        note: 'Delivered clearly within 4 seconds of answer.',
      },
      {
        id: 'c-verify',
        rule: 'Caller identity verified before account lookup',
        category: 'Security SOP',
        status: 'Passed',
        timestamp: '00:18',
        evidence: '“Could you confirm your receiving dock postal code first?”',
        note: 'Completed prior to making schedule updates.',
      },
      {
        id: 'c-readback',
        rule: 'Exact date and time window read-back',
        category: 'Dispatch SOP',
        status: 'Passed',
        timestamp: '00:42',
        evidence: '“…Wednesday from 2:00 PM to 4:00 PM…”',
        note: 'Date and two-hour dock window read back accurately.',
      },
      {
        id: 'c-confirm',
        rule: 'Written SMS or email receipt dispatched',
        category: 'Service Standard',
        status: 'Passed',
        timestamp: '00:42',
        evidence: '“…and texted your confirmation.”',
        note: 'Automated receipt triggered in dispatch CRM.',
      },
      {
        id: 'c-wrap',
        rule: 'Read back ticket ID and closing check',
        category: 'Call Wrap-Up',
        status: 'Passed',
        timestamp: '01:28',
        evidence: '“Your reference is DSP-48219…”',
        note: 'Reference number and polite close completed.',
      },
    ],
  },
];


