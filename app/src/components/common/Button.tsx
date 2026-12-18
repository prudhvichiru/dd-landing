import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type Variant = 'aqua' | 'ghost' | 'navy' | 'line';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type Props = ButtonProps | AnchorProps;

const variantClass: Record<Variant, string> = {
  aqua: 'btn btn-aqua',
  ghost: 'btn btn-ghost',
  navy: 'btn btn-navy',
  line: 'btn btn-line',
};

const sizeClass: Record<Size, string> = {
  sm: 'text-sm px-5 py-2.5 gap-1.5',
  md: '',
  lg: 'text-base px-8 py-4 gap-3',
};

export function Button({ variant = 'aqua', size = 'md', className, ...rest }: Props) {
  const cls = cn(variantClass[variant], sizeClass[size], className);
  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as AnchorProps;
    return <a href={href} className={cls} {...anchor} />;
  }
  return <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)} />;
}
