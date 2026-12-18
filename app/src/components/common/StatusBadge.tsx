import { cn } from '@/utils/cn';
import { statusOf, statusLabel } from '@/utils/status';
import type { StatusKey } from '@/types';

interface Props {
  statusKey?: StatusKey | string;
  className?: string;
}

const keyClass: Record<string, string> = {
  'available': 'status s-available',
  'register': 'status s-register',
  'coming-soon': 'status s-coming-soon',
  'planned': 'status s-planned',
};

export function StatusBadge({ statusKey, className }: Props) {
  const key = statusKey ? statusOf(statusKey as StatusKey) : 'planned';
  return (
    <span className={cn(keyClass[key] ?? 'status s-planned', className)}>
      {statusLabel(key as StatusKey)}
    </span>
  );
}
