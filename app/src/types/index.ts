export type StatusKey = 'available' | 'register' | 'coming-soon' | 'planned';

export type FormCategory = 'patient' | 'gp' | 'nursingHome' | 'nurse' | 'research' | 'screening' | 'conference';

export interface Service { label: string; status: StatusKey; }

export interface Contact { email: string | null; phone: string | null; }

export interface Milestone { title: string; text: string; date: string | null; }

export interface Partner {
  name: string;
  description?: string;
  logo?: string | null;
  url?: string | null;
  permissionOnFile: boolean;
}

export interface Person {
  role?: string;
  name?: string;
  credentials?: string;
  bio?: string;
  photo?: string | null;
  placeholder?: boolean;
}

export type VideoPerspective = 'clinicians' | 'researchers' | 'patients' | 'carers';

export interface Video {
  title: string;
  speaker?: string;
  role?: string;
  perspective?: VideoPerspective;
  duration?: string;
  description?: string;
  thumbnailUrl?: string;
  poster?: string;
  src?: string;
  embed?: string;
  captions?: string;
}

export interface SiteConfig {
  services: Record<string, Service>;
  patientAvailability: string;
  forms: {
    endpoint: string | null;
    timeoutMs?: number;
    routing: Record<string, string>;
  };
  screening: {
    clinicalWorkflowApproved: boolean;
    privacyAssessmentApproved: boolean;
    operationsApproved: boolean;
    secureTestUrl: string | null;
    fee: string | null;
  };
  payments: {
    provider: string | null;
    checkoutUrl: string | null;
  };
  contact: {
    general: Contact;
    patients: Contact;
    clinicians: Contact;
    nursingHomes: Contact;
    conference: Contact;
    address: string | null;
  };
  social: Array<{ name: string; url: string }>;
  team: Person[];
  partners: Partner[];
  videos: Video[];
  conference: {
    proposedTiming?: string;
    confirmedDate?: string | null;
    venue?: string | null;
    programmeUrl?: string | null;
    speakers?: Array<{ name: string; role?: string }>;
  };
  milestones: Milestone[];
}
