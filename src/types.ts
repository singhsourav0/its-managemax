export type PageType = 
  | 'home' 
  | 'products' 
  | 'edupulse'
  | 'carematrix'
  | 'logitrack'
  | 'connect360'
  | 'workflowautomate'
  | 'solutions'
  | 'solutions-education'
  | 'solutions-healthcare'
  | 'solutions-retail'
  | 'solutions-sme'
  | 'services' 
  | 'portfolio' 
  | 'whatsapp' 
  | 'estimator' 
  | 'about' 
  | 'careers' 
  | 'contact';

export interface SaaSProduct {
  id: string;
  name: string;
  tagline: string;
  sector: 'Education' | 'Healthcare' | 'Retail & Logistics' | 'Business Automation' | 'Communication';
  badge: string;
  description: string;
  keyFeatures: string[];
  impactStats: { label: string; value: string }[];
  targetAudience: string;
  demoUrl?: string;
  dashboardPreview: {
    title: string;
    metrics: { label: string; value: string; change: string }[];
    mockTable: { col1: string; col2: string; status: string }[];
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  detailedDesc: string;
  iconName: string;
  deliverables: string[];
  techStack: string[];
  idealFor: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientName: string;
  sector: 'Education' | 'Healthcare' | 'Retail & Logistics' | 'Fintech' | 'SME Business';
  summary: string;
  challenge: string;
  solutionProvided: string;
  metrics: { label: string; value: string }[];
  techUsed: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
    organization: string;
  };
  featured: boolean;
}

export interface JobOpening {
  id: string;
  title: string;
  department: 'Engineering' | 'Product' | 'Solutions & Sales' | 'Design' | 'DevOps';
  location: 'Remote' | 'Hybrid (Tech Park)' | 'On-site';
  type: 'Full-time' | 'Contract';
  experience: string;
  salaryRange: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
}

export interface WhatsAppTemplate {
  id: string;
  title: string;
  category: 'Education / School ERP' | 'Healthcare / Clinic' | 'Retail & Delivery' | 'Support Bot';
  templateName: string;
  samplePayload: {
    recipient: string;
    parameters: Record<string, string>;
  };
  description: string;
}

export interface EstimatorConfig {
  sector: string;
  userCount: number;
  modulesSelected: string[];
  whatsappIntegration: boolean;
  cloudHosting: 'Managed Cloud' | 'On-Premise' | 'Hybrid';
  slaSupport: 'Standard 8x5' | 'Enterprise 24/7 Dedicated';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  recommendedProduct?: string;
  estimatedTimeline?: string;
  suggestedModules?: string[];
  timestamp: string;
}
