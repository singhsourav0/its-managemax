import { PageType } from './types';

export interface RouteMeta {
  page: PageType;
  path: string;
  aliases?: string[];
  title: string;
  description: string;
  keywords: string;
  breadcrumb: string;
  schemaType: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'SoftwareApplication' | 'Service' | 'ContactPage';
}

export const SITE_ORIGIN = 'https://managemax.in';

export const ROUTE_META: Record<PageType, RouteMeta> = {
  home: {
    page: 'home',
    path: '/',
    aliases: ['/home', '/index.html'],
    title: 'ManageMax Solutions Pvt Ltd — Enterprise AI Software, ERPs & WhatsApp API',
    description:
      'ManageMax Solutions Pvt Ltd engineers EduPulse School ERP, TexFlow Textile ERP, VisionGuard AI Camera Intelligence, BriefMind AI Report Summaries, CareMatrix Health OS, LogiTrack 360, and Connect360 Official Meta WhatsApp API for growing organizations.',
    keywords:
      'ManageMax Solutions, ManageMax India, Enterprise AI Software, EduPulse School ERP, TexFlow Textile ERP, VisionGuard AI Camera, BriefMind AI Reports, Connect360 WhatsApp API, CareMatrix Health OS, LogiTrack 360',
    breadcrumb: 'Home',
    schemaType: 'WebPage',
  },
  about: {
    page: 'about',
    path: '/about-managemax',
    aliases: ['/about', '/about-us', '/company'],
    title: 'About ManageMax Solutions Pvt Ltd — Enterprise AI, ERPs & Company Profile',
    description:
      'Complete company profile of ManageMax Solutions Pvt Ltd (managemax.in), headquartered in Patna, Bihar, India. Serving 95+ enterprise clients and 100K+ users with EduPulse ERP, TexFlow Textile ERP, VisionGuard AI Camera Vision, BriefMind AI Summaries, and Official Meta WhatsApp Business API.',
    keywords:
      'About ManageMax Solutions Pvt Ltd, ManageMax company profile, ManageMax headquarters Patna Bihar, enterprise software company India, AI vision software company, Meta WhatsApp API partner India',
    breadcrumb: 'About ManageMax',
    schemaType: 'AboutPage',
  },
  portfolio: {
    page: 'portfolio',
    path: '/key-achievements',
    aliases: ['/portfolio', '/achievements', '/case-studies'],
    title: 'Key Achievements & Enterprise Case Studies — ManageMax Solutions Pvt Ltd',
    description:
      'Verified deployment outcomes from ManageMax Solutions across 450+ schools, textile mills, hospitals, and multi-branch enterprises — reducing manual friction and accelerating operations.',
    keywords:
      'ManageMax achievements, enterprise software case studies, school ERP case study, textile mill ERP results, AI CCTV deployment results',
    breadcrumb: 'Key Achievements',
    schemaType: 'CollectionPage',
  },
  careers: {
    page: 'careers',
    path: '/careers',
    aliases: ['/jobs', '/hiring'],
    title: 'Careers at ManageMax Solutions Pvt Ltd — Upcoming Engineering & AI Roles',
    description:
      'Careers at ManageMax Solutions Pvt Ltd (Patna, Bihar, India). Open positions are coming soon across full-stack TypeScript engineering, AI computer vision, and cloud architecture. Join our talent pool via info@managemax.in.',
    keywords:
      'ManageMax careers, software engineering jobs ManageMax, AI computer vision engineer Patna, full stack TypeScript careers',
    breadcrumb: 'Careers',
    schemaType: 'CollectionPage',
  },
  products: {
    page: 'products',
    path: '/platform',
    aliases: ['/products', '/platforms'],
    title: 'Platform Overview — EduPulse, TexFlow, VisionGuard AI, BriefMind & Connect360',
    description:
      'Explore ManageMax Solutions unified SaaS and AI product portfolio: EduPulse School ERP, TexFlow Textile Mill ERP, VisionGuard AI Camera Engine, BriefMind AI Summarizer, CareMatrix Health OS, LogiTrack 360, and Connect360 WhatsApp API.',
    keywords:
      'ManageMax platform, SaaS products India, TexFlow Textile ERP, VisionGuard AI CCTV, BriefMind AI report summary, EduPulse School ERP',
    breadcrumb: 'Platform',
    schemaType: 'CollectionPage',
  },
  edupulse: {
    page: 'edupulse',
    path: '/edupulse-erp',
    aliases: ['/edupulse', '/school-erp'],
    title: 'EduPulse School ERP — Campus Management, RFID Attendance & Fee Automation',
    description:
      'EduPulse School ERP by ManageMax automates RFID attendance, UPI fee collection, CBSE/ICSE/IB report cards, school bus GPS telemetry, and instant WhatsApp parent notifications across 450+ campuses.',
    keywords:
      'EduPulse School ERP, school management software India, RFID attendance WhatsApp alerts, school fee UPI gateway, school bus GPS tracking',
    breadcrumb: 'EduPulse School ERP',
    schemaType: 'SoftwareApplication',
  },
  carematrix: {
    page: 'carematrix',
    path: '/carematrix-os',
    aliases: ['/carematrix', '/healthcare-erp'],
    title: 'CareMatrix Health OS — HIPAA Clinical EHR, OPD Token Queue & Pharmacy ERP',
    description:
      'CareMatrix Health OS by ManageMax digitizes hospitals and clinics with ICD-10 Electronic Health Records (EHR), smart OPD token queues, IPD bed management, pharmacy billing, and WhatsApp patient alerts.',
    keywords:
      'CareMatrix Health OS, hospital management software India, clinic EHR system, smart OPD queue token, HIPAA healthcare SaaS',
    breadcrumb: 'CareMatrix Health OS',
    schemaType: 'SoftwareApplication',
  },
  logitrack: {
    page: 'logitrack',
    path: '/logitrack-360',
    aliases: ['/logitrack', '/retail-erp'],
    title: 'LogiTrack & Retail 360 — Multi-Store Inventory, Offline POS & Fleet GPS',
    description:
      'LogiTrack 360 by ManageMax synchronizes multi-outlet warehouse inventory in real time, runs offline-first POS checkout, tracks delivery fleets via GPS, and automates buyer WhatsApp dispatch alerts.',
    keywords:
      'LogiTrack 360, multi-store retail POS software, warehouse inventory management, delivery fleet GPS tracking, retail ERP India',
    breadcrumb: 'LogiTrack & Retail 360',
    schemaType: 'SoftwareApplication',
  },
  connect360: {
    page: 'connect360',
    path: '/connect360-whatsapp',
    aliases: ['/connect360', '/whatsapp-suite'],
    title: 'Connect360 — Official Meta WhatsApp Business API & AI Support Automation',
    description:
      'Connect360 by ManageMax powers 4.8M+ daily WhatsApp alerts with 98% open rates, official Meta Cloud API webhooks, shared multi-agent support inbox, no-code bots, and payment notifications.',
    keywords:
      'Connect360 WhatsApp API, official Meta WhatsApp Business API India, WhatsApp chatbot automation, multi-agent WhatsApp support inbox',
    breadcrumb: 'Connect360 WhatsApp API',
    schemaType: 'SoftwareApplication',
  },
  workflowautomate: {
    page: 'workflowautomate',
    path: '/workflow-automate-ai',
    aliases: ['/workflowautomate', '/workflow-automate', '/briefmind-ai'],
    title: 'WorkflowAutomate & BriefMind AI — Document OCR, Daily AI Summaries & SME ERP',
    description:
      'WorkflowAutomate & BriefMind AI by ManageMax automate GST invoice OCR parsing (99.4% accuracy), daily executive AI shift summaries, multi-level approval matrices, and Tally/ERP bridges.',
    keywords:
      'WorkflowAutomate AI, BriefMind AI report summary, GST invoice OCR software, Tally ERP automation, business process automation India',
    breadcrumb: 'WorkflowAutomate AI',
    schemaType: 'SoftwareApplication',
  },
  services: {
    page: 'services',
    path: '/services',
    aliases: ['/custom-software'],
    title: 'Enterprise Software, AI Vision & DevOps Services — ManageMax Solutions Pvt Ltd',
    description:
      'Custom full-stack web & mobile engineering, AI CCTV activity vision, report summarization pipelines, official Meta WhatsApp API integrations, AWS/GCP DevOps, and 24/7 SLA support.',
    keywords:
      'custom software engineering ManageMax, AI computer vision development, WhatsApp Business API integration service, AWS GCP DevOps India',
    breadcrumb: 'Services',
    schemaType: 'Service',
  },
  solutions: {
    page: 'solutions',
    path: '/solutions',
    aliases: ['/industries', '/industry-solutions'],
    title: 'Industry Solutions — Textiles, Manufacturing, Education, AI Vision & Logistics',
    description:
      'Discover how ManageMax unifies AI surveillance, domain ERPs, and predictive analytics across Textiles, Manufacturing, Energy, Construction, Education, AI Camera Vision, Logistics, and Smart Cities.',
    keywords:
      'ManageMax industry solutions, textile manufacturing software, AI surveillance platform, education technology solutions, smart city camera AI',
    breadcrumb: 'Solutions',
    schemaType: 'CollectionPage',
  },
  'solutions-education': {
    page: 'solutions-education',
    path: '/solutions/education',
    aliases: ['/solutions-education'],
    title: 'Education & Campus Solutions — ManageMax Solutions Pvt Ltd',
    description:
      'End-to-end digital campus architecture combining RFID gate security, automated UPI fee ledgers, bus GPS tracking, and instant WhatsApp parent updates.',
    keywords: 'education ERP solutions, school digitization software, college management platform',
    breadcrumb: 'Education Solutions',
    schemaType: 'WebPage',
  },
  'solutions-healthcare': {
    page: 'solutions-healthcare',
    path: '/solutions/healthcare',
    aliases: ['/solutions-healthcare'],
    title: 'Healthcare & Clinic Solutions — ManageMax Solutions Pvt Ltd',
    description:
      'HIPAA-ready clinical architecture covering OPD queue tokens, Cloud EHR, diagnostic lab reporting, and automated WhatsApp patient follow-ups.',
    keywords: 'healthcare software solutions, hospital EHR workflow, OPD queue automation',
    breadcrumb: 'Healthcare Solutions',
    schemaType: 'WebPage',
  },
  'solutions-retail': {
    page: 'solutions-retail',
    path: '/solutions/textiles-logistics',
    aliases: ['/solutions-retail', '/solutions/textiles'],
    title: 'Textiles, Retail & Supply Chain Solutions — ManageMax Solutions Pvt Ltd',
    description:
      'TexFlow Textile ERP and LogiTrack 360 architecture for spinning mills, dyeing houses, multi-store POS counters, and GPS delivery fleets.',
    keywords: 'textile mill ERP solutions, retail POS supply chain software, dye lot QC tracking',
    breadcrumb: 'Textiles & Logistics Solutions',
    schemaType: 'WebPage',
  },
  'solutions-sme': {
    page: 'solutions-sme',
    path: '/solutions/ai-vision',
    aliases: ['/solutions-sme', '/solutions/sme'],
    title: 'AI Camera Vision, Report Summaries & SME Automation — ManageMax Solutions Pvt Ltd',
    description:
      'VisionGuard edge AI activity & PPE detection combined with BriefMind automated daily executive summaries and Connect360 WhatsApp workflows.',
    keywords: 'AI camera vision software, CCTV PPE detection, AI executive report summary, SME workflow automation',
    breadcrumb: 'AI Vision & Automation',
    schemaType: 'WebPage',
  },
  whatsapp: {
    page: 'whatsapp',
    path: '/whatsapp-api',
    aliases: ['/whatsapp-sandbox'],
    title: 'WhatsApp Business API Live Sandbox — Connect360 by ManageMax',
    description:
      'Test live Meta WhatsApp Cloud API notification templates for fees, healthcare tokens, delivery dispatch, and OTP alerts powered by Connect360.',
    keywords: 'WhatsApp API sandbox, Meta Cloud API template tester, Connect360 live demo',
    breadcrumb: 'WhatsApp API',
    schemaType: 'WebPage',
  },
  contact: {
    page: 'contact',
    path: '/contact',
    aliases: ['/contact-us', '/schedule-demo'],
    title: 'Contact ManageMax Solutions Pvt Ltd — Book a Demo or Architecture Review',
    description:
      'Connect with ManageMax Solutions Pvt Ltd (+91 9693149491, info@managemax.in, Patna, Bihar, India) for enterprise demos of EduPulse, TexFlow, VisionGuard AI, BriefMind, and Connect360.',
    keywords: 'Contact ManageMax, ManageMax phone number email, book ManageMax demo, software solutions inquiry',
    breadcrumb: 'Contact Us',
    schemaType: 'ContactPage',
  },
};

export const normalizePathname = (rawPath: string): string => {
  const clean = (rawPath || '/').split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean.toLowerCase();
};

export const pageToPath = (page: PageType): string => ROUTE_META[page]?.path || '/';

export const pathToPage = (rawPath: string): PageType => {
  const normalized = normalizePathname(rawPath);
  for (const meta of Object.values(ROUTE_META)) {
    if (meta.path === normalized) return meta.page;
    if (meta.aliases?.includes(normalized)) return meta.page;
  }
  return 'home';
};

const upsertMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
};

const upsertCanonical = (href: string) => {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
};

export const applyRouteSeo = (page: PageType) => {
  const meta = ROUTE_META[page] || ROUTE_META.home;
  const canonicalUrl = `${SITE_ORIGIN}${meta.path === '/' ? '/' : meta.path}`;

  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'keywords', meta.keywords);
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'ManageMax Solutions Pvt Ltd');
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertCanonical(canonicalUrl);

  const schemaData = {
    '@context': 'https://schema.org',
    '@graph': [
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
          'ManageMax Solutions Pvt Ltd is an enterprise SaaS, AI automation, computer vision, and official Meta WhatsApp Business API software engineering company headquartered in Patna, Bihar, India.',
      },
      {
        '@type': meta.schemaType,
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: meta.title,
        description: meta.description,
        isPartOf: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement:
          page === 'home'
            ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` }]
            : [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: meta.breadcrumb, item: canonicalUrl },
              ],
      },
    ],
  };

  let scriptEl = document.getElementById('mm-route-jsonld') as HTMLScriptElement | null;
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'mm-route-jsonld';
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(schemaData);
};
