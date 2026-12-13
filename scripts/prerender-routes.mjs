import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_ORIGIN = 'https://managemax.in';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const SHARED_NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about-managemax', label: 'About ManageMax' },
  { href: '/key-achievements', label: 'Key Achievements' },
  { href: '/careers', label: 'Careers' },
  { href: '/platform', label: 'Platform Overview' },
  { href: '/edupulse-erp', label: 'EduPulse School ERP' },
  { href: '/carematrix-os', label: 'CareMatrix Health OS' },
  { href: '/logitrack-360', label: 'LogiTrack & Retail 360' },
  { href: '/connect360-whatsapp', label: 'Connect360 WhatsApp API' },
  { href: '/workflow-automate-ai', label: 'WorkflowAutomate & BriefMind AI' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Industry Solutions' },
  { href: '/solutions/education', label: 'Education Solutions' },
  { href: '/solutions/healthcare', label: 'Healthcare Solutions' },
  { href: '/solutions/textiles-logistics', label: 'Textiles & Supply Chain' },
  { href: '/solutions/ai-vision', label: 'AI Camera Vision & Automation' },
  { href: '/whatsapp-api', label: 'WhatsApp API Sandbox' },
  { href: '/contact', label: 'Contact Us' },
];

const PAGES = [
  {
    routePath: '/',
    title: 'ManageMax Solutions Pvt Ltd — Enterprise AI Software, ERPs & WhatsApp API',
    description:
      'ManageMax Solutions Pvt Ltd engineers EduPulse School ERP, TexFlow Textile ERP, VisionGuard AI Camera Intelligence, BriefMind AI Report Summaries, CareMatrix Health OS, LogiTrack 360, and Connect360 Official Meta WhatsApp API for growing organizations.',
    keywords:
      'ManageMax Solutions Pvt Ltd, ManageMax, EduPulse School ERP, TexFlow Textile ERP, VisionGuard AI Camera, BriefMind AI, Connect360 WhatsApp API',
    schemaType: 'WebPage',
    h1: 'Intelligent AI & Enterprise Software for Fast Growing Organizations',
    lead: 'ManageMax Solutions Pvt Ltd builds production-grade SaaS ERPs, edge AI CCTV activity recognition, automated report summarization, and Official Meta WhatsApp Business API systems serving 95+ enterprise clients and 100K+ active users.',
    sections: [
      {
        heading: 'Core Proprietary Platforms',
        items: [
          'EduPulse AI School ERP — Automated RFID gate attendance, UPI fee collection, CBSE/ICSE/IB report cards, and live bus GPS telemetry across 450+ campuses.',
          'TexFlow Textile & Mill ERP — Yarn cone inventory, loom beam utilization, Delta-E dye-lot QC, GSM shrinkage tracking, and export GST challans.',
          'VisionGuard AI Camera Engine — Real-time RTSP/ONVIF CCTV activity detection, PPE compliance alerts, and hazard detection in under 65ms.',
          'BriefMind AI Report Summarizer — Daily automated executive shift digests, 99.4% GST invoice OCR extraction, and WhatsApp morning briefings.',
          'Connect360 Official Meta WhatsApp API — 4.8M+ daily alerts, shared multi-agent support inbox, and 98% open rates.',
        ],
      },
      {
        heading: 'Operational Impact',
        items: [
          '95+ Enterprise Clients across Education, Textiles, Manufacturing, Healthcare, and Logistics.',
          '100K+ Active Institutional Users and 99.98% Client Retention Rate.',
        ],
      },
    ],
  },
  {
    routePath: '/about-managemax',
    title: 'About ManageMax Solutions Pvt Ltd — Enterprise AI, ERPs & Company Profile',
    description:
      'Complete company profile of ManageMax Solutions Pvt Ltd (managemax.in), headquartered in Patna, Bihar, India. Serving 95+ enterprise clients and 100K+ users with EduPulse ERP, TexFlow Textile ERP, VisionGuard AI Camera Vision, BriefMind AI Summaries, and Official Meta WhatsApp Business API.',
    keywords:
      'About ManageMax Solutions Pvt Ltd, ManageMax company profile, ManageMax headquarters Patna Bihar, enterprise software company India, AI vision software company',
    schemaType: 'AboutPage',
    h1: 'About ManageMax Solutions Pvt Ltd',
    lead: 'ManageMax Solutions Pvt Ltd is an enterprise software, applied AI, and computer vision company headquartered in Patna, Bihar, India. We build high-throughput domain ERPs, real-time CCTV activity vision, executive report summarizers, and official Meta WhatsApp Business API pipelines serving 95+ enterprise clients and 100K+ active institutional users.',
    sections: [
      {
        heading: 'Corporate Identity & Verified Details',
        items: [
          'Legal Entity: ManageMax Solutions Pvt Ltd (Official Website: https://managemax.in)',
          'Headquarters: Patna, Bihar, India',
          'Phone: +91 9693149491 | Official Email: info@managemax.in',
          'Operational Scale: 100K+ active institutional users, 95+ enterprise clients, 4.8M+ daily WhatsApp alerts processed, 99.98% client retention rate.',
        ],
      },
      {
        heading: 'Software & AI Product Portfolio',
        items: [
          'EduPulse School ERP (/edupulse-erp): Complete school administration, RFID student attendance, UPI fee gateways, exam grading (CBSE, ICSE, IB), bus GPS tracking, and instant parent WhatsApp notifications.',
          'TexFlow Textile & Mill ERP (/platform): Built for spinning mills, weaving units, dye houses, and apparel exporters with yarn batch ledgers, beam allocation, Delta-E shade matching, and piece-rate payroll.',
          'VisionGuard AI Camera Intelligence (/solutions/ai-vision): Edge AI video analytics over standard RTSP/ONVIF CCTV cameras delivering under 65ms PPE verification, activity recognition, and intrusion triggers.',
          'BriefMind AI Report Summary (/workflow-automate-ai): Condenses shift logs, camera events, and multi-page GST invoices (99.4% OCR accuracy) into concise daily founder briefings.',
          'CareMatrix Health OS (/carematrix-os): HIPAA-compliant EHR (ICD-10), OPD token queues, IPD bed management, pharmacy inventory, and automated lab reports.',
          'LogiTrack & Retail 360 (/logitrack-360): Multi-store stock synchronization, offline-first POS checkout, delivery fleet GPS dispatch, and gate ANPR.',
          'Connect360 WhatsApp API Suite (/connect360-whatsapp): Official Meta WhatsApp Cloud API integration, multi-agent shared inbox, no-code bots, and automated OTP/fee/order messaging.',
        ],
      },
      {
        heading: 'Engineering & Security Standards',
        items: [
          'ISO 27001 security controls, AES-256 encryption at rest, TLS 1.3 in transit, role-based access governance, and optional on-premise VPC deployment.',
          'Cloud-native deployments on AWS and Google Cloud Platform alongside on-premise edge GPU inference nodes.',
        ],
      },
      {
        heading: 'Frequently Asked Questions',
        items: [
          'What does ManageMax Solutions Pvt Ltd do? It builds domain-specific ERPs (EduPulse, TexFlow, CareMatrix, LogiTrack), AI camera activity vision (VisionGuard), AI report summarization (BriefMind), and Official Meta WhatsApp automation (Connect360).',
          'Where is ManageMax headquartered? Patna, Bihar, India, supporting deployments nationwide and internationally.',
          'How to contact ManageMax? Call +91 9693149491, email info@managemax.in, or book an architecture consultation at https://managemax.in/contact.',
        ],
      },
    ],
    faqSchema: [
      {
        q: 'What does ManageMax Solutions Pvt Ltd do?',
        a: 'ManageMax Solutions Pvt Ltd is an enterprise software, AI automation, and computer vision company building EduPulse School ERP, TexFlow Textile ERP, VisionGuard AI Camera Vision, BriefMind AI Report Summarizer, CareMatrix Health OS, LogiTrack 360, and Connect360 Official Meta WhatsApp Business API.',
      },
      {
        q: 'Where is ManageMax Solutions Pvt Ltd headquartered?',
        a: 'ManageMax Solutions Pvt Ltd is headquartered in Patna, Bihar, India, with direct sales and support via +91 9693149491 and info@managemax.in.',
      },
      {
        q: 'Who uses ManageMax software platforms?',
        a: 'Over 95 enterprise clients and 100K+ users across K-12 schools and universities, textile spinning and dyeing mills, manufacturing plants, hospitals, diagnostic labs, and retail logistics fleets.',
      },
    ],
  },
  {
    routePath: '/key-achievements',
    title: 'Key Achievements & Enterprise Case Studies — ManageMax Solutions Pvt Ltd',
    description:
      'Verified deployment outcomes from ManageMax Solutions across 450+ schools, textile mills, hospitals, and multi-branch enterprises.',
    keywords: 'ManageMax case studies, enterprise software outcomes, school ERP results, textile mill ERP case study',
    schemaType: 'CollectionPage',
    h1: 'Key Achievements & Verified Enterprise Outcomes',
    lead: 'Measured client performance metrics across Education, Textile Mills, Healthcare Clinics, Retail Chains, and AI Camera Surveillance deployments.',
    sections: [
      {
        heading: 'Highlighted Client Deployments',
        items: [
          '450+ Campuses on EduPulse ERP: 82% parent fee queue time reduction, 94% parent engagement, 120+ admin hours saved monthly per campus.',
          'Suraj Textile Mills on TexFlow + VisionGuard AI: 22% reduction in fabric/yarn wastage, +14% loom utilization efficiency, 99.6% dye-lot shade pass rate.',
          'Clinical & Retail Networks on CareMatrix & LogiTrack: 55% shorter OPD waiting queues, 78% reduction in store stockouts, and 3x faster dispatch.',
          'Connect360 Meta WhatsApp Automation: 4.8M+ messages processed daily with 98% customer open rates.',
        ],
      },
    ],
  },
  {
    routePath: '/careers',
    title: 'Careers at ManageMax Solutions Pvt Ltd — Upcoming Engineering & AI Roles',
    description:
      'Careers at ManageMax Solutions Pvt Ltd (Patna, Bihar, India). Open positions are coming soon across full-stack TypeScript engineering, AI computer vision, and cloud architecture.',
    keywords: 'ManageMax careers, software engineering jobs Patna, AI computer vision engineer jobs',
    schemaType: 'CollectionPage',
    h1: 'Careers at ManageMax Solutions Pvt Ltd (Coming Soon)',
    lead: 'We are preparing our next hiring cohort at ManageMax Solutions Pvt Ltd (Patna HQ & Hybrid/Remote). Formal job openings will be announced soon — send profiles or join the talent waitlist via info@managemax.in or +91 9693149491.',
    sections: [
      {
        heading: 'Upcoming Engineering Disciplines',
        items: [
          'Full Stack & Domain ERPs (React, TypeScript, Node.js, PostgreSQL).',
          'Applied AI & CCTV Vision (PyTorch, edge video inference, OCR summarization).',
          'Cloud Infrastructure & Official Meta WhatsApp Cloud API Automation.',
        ],
      },
    ],
  },
  {
    routePath: '/platform',
    title: 'Platform Overview — EduPulse, TexFlow, VisionGuard AI, BriefMind & Connect360',
    description:
      'Explore ManageMax Solutions unified SaaS and AI product portfolio spanning Education ERP, Textile Mill ERP, AI Camera Vision, Report Summaries, Healthcare OS, Retail 360, and WhatsApp API.',
    keywords: 'ManageMax platform, EduPulse, TexFlow, VisionGuard AI, BriefMind AI, CareMatrix, LogiTrack, Connect360',
    schemaType: 'CollectionPage',
    h1: 'Core Software & AI Platforms Engineered for Real Operations',
    lead: 'Eight production-tested ManageMax platforms unified by cloud scalability, official Meta WhatsApp Cloud API workflows, and real-time AI intelligence.',
    sections: [
      {
        heading: 'Included Platforms',
        items: [
          'EduPulse School ERP (/edupulse-erp) — Student lifecycle, RFID attendance, UPI fees, and bus GPS.',
          'TexFlow Textile & Mill ERP — Yarn lot control, loom beam scheduling, dyeing shade QC, and cut-to-pack dispatch.',
          'VisionGuard AI Camera Intelligence — Real-time CCTV activity detection, PPE compliance, and incident clips.',
          'BriefMind AI Report Summary (/workflow-automate-ai) — Automated shift summaries and GST invoice OCR.',
          'CareMatrix Health OS (/carematrix-os) — Clinical EHR, OPD queue tokens, and pharmacy billing.',
          'LogiTrack & Retail 360 (/logitrack-360) — Multi-store inventory sync, offline POS, and fleet GPS.',
          'Connect360 WhatsApp API (/connect360-whatsapp) — Meta Cloud API shared inbox, bots, and instant alerts.',
        ],
      },
    ],
  },
  {
    routePath: '/edupulse-erp',
    title: 'EduPulse School ERP — Campus Management, RFID Attendance & Fee Automation',
    description:
      'EduPulse School ERP by ManageMax automates RFID attendance, UPI fee collection, CBSE/ICSE/IB report cards, school bus GPS telemetry, and instant WhatsApp parent notifications.',
    keywords: 'EduPulse School ERP, school management software India, RFID attendance WhatsApp alerts, fee management ERP',
    schemaType: 'SoftwareApplication',
    h1: 'EduPulse AI School & Campus ERP',
    lead: 'Complete institutional operating system trusted by 450+ K-12 schools, colleges, and coaching academies to automate attendance, digital fee collection, report cards, and school bus telemetry.',
    sections: [
      {
        heading: 'Core EduPulse Capabilities',
        items: [
          'Instant RFID / Biometric Attendance triggers automated WhatsApp arrival alerts to parents within 0.3 seconds.',
          'Online UPI & Card Fee Gateway reduces fee collection delays by 68% with instant automated digital receipts.',
          'Flexible Grading Matrix supporting CBSE, ICSE, IB, and State Boards plus staff payroll and timetable scheduling.',
          'Live School Bus GPS Tracking with stop-proximity notifications.',
        ],
      },
    ],
  },
  {
    routePath: '/carematrix-os',
    title: 'CareMatrix Health OS — HIPAA Clinical EHR, OPD Token Queue & Pharmacy ERP',
    description:
      'CareMatrix Health OS by ManageMax digitizes hospitals and clinics with ICD-10 Electronic Health Records (EHR), smart OPD token queues, IPD beds, and pharmacy billing.',
    keywords: 'CareMatrix Health OS, hospital management software, clinic EHR system, smart OPD queue token',
    schemaType: 'SoftwareApplication',
    h1: 'CareMatrix Health OS for Hospitals & Clinics',
    lead: 'Modern HIPAA-compliant clinical platform integrating Cloud EHR, smart OPD queue token displays, IPD bed management, diagnostic labs, pharmacy inventory, and WhatsApp patient alerts.',
    sections: [
      {
        heading: 'Clinical Capabilities',
        items: [
          '55% reduction in OPD waiting room congestion via smart queue token tracking and WhatsApp turn reminders.',
          '42% fewer appointment no-shows and 99.9% pharmacy & diagnostic billing accuracy.',
          'Cloud EHR with ICD-10 diagnosis coding, e-prescriptions, and digital lab report WhatsApp dispatch.',
        ],
      },
    ],
  },
  {
    routePath: '/logitrack-360',
    title: 'LogiTrack & Retail 360 — Multi-Store Inventory, Offline POS & Fleet GPS',
    description:
      'LogiTrack 360 by ManageMax synchronizes multi-outlet warehouse inventory in real time, runs offline-first POS checkout, tracks delivery fleets via GPS, and automates buyer dispatch alerts.',
    keywords: 'LogiTrack 360, retail POS software India, warehouse inventory sync, fleet GPS dispatch',
    schemaType: 'SoftwareApplication',
    h1: 'LogiTrack & Retail 360 Supply Chain Suite',
    lead: 'Unified inventory synchronization, offline-first POS checkout, automated supplier purchase orders, and GPS fleet delivery dispatch engineered for multi-outlet retail and distribution.',
    sections: [
      {
        heading: 'Supply Chain Highlights',
        items: [
          '78% fewer stock-out incidents across distributed warehouses and retail storefronts.',
          'Offline-first POS billing keeps checkout counters moving during network drops with automatic cloud reconciliation.',
          '3x faster order dispatch with WhatsApp live tracking links and OTP proof-of-delivery.',
        ],
      },
    ],
  },
  {
    routePath: '/connect360-whatsapp',
    title: 'Connect360 — Official Meta WhatsApp Business API & AI Support Automation',
    description:
      'Connect360 by ManageMax powers 4.8M+ daily WhatsApp alerts with 98% open rates, official Meta Cloud API webhooks, shared multi-agent support inbox, and automated bots.',
    keywords: 'Connect360 WhatsApp API, official Meta WhatsApp Business API India, WhatsApp automation suite',
    schemaType: 'SoftwareApplication',
    h1: 'Connect360 Official Meta WhatsApp Business API Suite',
    lead: 'Official Meta Business Tech Partner platform powering transactional notifications, multi-agent support desks, no-code conversational bots, and ERP webhook automation.',
    sections: [
      {
        heading: 'Enterprise Messaging Scale',
        items: [
          '4.8M+ daily WhatsApp notifications processed with 98% message open rates and 78.4% bot auto-resolution.',
          'Native webhook integration into EduPulse, TexFlow, VisionGuard AI, CareMatrix, Zoho, Salesforce, and custom ERPs.',
        ],
      },
    ],
  },
  {
    routePath: '/workflow-automate-ai',
    title: 'WorkflowAutomate & BriefMind AI — Document OCR, Daily AI Summaries & SME ERP',
    description:
      'WorkflowAutomate & BriefMind AI by ManageMax automate GST invoice OCR parsing (99.4% accuracy), daily executive AI shift summaries, approval matrices, and Tally/ERP bridges.',
    keywords: 'WorkflowAutomate AI, BriefMind AI report summary, GST invoice OCR, Tally automation',
    schemaType: 'SoftwareApplication',
    h1: 'WorkflowAutomate & BriefMind AI Operational Intelligence',
    lead: 'Eliminate manual paperwork with 99.4% GST invoice OCR extraction under 2 seconds, automated approval workflows, Tally/ERP syncing, and daily AI executive report summaries.',
    sections: [
      {
        heading: 'AI Automation Capabilities',
        items: [
          '90% reduction in manual data entry and 88% savings in operational reporting time.',
          'BriefMind AI compresses 40-page shift logs, camera events, and sales ledgers into crisp morning WhatsApp executive briefs.',
          'Multi-level approval workflows synced with Google Workspace, Tally, QuickBooks, and Stripe.',
        ],
      },
    ],
  },
  {
    routePath: '/services',
    title: 'Enterprise Software, AI Vision & DevOps Services — ManageMax Solutions Pvt Ltd',
    description:
      'Custom full-stack web & mobile engineering, AI CCTV activity vision, report summarization pipelines, official Meta WhatsApp API integrations, AWS/GCP DevOps, and 24/7 SLA support.',
    keywords: 'custom software engineering India, AI computer vision services, AWS GCP DevOps, Meta WhatsApp API integration',
    schemaType: 'Service',
    h1: 'Custom Software, AI Vision & Cloud Engineering Services',
    lead: 'Dedicated product engineering squads building bespoke TypeScript ERPs, PyTorch/YOLO edge vision systems, WhatsApp Cloud API automations, and high-availability AWS/GCP infrastructure.',
    sections: [
      {
        heading: 'Core Engineering Services',
        items: [
          'Custom Enterprise Web & Mobile Engineering (React, Node.js, TypeScript, PostgreSQL).',
          'AI Camera Activity Vision & Automated Executive Report Summaries.',
          'Official Meta WhatsApp Business API & Conversational AI Chatbots.',
          'Cloud DevOps, Kubernetes, ISO 27001 Hardening & 24/7 SLA Maintenance.',
        ],
      },
    ],
  },
  {
    routePath: '/solutions',
    title: 'Industry Solutions — Textiles, Manufacturing, Education, AI Vision & Logistics',
    description:
      'Discover how ManageMax unifies AI surveillance, domain ERPs, and predictive analytics across Textiles, Manufacturing, Energy, Construction, Education, AI Camera Vision, Logistics, and Smart Cities.',
    keywords: 'ManageMax industry solutions, textile manufacturing software, AI surveillance platform, education ERP solutions',
    schemaType: 'CollectionPage',
    h1: 'Industry Solutions Across 12 Operational Verticals',
    lead: 'Unifying domain ERPs, AI CCTV surveillance, predictive alerting, and automated reporting across Textiles, Manufacturing, Energy, Construction, Education, AI Vision, Logistics, Smart Buildings, Oil & Gas, Traffic, Smart Cities, and Maritime.',
    sections: [
      {
        heading: 'Supported Industry Verticals',
        items: [
          'Textiles & Mills — Loom efficiency, yarn lot tracking, dye-lot Delta-E QC, and wastage analytics.',
          'Education & Campuses — RFID gates, UPI fees, exams, and bus GPS tracking.',
          'AI Camera Vision & Industrial Plants — <65ms PPE compliance, safety perimeter alerts, and OEE monitoring.',
          'Logistics, Smart Buildings, Healthcare & Cities — ANPR dock gates, clinical EHR, and unified safety intelligence.',
        ],
      },
    ],
  },
  {
    routePath: '/solutions/education',
    title: 'Education & Campus Solutions — ManageMax Solutions Pvt Ltd',
    description:
      'End-to-end digital campus architecture combining RFID gate security, automated UPI fee ledgers, bus GPS tracking, and instant WhatsApp parent updates.',
    keywords: 'education ERP solutions, school campus software, RFID student attendance',
    schemaType: 'WebPage',
    h1: 'Education & Campus Digital Architecture',
    lead: 'Modernizing schools, colleges, and universities with EduPulse ERP and real-time Connect360 parent communications.',
    sections: [
      {
        heading: 'Architecture Flow',
        items: [
          'RFID Student Gate Scan -> ManageMax Cloud ERP Processing -> 0.3s Instant WhatsApp Alert to Parents.',
          '68% drop in fee delays, 94% parent engagement, and 4+ admin hours saved daily.',
        ],
      },
    ],
  },
  {
    routePath: '/solutions/healthcare',
    title: 'Healthcare & Clinic Solutions — ManageMax Solutions Pvt Ltd',
    description:
      'HIPAA-ready clinical architecture covering OPD queue tokens, Cloud EHR, diagnostic lab reporting, and automated WhatsApp patient follow-ups.',
    keywords: 'healthcare software solutions, hospital EHR workflow, OPD queue automation',
    schemaType: 'WebPage',
    h1: 'Healthcare, Hospital & Diagnostic Solutions',
    lead: 'Accelerating patient throughput and clinical documentation accuracy with CareMatrix Health OS.',
    sections: [
      {
        heading: 'Clinical Outcomes',
        items: [
          '55% shorter OPD lobby wait times and 42% lower patient no-shows.',
          'ICD-10 Cloud EHR, barcode pharmacy inventory, and 99.9% billing accuracy.',
        ],
      },
    ],
  },
  {
    routePath: '/solutions/textiles-logistics',
    title: 'Textiles, Retail & Supply Chain Solutions — ManageMax Solutions Pvt Ltd',
    description:
      'TexFlow Textile ERP and LogiTrack 360 architecture for spinning mills, dyeing houses, multi-store POS counters, and GPS delivery fleets.',
    keywords: 'textile mill ERP solutions, retail supply chain software, dye lot QC tracking',
    schemaType: 'WebPage',
    h1: 'Textiles, Mill Operations & Retail Logistics Solutions',
    lead: 'Complete yarn-to-dispatch visibility for textile mills paired with offline-first retail POS and fleet GPS logistics.',
    sections: [
      {
        heading: 'Production & Logistics Impact',
        items: [
          '22% yarn wastage reduction, +14% loom efficiency, and 100% dye-lot traceability with TexFlow ERP.',
          '75% stockout reduction and 3x checkout speed across multi-branch outlets with LogiTrack 360.',
        ],
      },
    ],
  },
  {
    routePath: '/solutions/ai-vision',
    title: 'AI Camera Vision, Report Summaries & SME Automation — ManageMax Solutions Pvt Ltd',
    description:
      'VisionGuard edge AI activity & PPE detection combined with BriefMind automated daily executive summaries and Connect360 WhatsApp workflows.',
    keywords: 'AI camera vision software, CCTV PPE detection, AI executive report summary',
    schemaType: 'WebPage',
    h1: 'AI Camera Vision & Automated Executive Report Intelligence',
    lead: 'Turning existing CCTV networks into proactive safety and productivity sensors paired with instant daily AI operational summaries.',
    sections: [
      {
        heading: 'AI Vision & Summarization Capabilities',
        items: [
          'Under 65ms edge AI inference for PPE helmets/vests, posture, and restricted zone alerts.',
          '41% reduction in workplace safety incidents and 88% time saved compiling daily management reports.',
        ],
      },
    ],
  },
  {
    routePath: '/whatsapp-api',
    title: 'WhatsApp Business API Live Sandbox — Connect360 by ManageMax',
    description:
      'Test live Meta WhatsApp Cloud API notification templates for fees, healthcare tokens, delivery dispatch, and OTP alerts powered by Connect360.',
    keywords: 'WhatsApp API sandbox, Meta Cloud API template tester, Connect360 live demo',
    schemaType: 'WebPage',
    h1: 'Connect360 Official Meta WhatsApp API Sandbox',
    lead: 'Interactive template testing environment for education fee alerts, healthcare tokens, order dispatch updates, and support bots.',
    sections: [
      {
        heading: 'Supported Template Categories',
        items: [
          'Education Fee & RFID Attendance Templates, Healthcare OPD Reminders, Retail Dispatch Alerts, and Two-Way Support Bots.',
        ],
      },
    ],
  },
  {
    routePath: '/contact',
    title: 'Contact ManageMax Solutions Pvt Ltd — Book a Demo or Architecture Review',
    description:
      'Connect with ManageMax Solutions Pvt Ltd (+91 9693149491, info@managemax.in, Patna, Bihar, India) for enterprise demos of EduPulse, TexFlow, VisionGuard AI, BriefMind, and Connect360.',
    keywords: 'Contact ManageMax, ManageMax phone number email, book ManageMax demo',
    schemaType: 'ContactPage',
    h1: 'Contact ManageMax Solutions Pvt Ltd',
    lead: 'Speak directly with our solutions architects to schedule a live product walkthrough, request a custom software proposal, or deploy Official Meta WhatsApp Cloud API.',
    sections: [
      {
        heading: 'Direct Corporate Contact Channels',
        items: [
          'Company: ManageMax Solutions Pvt Ltd',
          'Headquarters: Patna, Bihar, India',
          'Telephone / WhatsApp: +91 9693149491',
          'Email: info@managemax.in',
          'LinkedIn: https://www.linkedin.com/company/manage-max',
          'Instagram: https://www.instagram.com/the_managemax/',
          'Website: https://managemax.in',
        ],
      },
    ],
  },
];

const replaceMetaOrInsert = (html, regex, replacement, anchorRegex) => {
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace(anchorRegex, `$&\n    ${replacement}`);
};

const buildJsonLd = (page) => {
  const canonicalUrl = `${SITE_ORIGIN}${page.routePath === '/' ? '/' : page.routePath}`;
  const graph = [
    {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'ManageMax Solutions Pvt Ltd',
      alternateName: ['ManageMax', 'ManageMax Solutions', 'its-managemax'],
      url: `${SITE_ORIGIN}/`,
      logo: `${SITE_ORIGIN}/managemax-email-logo.png`,
      email: 'info@managemax.in',
      telephone: '+91-9693149491',
      sameAs: [
        'https://www.linkedin.com/company/manage-max',
        'https://www.instagram.com/the_managemax/',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Patna',
        addressRegion: 'Bihar',
        addressCountry: 'IN',
      },
      description:
        'ManageMax Solutions Pvt Ltd is an enterprise SaaS, AI automation, CCTV computer vision, and Official Meta WhatsApp Business API engineering company headquartered in Patna, Bihar, India.',
    },
    {
      '@type': page.schemaType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: page.title,
      description: page.description,
      isPartOf: { '@id': `${SITE_ORIGIN}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement:
        page.routePath === '/'
          ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` }]
          : [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
              { '@type': 'ListItem', position: 2, name: page.h1, item: canonicalUrl },
            ],
    },
  ];

  if (page.faqSchema && page.faqSchema.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: page.faqSchema.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    });
  }

  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
};

const buildSemanticFallbackHtml = (page) => {
  const navLinks = SHARED_NAV_LINKS.map(
    (link) => `<li><a href="${link.href}">${escapeHtml(link.label)}</a></li>`
  ).join('\n          ');

  const sectionBlocks = page.sections
    .map(
      (sec) => `
      <section>
        <h2>${escapeHtml(sec.heading)}</h2>
        <ul>
          ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n          ')}
        </ul>
      </section>`
    )
    .join('\n');

  return `<div id="root"></div>
    <noscript>
      <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 960px; margin: 0 auto; padding: 32px 20px; color: #0B1221; line-height: 1.6;">
        <header>
          <p><strong>ManageMax Solutions Pvt Ltd</strong> — <a href="/">https://managemax.in</a></p>
        </header>
        <main>
          <article>
            <h1>${escapeHtml(page.h1)}</h1>
            <p>${escapeHtml(page.lead)}</p>
            ${sectionBlocks}
          </article>
        </main>
        <nav aria-label="ManageMax Dedicated Pages" style="margin-top: 32px; border-top: 1px solid #E2E8F0; padding-top: 20px;">
          <h2>All ManageMax Pages</h2>
          <ul>
            ${navLinks}
          </ul>
        </nav>
        <footer style="margin-top: 24px; color: #475569; font-size: 14px;">
          <p>ManageMax Solutions Pvt Ltd · Patna, Bihar, India · +91 9693149491 · info@managemax.in · <a href="https://www.linkedin.com/company/manage-max">LinkedIn</a> · <a href="https://www.instagram.com/the_managemax/">Instagram</a></p>
        </footer>
      </div>
    </noscript>`;
};

const main = () => {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error('dist/index.html not found. Run vite build before prerender-routes.');
  }

  const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf-8');

  for (const page of PAGES) {
    const canonicalUrl = `${SITE_ORIGIN}${page.routePath === '/' ? '/' : page.routePath}`;
    let html = baseTemplate;

    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(page.title)}</title>`);

    html = replaceMetaOrInsert(
      html,
      /<meta\s+name="description"[\s\S]*?>/i,
      `<meta name="description" content="${escapeHtml(page.description)}" />`,
      /<meta\s+name="viewport"[^>]*>/i
    );

    html = replaceMetaOrInsert(
      html,
      /<meta\s+name="keywords"[\s\S]*?>/i,
      `<meta name="keywords" content="${escapeHtml(page.keywords)}" />`,
      /<meta\s+name="description"[^>]*>/i
    );

    html = replaceMetaOrInsert(
      html,
      /<meta\s+property="og:title"[\s\S]*?>/i,
      `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
      /<meta\s+property="og:site_name"[^>]*>/i
    );

    html = replaceMetaOrInsert(
      html,
      /<meta\s+property="og:description"[\s\S]*?>/i,
      `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
      /<meta\s+property="og:title"[^>]*>/i
    );

    html = replaceMetaOrInsert(
      html,
      /<meta\s+property="og:url"[\s\S]*?>/i,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      /<meta\s+property="og:description"[^>]*>/i
    );

    html = replaceMetaOrInsert(
      html,
      /<link\s+rel="canonical"[\s\S]*?>/i,
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
      /<meta\s+name="twitter:card"[^>]*>/i
    );

    const jsonLdTag = `<script id="mm-route-jsonld" type="application/ld+json">${buildJsonLd(page)}</script>`;
    html = html.replace('</head>', `    ${jsonLdTag}\n  </head>`);

    html = html.replace('<div id="root"></div>', buildSemanticFallbackHtml(page));

    if (page.routePath === '/') {
      fs.writeFileSync(indexHtmlPath, html, 'utf-8');
    } else {
      const cleanRel = page.routePath.replace(/^\/+/, '');
      const routeDir = path.join(DIST_DIR, cleanRel);
      fs.mkdirSync(routeDir, { recursive: true });
      fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
    }
  }

  // Write SPA fallback 404.html for any unmapped path on GitHub Pages
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), baseTemplate, 'utf-8');
  console.log(`[prerender-routes] Generated SEO + semantic HTML for ${PAGES.length} dedicated routes.`);
};

main();
