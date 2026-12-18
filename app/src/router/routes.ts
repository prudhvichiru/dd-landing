import type { ComponentType } from 'react';
import { HomePage } from '@/pages/HomePage';
import { StoryPage } from '@/pages/about/StoryPage';
import { TeamPage } from '@/pages/about/TeamPage';
import { PartnersPage } from '@/pages/about/PartnersPage';
import { TechnologyPage } from '@/pages/TechnologyPage';
import { SupportPage } from '@/pages/SupportPage';
import { PatientsPage } from '@/pages/support/PatientsPage';
import { CliniciansPage } from '@/pages/support/CliniciansPage';
import { NursingHomesPage } from '@/pages/support/NursingHomesPage';
import { NursesOTsPage } from '@/pages/support/NursesOTsPage';
import { ScreeningPage } from '@/pages/ScreeningPage';
import { ConferencePage } from '@/pages/ConferencePage';
import { VideosPage } from '@/pages/VideosPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { PrivacyPage } from '@/pages/PrivacyPage';
import { TermsPage } from '@/pages/TermsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';


export interface RouteDef {
  key: string;
  group: string;
  title: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: ComponentType<any>;
}

export const routes: Record<string, RouteDef> = {
  'home': { key: 'home', group: 'home', title: 'Dementia Diagnostics — Better access. Earlier answers.', component: HomePage },
  'about-story': { key: 'about-story', group: 'about', title: 'Our Story — Dementia Diagnostics', component: StoryPage },
  'about-team': { key: 'about-team', group: 'about', title: 'Our Team — Dementia Diagnostics', component: TeamPage },
  'about-partners': { key: 'about-partners', group: 'about', title: 'Our Partners — Dementia Diagnostics', component: PartnersPage },
  // legacy keys for backward compat
  'story': { key: 'about-story', group: 'about', title: 'Our Story — Dementia Diagnostics', component: StoryPage },
  'team': { key: 'about-team', group: 'about', title: 'Our Team — Dementia Diagnostics', component: TeamPage },
  'partners': { key: 'about-partners', group: 'about', title: 'Our Partners — Dementia Diagnostics', component: PartnersPage },
  'technology': { key: 'technology', group: 'technology', title: 'Our Technology — Dementia Diagnostics', component: TechnologyPage },
  'support': { key: 'support', group: 'support', title: 'Who We Support — Dementia Diagnostics', component: SupportPage },
  'patients': { key: 'patients', group: 'support', title: 'Patients & Families — Dementia Diagnostics', component: PatientsPage },
  'clinicians': { key: 'clinicians', group: 'support', title: 'GPs & Geriatricians — Dementia Diagnostics', component: CliniciansPage },
  'nursing-homes': { key: 'nursing-homes', group: 'support', title: 'Residential Aged Care — Dementia Diagnostics', component: NursingHomesPage },
  'nurses-ots': { key: 'nurses-ots', group: 'support', title: 'Nurses & OTs — Dementia Diagnostics', component: NursesOTsPage },
  'screening': { key: 'screening', group: 'screening', title: 'Cognitive Screening — Dementia Diagnostics', component: ScreeningPage },
  'conference': { key: 'conference', group: 'conference', title: 'Conference — Dementia Diagnostics', component: ConferencePage },
  'videos': { key: 'videos', group: 'videos', title: 'Conference Videos — Dementia Diagnostics', component: VideosPage },
  'register': { key: 'register', group: 'register', title: 'Register Your Interest — Dementia Diagnostics', component: RegisterPage },
  'privacy': { key: 'privacy', group: 'privacy', title: 'Privacy Policy — Dementia Diagnostics', component: PrivacyPage },
  'terms': { key: 'terms', group: 'terms', title: 'Terms of Use — Dementia Diagnostics', component: TermsPage },
};

export const notFoundRoute: RouteDef = {
  key: 'not-found',
  group: 'home',
  title: 'Page not found — Dementia Diagnostics',
  component: NotFoundPage,
};
