import { site, STATUS_LABEL } from '@/config/site.config';
import type { StatusKey } from '@/types';

const VALID: StatusKey[] = ['available', 'register', 'coming-soon', 'planned'];

/** Safe status lookup — unknown keys fall back to 'planned'. */
export function statusOf(key: string): StatusKey {
  const s = site.services[key]?.status;
  return VALID.includes(s) ? s : 'planned';
}

export function statusLabel(key: string): string {
  return STATUS_LABEL[statusOf(key)];
}

export { STATUS_LABEL };
