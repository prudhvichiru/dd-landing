import type { SiteConfig } from '@/types';

/** Single source of truth for all content shown on the site.
 *  Mirrors the legacy window.DD_CONFIG so content/behaviour is identical. */
export const site: SiteConfig = {
  services: {
    platform:          { label: 'Dementia Diagnostics platform',   status: 'planned' },
    enquiries:         { label: 'Online enquiries',                status: 'planned' },
    screening:         { label: 'Cognitive screening service',     status: 'planned' },
    assessment:        { label: 'Clinical assessment and diagnosis', status: 'planned' },
    nursingHomes:      { label: 'Nursing home partnerships',       status: 'planned' },
    clinicianRoles:    { label: 'GP and geriatrician opportunities', status: 'planned' },
    alliedRoles:       { label: 'Nurse and OT opportunities',      status: 'planned' },
    research:          { label: 'Research collaborations',         status: 'planned' },
    conferenceVideos:  { label: 'Conference videos',               status: 'planned' },
    conference:        { label: 'Next conference',                 status: 'planned' },
  },
  patientAvailability:
    'The clinical service is not yet accepting bookings. You can register your interest and we will contact you when it opens.',
  forms: {
    endpoint: null,
    timeoutMs: 15000,
    routing: {
      patient: 'Patient services',
      gp: 'Clinical network',
      geriatrician: 'Clinical network',
      nursingHome: 'Partnerships',
      nurse: 'Workforce',
      ot: 'Workforce',
      conference: 'Conference team',
      research: 'Research team',
      other: 'General enquiries',
    },
  },
  screening: {
    clinicalWorkflowApproved: false,
    privacyAssessmentApproved: false,
    operationsApproved: false,
    secureTestUrl: null,
    fee: null,
  },
  payments: { provider: null, checkoutUrl: null },
  contact: {
    general:      { email: null, phone: null },
    patients:     { email: null, phone: null },
    clinicians:   { email: null, phone: null },
    nursingHomes: { email: null, phone: null },
    conference:   { email: null, phone: null },
    address: null,
  },
  social: [],
  team: [
    { role: 'Founder / Clinical Lead', placeholder: true },
    { role: 'Clinical Director',       placeholder: true },
    { role: 'Technology Lead',         placeholder: true },
  ],
  partners: [],
  videos: [],
  conference: {
    proposedTiming: 'April or May 2027',
    confirmedDate: null,
    venue: null,
    programmeUrl: null,
    speakers: [],
  },
  milestones: [
    { title: 'Project established', text: 'Clinicians identify gaps in dementia care pathways.', date: null },
    { title: 'Co-design begins', text: 'Early conversations with patients, carers and health professionals.', date: null },
    { title: 'Inaugural conference', text: 'Bringing together clinicians, researchers and aged-care providers.', date: null },
    { title: 'Platform in development', text: 'Secure registration and care-coordination features being built.', date: null },
    { title: 'Service launch', text: 'Opening clinical service and cognitive screening to the public.', date: null },
  ],
};

export const STATUS_LABEL: Record<string, string> = {
  'available': 'Available Now',
  'register': 'Register Your Interest',
  'coming-soon': 'Coming Soon',
  'planned': 'Planned for Launch',
};
