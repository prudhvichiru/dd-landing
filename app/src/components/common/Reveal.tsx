import { type ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { useReveal } from '@/hooks/useReveal';

interface Props {
  children: ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export function Reveal({ children, className, as: Tag = 'div' }: Props) {
  const ref = useReveal<HTMLElement>();
  return (
    // @ts-expect-error — dynamic tag
    <Tag ref={ref} className={cn('reveal', className)}>
      {children}
    </Tag>
  );
}
