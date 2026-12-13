import { SaaSProduct, ServiceItem, CaseStudy, JobOpening, WhatsAppTemplate } from '../types';

export const COMPANY_INFO = {
  name: 'ManageMax Solutions Pvt Ltd',
  tagline: 'Engineering High-Impact Business Software & Automated Digital Workflows',
  shortDesc: 'ManageMax Solutions Pvt Ltd builds enterprise SaaS products (School ERP, Healthcare OS, Retail Logistics Hub) and custom digital solutions that simplify complex operational workflows for education, healthcare, retail, and enterprises worldwide.',
  stats: [
    { label: 'Active Institutional Users', value: '1.2M+' },
    { label: 'Enterprise Clients', value: '250+' },
    { label: 'WhatsApp Messages Processed Daily', value: '4.8M+' },
    { label: 'System Uptime SLA', value: '99.98%' },
  ],
  offices: [
    { city: 'Headquarters', address: 'Patna, Bihar, India', phone: '+91 6205208204', email: 'info@managemax.com' },
  ],
};

export const SAAS_PRODUCTS: SaaSProduct[] = [
  {
    id: 'edupulse',
    name: 'EduPulse School ERP',
    tagline: 'All-in-One School Management Software & Parent Communication Suite',
    sector: 'Education',
    badge: 'Flagship ERP',
    description: 'EduPulse streamlines daily school administration, from automated RFID attendance tracking and fee gateway reconciliation to exam report generation and bus GPS telemetry. Features seamless WhatsApp parents notifications.',
    keyFeatures: [
      'Automated Student Attendance & Instant WhatsApp Absence Alerts',
      'Digital Fee Management with Automated Receipts & Reminders',
      'Report Card Generator & Grading Matrix (CBSE, ICSE, IB, State)',
      'GPS Live Fleet Tracking for School Buses with Parent App',
      'Staff Payroll, Teacher Schedule Manager & Leave Portal',
      'Online Admissions & Parent-Teacher Appointment Scheduling'
    ],
    impactStats: [
      { label: 'Reduction in Fee Delays', value: '68%' },
      { label: 'Parent Engagement Rate', value: '94%' },
      { label: 'Admin Hours Saved / Month', value: '120+ hrs' }
    ],
    targetAudience: 'K-12 Schools, Colleges, Universities, Coaching Academies & International Schools',
    dashboardPreview: {
      title: 'EduPulse Admin Operations Center',
      metrics: [
        { label: 'Total Enrolled Students', value: '2,840', change: '+12% this year' },
        { label: 'Today\'s Attendance Rate', value: '96.8%', change: '2,749 present' },
        { label: 'Fees Collected (Current Term)', value: '$348,200', change: '89% target met' },
        { label: 'Active Bus Routes Live', value: '18 / 18', change: 'All on schedule' }
      ],
      mockTable: [
        { col1: 'Grade 10-A Attendance', col2: '42 / 45 Present', status: 'Completed' },
        { col1: 'Term 2 Fee Broadcast', col2: ' WhatsApp alerts sent to 2,800 parents', status: 'Sent (100%)' },
        { col1: 'Bus Route #04 Telemetry', col2: 'Driver: John D. - Arrival in 8 mins', status: 'In Transit' },
        { col1: 'Exam Result Publish (Gr 12)', col2: 'Physics & Math Grade Book Ready', status: 'Pending Review' }
      ]
    }
  },
  {
    id: 'carematrix',
    name: 'CareMatrix Health OS',
    tagline: 'Modern Clinical Workflow Management, EHR & Patient Care Platform',
    sector: 'Healthcare',
    badge: 'HIPAA Compliant',
    description: 'CareMatrix simplifies hospital and clinic operations with digitized Electronic Health Records (EHR), smart OPD/IPD queue management, e-Prescriptions, pharmacy inventory, and automated WhatsApp appointment confirmations.',
    keyFeatures: [
      'OPD/IPD Registration & Smart Queue Token Manager',
      'Cloud EHR with ICD-10 Coding & Instant e-Prescriptions',
      'Integrated Pharmacy & Diagnostic Lab Billing',
      'Automated WhatsApp Appointment Confirmations & Patient Reminders',
      'Insurance Claim Tracker & TPA Desk Automation',
      'Doctor Consultation Schedule & Telemedicine Portal'
    ],
    impactStats: [
      { label: 'OPD Queue Wait Time Cut', value: '55%' },
      { label: 'No-Show Rate Drop', value: '42%' },
      { label: 'Billing Accuracy', value: '99.9%' }
    ],
    targetAudience: 'Hospitals, Multi-specialty Clinics, Diagnostic Labs & Dental Chains',
    dashboardPreview: {
      title: 'CareMatrix Clinical Command Center',
      metrics: [
        { label: 'Active OPD Patients Today', value: '318', change: 'Tokens #1 to #318' },
        { label: 'Occupied IPD Beds', value: '84 / 100', change: '84% occupancy' },
        { label: 'Lab Reports Generated Today', value: '142', change: '100% digital signed' },
        { label: 'Avg Doctor Consultation Time', value: '12 mins', change: 'Optimal throughput' }
      ],
      mockTable: [
        { col1: 'OPD Token #42 - Cardiology', col2: 'Patient: Sarah M. (Dr. Jenkins)', status: 'In Consultation' },
        { col1: 'Lab Order #9021 (Blood Panel)', col2: 'Sample Collected - Auto-broadcasting to WhatsApp', status: 'Processing' },
        { col1: 'Pharmacy Dispense #4412', col2: 'Rx verified by Pharmacist Ray', status: 'Completed' },
        { col1: 'IPD Discharge Summary #102', col2: 'Room 304 - Billing Clearance Ready', status: 'Ready' }
      ]
    }
  },
  {
    id: 'logitrack',
    name: 'LogiTrack & Retail 360',
    tagline: 'Integrated Inventory, Point of Sale & Supply Chain Fleet Manager',
    sector: 'Retail & Logistics',
    badge: 'Multi-Store Ready',
    description: 'Designed for retail chains, distributors, and logistics fleets. Sync stock across multiple warehouses in real-time, streamline POS billing, automate reorder alerts, and update end-customers via WhatsApp delivery notifications.',
    keyFeatures: [
      'Multi-Location Real-Time Inventory & Stock Sync',
      'High-Speed Offline-Capable Point of Sale (POS)',
      'Route-Optimized Delivery Dispatch & Fleet Tracking',
      'Supplier PO Generator & Auto Re-order Thresholds',
      'WhatsApp Order Status Updates & E-Invoicing',
      'Customer Loyalty & Targeted WhatsApp Offer Campaigns'
    ],
    impactStats: [
      { label: 'Stock-Out Incidents', value: '-78%' },
      { label: 'Order Dispatch Speed', value: '3x Faster' },
      { label: 'Inventory Holding Cost Savings', value: '24%' }
    ],
    targetAudience: 'Supermarket Chains, Fashion Retailers, FMCG Distributors, Logistics Fleet Owners',
    dashboardPreview: {
      title: 'LogiTrack Inventory & Logistics Hub',
      metrics: [
        { label: 'Active Retail Outlets', value: '42 Stores', change: 'All synced live' },
        { label: 'Daily SKU Volume Moved', value: '18,400 units', change: '+18% vs avg' },
        { label: 'Live Deliveries in Transit', value: '124 Vehicles', change: 'GPS tracking ON' },
        { label: 'Low Stock Auto-Alerts', value: '3 SKUs', change: 'PO auto-sent to vendor' }
      ],
      mockTable: [
        { col1: 'PO #7810 - Central Whse', col2: '500 Units - Electronics Batch B', status: 'Dispatched' },
        { col1: 'Fleet Vehicle #FL-09', col2: 'Delivering to Store #12 & #15', status: 'On Route' },
        { col1: 'POS Sync Store #08', col2: 'Sales revenue: $14,200 (184 receipts)', status: 'Synced' },
        { col1: 'WhatsApp Dispatch Broadcast', col2: 'Sent 124 live tracking links to buyers', status: 'Delivered' }
      ]
    }
  },
  {
    id: 'connect360',
    name: 'Connect360 WhatsApp API Suite',
    tagline: 'Official Meta WhatsApp Business API Integration & Conversational Automation',
    sector: 'Communication',
    badge: 'Official Meta Partner',
    description: 'Transform customer support, notification dispatch, and leads conversion with ManageMax\'s enterprise WhatsApp API suite. Includes no-code bot builder, multi-agent inbox, broadcast engine, and deep ERP/CRM hooks.',
    keyFeatures: [
      'Official Meta WhatsApp Business API Green Tick Guidance',
      'Multi-Agent Customer Support Shared Inbox with Live Transfer',
      'Interactive Chatbot Flow Builder (No Code required)',
      'Automated Transactional Alerts (OTPs, Receipts, Invoices, Reminders)',
      'ERP & CRM Webhook Integrations (EduPulse, CareMatrix, Salesforce, Zoho)',
      'Broadcasting & Rich Template Message Engine with Analytics'
    ],
    impactStats: [
      { label: 'WhatsApp Message Open Rate', value: '98%' },
      { label: 'Support Response Time Cut', value: '85%' },
      { label: 'Lead Conversion Boost', value: '3.2x' }
    ],
    targetAudience: 'E-commerce Brands, Educational Institutions, Hospitals, Financial Services, Real Estate & SMEs',
    dashboardPreview: {
      title: 'Connect360 WhatsApp API Operations Portal',
      metrics: [
        { label: 'Messages Processed Today', value: '142,890', change: '99.8% delivered' },
        { label: 'Active Support Chat Sessions', value: '48 Chats', change: '6 Agents online' },
        { label: 'Bot Auto-Resolution Rate', value: '78.4%', change: 'No human needed' },
        { label: 'Broadcast Campaign ROI', value: '14.2x', change: '4,200 leads reached' }
      ],
      mockTable: [
        { col1: 'Template: fee_receipt_v2', col2: 'EduPulse Trigger: Student ID #9012', status: 'Delivered (0.4s)' },
        { col1: 'Incoming Support Query #882', col2: 'Query: "Where is my order #902?"', status: 'Bot Answered' },
        { col1: 'Agent Transfer #102', col2: 'Escalated to Agent Alex (Retail Escalation)', status: 'Active Chat' },
        { col1: 'OTP Verification Burst', col2: '2,400 OTPs sent with 99.9% delivery rate', status: 'Successful' }
      ]
    }
  },
  {
    id: 'workflow-automate',
    name: 'WorkflowAutomate SME Suite',
    tagline: 'Custom Workflow Engines & Business Process Automation for SMEs',
    sector: 'Business Automation',
    badge: 'High Productivity',
    description: 'Banish repetitive manual tasks. WorkflowAutomate provides custom workflow builders, AI document OCR parsing, auto-generated PDF invoicing, email-to-task automation, and cross-platform API bridges.',
    keyFeatures: [
      'Custom Drag-and-Drop Business Logic & Approval Workflows',
      'AI-Powered Document OCR (Invoices, Receipts, Contracts)',
      'Automated Client Billing, Payment Reminders & E-Invoicing',
      'Staff Task Allocation & SLA Performance Dashboards',
      'Third-Party API Integrations (Google Workspace, Stripe, Quickbooks)',
      'Custom Role-Based Permissions & Security Audit Logs'
    ],
    impactStats: [
      { label: 'Manual Data Entry Cut', value: '90%' },
      { label: 'Invoice Processing Time', value: '< 2 Mins' },
      { label: 'Operational Cost Reduction', value: '35%' }
    ],
    targetAudience: 'Professional Services, Accounting Firms, Real Estate Agencies, Manufacturing SMEs',
    dashboardPreview: {
      title: 'WorkflowAutomate Business Engine',
      metrics: [
        { label: 'Automated Tasks Run', value: '8,420', change: 'Last 30 days' },
        { label: 'OCR Invoices Processed', value: '1,240', change: '99.4% accuracy' },
        { label: 'Pending Approval Tasks', value: '4 Items', change: 'Action required' },
        { label: 'Estimated Hours Saved', value: '340 hrs', change: 'Equal to 2 FTEs' }
      ],
      mockTable: [
        { col1: 'Workflow: Vendor Invoice OCR', col2: 'Parsed $4,200 invoice from TechSupplies Inc', status: 'Auto-Approved' },
        { col1: 'Workflow: Client Onboarding', col2: 'Generated NDA + Sent WhatsApp Welcome Packet', status: 'Completed' },
        { col1: 'Workflow: Monthly Financial Audit', col2: 'Reconciled 480 bank transactions', status: 'In Progress' },
        { col1: 'Workflow: SLA Escalate Alert', col2: 'Escalated ticket #402 to Department Lead', status: 'Notified' }
      ]
    }
  },
  {
    id: 'texflow',
    name: 'TexFlow Textile & Mill ERP',
    tagline: 'End-to-End Yarn, Loom, Dyeing, Cutting & Garment Dispatch Management',
    sector: 'Textiles & Manufacturing',
    badge: 'Textile Industry ERP',
    description: 'Built specifically for spinning mills, weaving units, dyeing houses, and apparel manufacturers. Track yarn lots, loom beam efficiency, shade matching QC, GSM wastage, and GST/export dispatch in real time.',
    keyFeatures: [
      'Yarn Inventory, Cone Weight & Loom Beam Allocation',
      'Dyeing Batch Recipe Management & Shade Lot QC',
      'Cut-to-Pack Garment Production & Piece-Rate Payroll',
      'GSM Shrinkage & Fabric Wastage Analytics',
      'Job-Work Challan, GST E-Invoicing & Export Packing Lists',
      'Automated WhatsApp Buyer Order & Dispatch Status'
    ],
    impactStats: [
      { label: 'Fabric Wastage Cut', value: '22%' },
      { label: 'Loom Efficiency Gain', value: '+14%' },
      { label: 'Lot Traceability', value: '100%' }
    ],
    targetAudience: 'Textile Mills, Dyeing & Processing Houses, Garment Exporters & Weaving Units',
    dashboardPreview: {
      title: 'TexFlow Mill & Production Control',
      metrics: [
        { label: 'Active Looms Running', value: '148 / 156', change: '94.8% efficiency' },
        { label: 'Dye Lot Shade Pass Rate', value: '99.6%', change: 'Lab QC verified' },
        { label: 'Yarn Stock On Floor', value: '42.4 Tons', change: '18 active batches' },
        { label: 'Export Orders Dispatched', value: '28 Lots', change: 'Zero delay' }
      ],
      mockTable: [
        { col1: 'Lot #TX-409 · Cotton 40s Combed', col2: 'Weaving Hall B · 12 Beams Active', status: 'Running' },
        { col1: 'Dye Batch #DB-118 · Navy 04', col2: 'Spectrophotometer Delta-E: 0.42', status: 'QC Approved' },
        { col1: 'Cutting Order #CO-882', col2: '3,400 pcs Polo Tee · Wastage 3.1%', status: 'Completed' },
        { col1: 'Job Work Challan #JW-304', col2: 'Finishing Unit B -> Main Warehouse', status: 'In Transit' }
      ]
    }
  },
  {
    id: 'visionguard',
    name: 'VisionGuard AI Camera Intelligence',
    tagline: 'Real-Time CCTV Activity Detection, Safety Alerts & Automated Shift Reports',
    sector: 'AI Vision & Intelligence',
    badge: 'Edge AI Vision',
    description: 'Turn existing IP/CCTV cameras into intelligent operational sensors. VisionGuard AI detects human activity, PPE compliance, restricted-zone intrusion, floor bottlenecks, and compiles daily AI video summary reports.',
    keyFeatures: [
      'Real-Time Human Activity & Posture Recognition on CCTV',
      'PPE Helmet, Vest & Restricted Hazard Zone Alerts',
      'Automated Loitering, Intrusion & Crowd Density Triggers',
      'Daily AI Video Event Logs & Visual Summary Digests',
      'Works with Existing RTSP / ONVIF IP Cameras (Edge or Cloud)',
      'Instant Snapshot & Clip Alerts on WhatsApp & Dashboard'
    ],
    impactStats: [
      { label: 'Edge Inference Latency', value: '< 65ms' },
      { label: 'Safety Incident Drop', value: '41%' },
      { label: 'Manual CCTV Review Cut', value: '92%' }
    ],
    targetAudience: 'Factories, Textile Mills, School Campuses, Warehouses & Industrial Parks',
    dashboardPreview: {
      title: 'VisionGuard AI Camera & Activity Monitor',
      metrics: [
        { label: 'Active AI Camera Feeds', value: '64 Feeds', change: 'RTSP 1080p live' },
        { label: 'Activities Classified Today', value: '18,920', change: '99.1% confidence' },
        { label: 'Open Safety Alerts', value: '2 Active', change: 'WhatsApp notified' },
        { label: 'Daily Summary Generated', value: '06:00 PM', change: '142 clips indexed' }
      ],
      mockTable: [
        { col1: 'Cam #04 · Dyeing Floor Entry', col2: 'PPE Verification: 14/14 Staff Compliant', status: 'Normal' },
        { col1: 'Cam #11 · Loading Bay', col2: 'Forklift + Pedestrian Proximity Detected', status: 'Alert Sent' },
        { col1: 'Cam #02 · Main Campus Gate', col2: 'After-hours motion verified & logged', status: 'Indexed' },
        { col1: 'AI Shift Summary Report', col2: '8-hour activity digest compiled (4 highlights)', status: 'Ready' }
      ]
    }
  },
  {
    id: 'briefmind',
    name: 'BriefMind AI Report Summary',
    tagline: 'Automated Executive Summaries, Document OCR & Natural-Language Operational Insights',
    sector: 'AI Vision & Intelligence',
    badge: 'AI Intelligence',
    description: 'Stop reading 40-page spreadsheets and raw camera logs. BriefMind AI connects to your ERP, CCTV alerts, and PDF invoices to deliver crisp daily AI report summaries and actionable KPI briefings.',
    keyFeatures: [
      'Automated Daily Shift, Sales & Production Report Summaries',
      'Multi-Page PDF, Invoice & Ledger OCR Extraction (< 2s)',
      'Cross-System Anomaly Highlighting (Revenue, Stock, Camera Events)',
      'Natural-Language Q&A Over Company Operational Data',
      'Scheduled Executive Briefings on WhatsApp & Email',
      'Role-Based Data Access & Private VPC Deployment'
    ],
    impactStats: [
      { label: 'Reporting Time Saved', value: '88%' },
      { label: 'OCR Precision', value: '99.4%' },
      { label: 'Summary Generation', value: '< 3 sec' }
    ],
    targetAudience: 'Founders, Plant Directors, School Principals, Finance & Operations Heads',
    dashboardPreview: {
      title: 'BriefMind AI Executive Intelligence',
      metrics: [
        { label: 'Reports Summarized Today', value: '312', change: '1,840 pages parsed' },
        { label: 'Anomalies Flagged', value: '7 Items', change: 'Actionable bullets' },
        { label: 'WhatsApp Digests Sent', value: '48 Leaders', change: '08:00 AM daily' },
        { label: 'Query Response Time', value: '1.4 sec', change: 'Private LLM core' }
      ],
      mockTable: [
        { col1: 'Daily Textile Mill Digest', col2: '148 looms · 3.1% wastage · 2 shade holds', status: 'Summarized' },
        { col1: 'Campus Finance & Attendance Brief', col2: '98.3% attendance · $18.4k fee inflow', status: 'Delivered' },
        { col1: 'VisionGuard 24h Safety Summary', col2: '142 events compressed to 3 key clips', status: 'Verified' },
        { col1: 'Vendor GST Invoice Batch #91', col2: '42 PDFs extracted & matched to POs', status: 'Synced' }
      ]
    }
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'custom-software',
    title: 'Custom Enterprise Software Engineering',
    shortDesc: 'Tailor-made web, mobile, and cloud software applications architected precisely to your operational workflows.',
    detailedDesc: 'When off-the-shelf software falls short, ManageMax Solutions Pvt Ltd builds dedicated scalable software solutions from scratch. We partner with your operational leads to analyze pain points, design scalable databases, write clean TypeScript/Node code, and deliver resilient web & mobile apps.',
    iconName: 'Code2',
    deliverables: [
      'Full Stack Web Applications (React, Node.js, Next.js, Express)',
      'Native & Cross-Platform Mobile Apps (iOS & Android)',
      'Scalable RESTful & GraphQL Microservices Architecture',
      'Enterprise Database Architecture & Security Audit'
    ],
    techStack: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'Docker', 'AWS/GCP'],
    idealFor: 'Growing enterprises, specialized businesses, and organizations requiring bespoke workflow software.'
  },
  {
    id: 'whatsapp-integration',
    title: 'WhatsApp Business API & Conversational AI',
    shortDesc: 'Official Meta WhatsApp API setup, automated notification engines, and intelligent customer support bots.',
    detailedDesc: 'Connect with your customers on the channel they use every minute. We implement official Meta WhatsApp Business API channels, integrate rich media templates, design AI-assisted conversational bots, and connect WhatsApp directly into your ERP or CRM.',
    iconName: 'MessageSquareText',
    deliverables: [
      'Official Meta WhatsApp Business Account Provisioning & Green Tick Guidance',
      'Automated Transactional Alert Triggers (ERP/CRM Webhooks)',
      'Multi-Agent Shared Inbox for Customer Service Reps',
      'Conversational AI Chatbot with Custom Business Knowledge Base'
    ],
    techStack: ['Meta WhatsApp Cloud API', 'Webhooks', 'Node.js', 'Gemini AI', 'Redis'],
    idealFor: 'Schools, Hospitals, E-commerce, Logistics providers, and SMEs wanting automated client communication.'
  },
  {
    id: 'managed-it-saas',
    title: 'Managed SaaS & Institutional Software Solutions',
    shortDesc: 'Turnkey deployment and ongoing administrative management of EduPulse School ERP, CareMatrix, and LogiTrack.',
    detailedDesc: 'We don\'t just license software; we provide end-to-end setup, data migration, staff training, and 24/7 dedicated system administration. Let ManageMax handle the IT infrastructure so your institution can focus on core operations.',
    iconName: 'ServerHandshake',
    deliverables: [
      'Turnkey Onboarding & Legacy Data Migration',
      'Custom Field Configuration & Departmental Setup',
      'On-site or Remote Staff Training & Certification Workshops',
      '24/7 Managed Server Administration & Security Patching'
    ],
    techStack: ['EduPulse ERP', 'CareMatrix Health OS', 'LogiTrack', 'Cloud Run', 'Kubernetes'],
    idealFor: 'Educational institutions, hospitals, retail networks seeking fully managed software without IT overhead.'
  },
  {
    id: 'business-automation',
    title: 'Business Process & Workflow Automation',
    shortDesc: 'Eliminate manual paperwork, redundant data entry, and slow approval bottlenecks with automated pipelines.',
    detailedDesc: 'We inspect your daily administrative workflows—from invoice processing and student registration to inventory dispatch—and deploy robotic automation tools that execute tasks automatically across your business tools.',
    iconName: 'Zap',
    deliverables: [
      'Document OCR & Automated Data Extraction Pipelines',
      'Automated Invoicing & Payment Gateway Integrations',
      'Cross-Tool Synchronization (Google Workspace, ERPs, CRMs)',
      'Real-Time Operational Escalation Alerts & Telegram/WhatsApp Triggers'
    ],
    techStack: ['Node.js', 'Python OCR', 'Webhooks', 'REST APIs', 'Cloud Functions'],
    idealFor: 'SMEs, accounting firms, logistics coordinators, administrative departments.'
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Infrastructure, DevOps & Security',
    shortDesc: 'High-availability cloud hosting setup, CI/CD deployment pipelines, and ISO/HIPAA security hardening.',
    detailedDesc: 'Ensure your critical business software never goes down during peak exam hours or holiday sale surges. ManageMax builds auto-scaling cloud infrastructure on AWS and Google Cloud Platform with automated backups and robust security.',
    iconName: 'CloudCog',
    deliverables: [
      'Auto-scaling Kubernetes / Serverless Container Deployment',
      'Continuous Integration & Deployment (CI/CD) Automated Pipelines',
      'Database Replication, Daily Backups & Disaster Recovery',
      'HIPAA / GDPR / ISO 27001 Compliance Hardening'
    ],
    techStack: ['AWS', 'Google Cloud', 'Docker', 'Terraform', 'GitHub Actions', 'PostgreSQL'],
    idealFor: 'Companies scaling up software infrastructure with strict reliability requirements.'
  },
  {
    id: 'maintenance-support',
    title: '24/7 Software Maintenance & IT Support',
    shortDesc: 'Proactive monitoring, bug fixing, performance optimization, and guaranteed SLA support contracts.',
    detailedDesc: 'Keep your software running at peak performance. Our dedicated engineering support desk monitors system health round-the-clock, resolves user support tickets, and releases continuous feature updates.',
    iconName: 'ShieldCheck',
    deliverables: [
      'Guaranteed SLA Response Times (down to 15-minute critical response)',
      'Continuous Security Monitoring & Vulnerability Patching',
      'Monthly Performance Optimization & Database Indexing',
      'Dedicated Technical Account Manager'
    ],
    techStack: ['Datadog', 'Prometheus', 'Sentry', 'PagerDuty', 'Freshdesk'],
    idealFor: 'Organizations relying on mission-critical software where downtime translates to financial loss.'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'st-xaviers',
    title: 'Digitizing 4,500 Student Operations & Fee Workflows',
    clientName: 'St. Xavier\'s International Academy',
    sector: 'Education',
    summary: 'Replaced fragmented paper registers and manual fee collection with EduPulse ERP and automated WhatsApp parent alerts across 3 campuses.',
    challenge: 'St. Xavier\'s faced long parent queues during fee submission deadlines, delayed student absence reporting, and manual report card generation taking teachers over 3 weeks per semester.',
    solutionProvided: 'ManageMax deployed EduPulse ERP with RFID gate attendance, integrated payment gateways for online fee payments, and established an automated WhatsApp notification channel for parents.',
    metrics: [
      { label: 'Parent Queue Time Saved', value: '82%' },
      { label: 'Fee Collection On-Time Rate', value: '94%' },
      { label: 'Teacher Admin Hours Saved', value: '140 hrs/mo' }
    ],
    techUsed: ['EduPulse ERP', 'WhatsApp Cloud API', 'RFID Gateway', 'React', 'Node.js'],
    testimonial: {
      quote: 'EduPulse transformed how our school communicates with 4,500+ parents. Attendance alerts hit parent WhatsApp accounts within 30 seconds of students scanning their badges at the gate!',
      author: 'Fr. Thomas Varghese',
      role: 'Principal & Director',
      organization: 'St. Xavier\'s International Academy'
    },
    featured: true
  },
  {
    id: 'apex-hospital',
    title: 'Modernizing Patient OPD Queues & EHR for 250-Bed Multispecialty',
    clientName: 'Apex City Hospital',
    sector: 'Healthcare',
    summary: 'Implemented CareMatrix Health OS to streamline patient OPD registration, electronic health records, and pharmacy inventory.',
    challenge: 'Overcrowded reception lobbies, missing paper medical records, and delayed diagnostic lab billing resulted in patient dissatisfaction and revenue leakage.',
    solutionProvided: 'Deployed CareMatrix Health OS with token queue display monitors, digitizing EHR prescriptions with doctor tablet interfaces and automated WhatsApp appointment tokens.',
    metrics: [
      { label: 'Average OPD Wait Time', value: 'Reduced from 45m to 12m' },
      { label: 'Patient Satisfaction Score', value: '4.8 / 5.0' },
      { label: 'Billing Error Reduction', value: '99.4%' }
    ],
    techUsed: ['CareMatrix Health OS', 'EHR System', 'Node.js', 'PostgreSQL', 'WhatsApp API'],
    testimonial: {
      quote: 'CareMatrix restored order to our OPD lobby. Doctors now access complete patient medical histories in two clicks, and patients receive live token updates on WhatsApp while waiting comfortably.',
      author: 'Dr. Meera Kapoor',
      role: 'Chief Medical Officer',
      organization: 'Apex City Hospital'
    },
    featured: true
  },
  {
    id: 'omni-retail',
    title: 'Real-Time Inventory & WhatsApp Delivery Tracking for 35 Outlets',
    clientName: 'OmniExpress Retail & Logistics',
    sector: 'Retail & Logistics',
    summary: 'Connected 35 retail outlets and 2 central fulfillment hubs using LogiTrack Retail Hub and live WhatsApp dispatch notifications.',
    challenge: 'Inconsistent stock visibility across stores caused stock-outs during peak weekends, and buyers called customer care repeatedly for order delivery updates.',
    solutionProvided: 'Implemented LogiTrack real-time inventory management with automated re-order points, coupled with WhatsApp delivery tracking links sent directly upon dispatch.',
    metrics: [
      { label: 'Stock-Out Prevention', value: '76% Improvement' },
      { label: 'Support Calls Reduced', value: '68%' },
      { label: 'Inventory Turnover Speed', value: '2.4x' }
    ],
    techUsed: ['LogiTrack 360', 'Multi-store POS', 'WhatsApp API', 'Docker', 'Cloud Run'],
    testimonial: {
      quote: 'ManageMax solved our biggest nightmare—stock discrepancy. Now when an item is sold in Store #04, central inventory reflects it instantly. Buyers love the live WhatsApp tracking!',
      author: 'Sanjay Malhotra',
      role: 'Head of Supply Chain',
      organization: 'OmniExpress Retail'
    },
    featured: true
  },
  {
    id: 'finserve-bot',
    title: 'Automating 10,000 Daily Customer Queries via WhatsApp API',
    clientName: 'FinServe Financial Solutions',
    sector: 'Fintech',
    summary: 'Engineered an enterprise conversational WhatsApp bot with bank-grade security to verify eligibility and process instant loan queries.',
    challenge: 'FinServe\'s call center was overwhelmed with routine status queries, causing high drop-offs and long response times for high-value leads.',
    solutionProvided: 'Custom WhatsApp Business API bot with automated document verification workflows, multi-agent live chat escalation, and instant status lookups.',
    metrics: [
      { label: 'Auto-Resolved Queries', value: '81%' },
      { label: 'First Response Time', value: 'Instant (< 2s)' },
      { label: 'Cost Per Query Handled', value: 'Cut by 72%' }
    ],
    techUsed: ['Connect360 WhatsApp API', 'Gemini AI', 'Node.js', 'Express', 'Redis'],
    testimonial: {
      quote: 'The WhatsApp bot built by ManageMax handles thousands of daily customer inquiries effortlessly. Our human support team now focuses exclusively on complex loan underwriting.',
      author: 'Ananya Sharma',
      role: 'VP of Digital Transformation',
      organization: 'FinServe Financial'
    },
    featured: false
  },
  {
    id: 'suraj-textiles',
    title: 'Loom Efficiency, Dye-Lot QC & AI Safety Across 150+ Looms',
    clientName: 'Suraj Weaving & Textile Mills',
    sector: 'Retail & Logistics',
    summary: 'Deployed TexFlow ERP and VisionGuard AI cameras to eliminate dye-lot mismatches, track yarn wastage, and generate automated daily shift summaries.',
    challenge: 'Unmonitored yarn wastage, shade variations across dye batches, and manual shift reporting cost the mill hours of rework every week.',
    solutionProvided: 'ManageMax rolled out TexFlow ERP for end-to-end batch traceability paired with VisionGuard AI camera alerts and BriefMind 8 AM shift digests.',
    metrics: [
      { label: 'Fabric Wastage Cut', value: '22%' },
      { label: 'Loom Efficiency', value: '94.8%' },
      { label: 'Shift Reporting Time', value: '< 1 min' }
    ],
    techUsed: ['TexFlow ERP', 'VisionGuard AI', 'BriefMind AI'],
    testimonial: {
      quote: 'TexFlow cut our fabric wastage by 22% in the first quarter, and VisionGuard sends our plant heads an automated daily summary every evening without manual spreadsheets.',
      author: 'Rajeshwari Devi',
      role: 'Managing Director',
      organization: 'Suraj Textile Mills'
    },
    featured: true
  }
];

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-01',
    title: 'Senior Full-Stack Engineer (React + Node.js)',
    department: 'Engineering',
    location: 'Hybrid (Tech Park)',
    type: 'Full-time',
    experience: '4+ Years',
    salaryRange: '$90,000 - $130,000 / yr',
    description: 'Lead the architecture and feature enhancement of our core SaaS products (EduPulse ERP & CareMatrix Health OS). You will build high-throughput APIs, optimize React frontend performance, and craft delightful enterprise user interfaces.',
    requirements: [
      'Strong proficiency in TypeScript, React 18+, Node.js (Express), and SQL/NoSQL databases',
      'Experience building or integrating RESTful APIs and real-time WebSockets',
      'Familiarity with containerized deployments (Docker, Kubernetes/Cloud Run)',
      'Passion for building accessible, clean UI/UX with modern Tailwind CSS'
    ],
    responsibilities: [
      'Design, write, and maintain clean TypeScript code across frontend and backend microservices',
      'Collaborate with Product Managers to break down complex institutional requirements into robust technical architecture',
      'Conduct code reviews, write unit tests, and mentor junior engineers',
      'Optimize database queries and system response times'
    ]
  },
  {
    id: 'job-02',
    title: 'WhatsApp API & Integration Specialist',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
    experience: '3+ Years',
    salaryRange: '$80,000 - $115,000 / yr',
    description: 'Specialize in Meta WhatsApp Business Cloud API integration, webhooks engineering, conversational bot flows, and high-volume message queue processing.',
    requirements: [
      'Deep hands-on experience with Meta WhatsApp Business Cloud API or BSP platforms (Twilio, Gupshup)',
      'Expertise in Node.js, Webhooks, Redis rate-limiting, and async queue workers (BullMQ)',
      'Experience integrating AI LLM models (Gemini / OpenAI) into chatbot conversation trees',
      'Strong understanding of Meta template submission guidelines and green tick verification'
    ],
    responsibilities: [
      'Architect and scale the Connect360 WhatsApp suite handling millions of daily notifications',
      'Build custom Webhook triggers linking EduPulse, CareMatrix, and external CRM systems to WhatsApp',
      'Monitor message delivery SLAs, throughput, and error recovery channels',
      'Assist client technical teams during API onboarding'
    ]
  },
  {
    id: 'job-03',
    title: 'Healthcare & EdTech Product Manager',
    department: 'Product',
    location: 'Hybrid (Tech Park)',
    type: 'Full-time',
    experience: '5+ Years',
    salaryRange: '$100,000 - $140,000 / yr',
    description: 'Drive the product vision, roadmap, and user research for CareMatrix Health OS and EduPulse School ERP. Interface directly with school principals and hospital medical directors.',
    requirements: [
      'Proven track record as a B2B SaaS Product Manager in Healthcare, EdTech, or Enterprise ERP domains',
      'Ability to translate complex domain workflows (e.g. OPD billing, exam grading formulas) into intuitive wireframes',
      'Experience conducting user interviews, sprint planning, and data-driven prioritization',
      'Familiarity with compliance standards (HIPAA, GDPR)'
    ],
    responsibilities: [
      'Define clear product requirements (PRDs), user stories, and feature acceptance criteria',
      'Work closely with engineering, design, and customer success teams to deliver on feature milestones',
      'Analyze product usage telemetry to identify feature adoption gaps and optimization opportunities'
    ]
  },
  {
    id: 'job-04',
    title: 'Solutions Architect & Technical Lead',
    department: 'Solutions & Sales',
    location: 'On-site',
    type: 'Full-time',
    experience: '6+ Years',
    salaryRange: '$120,000 - $160,000 / yr',
    description: 'Partner with enterprise clients to scope custom software architecture, design multi-tenant cloud systems, and lead high-impact technical proposals.',
    requirements: [
      'Background in software engineering architecture with expertise in cloud native systems',
      'Exceptional communication skills to present technical solutions to C-suite executives',
      'Hands-on knowledge of security standards, system integration patterns, and cloud cost optimization',
      'Experience writing detailed technical proposals and RFPs'
    ],
    responsibilities: [
      'Lead technical discovery sessions with prospective clients to understand software needs',
      'Design high-level architecture blueprints for custom software and enterprise SaaS deployments',
      'Guide engineering teams during initial project kickoff to ensure architectural fidelity'
    ]
  }
];

export const WHATSAPP_TEMPLATES: WhatsAppTemplate[] = [
  {
    id: 'tpl-01',
    title: 'School Attendance & Absence Notice',
    category: 'Education / School ERP',
    templateName: 'edupulse_attendance_alert',
    samplePayload: {
      recipient: '+1 (555) 019-2831',
      parameters: {
        student_name: 'Alexander Smith',
        grade: 'Grade 10-B',
        status: 'Unexcused Absence',
        time: '08:45 AM',
        school_name: 'St. Xavier\'s Academy'
      }
    },
    description: 'Triggers immediately when a student is marked absent at morning roll call or RFID gate scan.'
  },
  {
    id: 'tpl-02',
    title: 'School Fee Receipt & Payment Link',
    category: 'Education / School ERP',
    templateName: 'edupulse_fee_receipt',
    samplePayload: {
      recipient: '+1 (555) 019-2831',
      parameters: {
        parent_name: 'Mrs. Smith',
        amount: '$450.00',
        term: 'Term 3 Tuition',
        receipt_no: '#REC-8892',
        link: 'https://xyz.tech/r/8892'
      }
    },
    description: 'Sends instant digital PDF receipts and reminder links for pending school tuition fees.'
  },
  {
    id: 'tpl-03',
    title: 'Clinic OPD Appointment Token',
    category: 'Healthcare / Clinic',
    templateName: 'carematrix_opd_token',
    samplePayload: {
      recipient: '+1 (555) 019-2831',
      parameters: {
        patient_name: 'Sarah Jenkins',
        doctor_name: 'Dr. Robert Vance',
        token_no: '#14',
        dept: 'Cardiology OPD',
        est_time: '03:30 PM'
      }
    },
    description: 'Notifies patients of their appointment token and live wait queue status to reduce clinic overcrowding.'
  },
  {
    id: 'tpl-04',
    title: 'Retail Order Dispatch & GPS Track',
    category: 'Retail & Delivery',
    templateName: 'logitrack_dispatch_alert',
    samplePayload: {
      recipient: '+1 (555) 019-2831',
      parameters: {
        customer_name: 'David Lee',
        order_id: '#ORD-90210',
        items_count: '3 items',
        carrier: 'Express Logistics',
        track_url: 'https://xyz.tech/t/90210'
      }
    },
    description: 'Sends automated tracking links and live delivery updates when an order leaves the warehouse.'
  }
];
