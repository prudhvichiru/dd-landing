import { Button } from '@/components/common/Button';

interface Props {
  title?: string;
  body?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTABand({
  title = 'Ready to get started?',
  body = 'Join the waitlist or register your interest today. Our clinical team will be in touch when services become available in your area.',
  primaryLabel = 'Register Interest',
  primaryHref = '#register',
  secondaryLabel,
  secondaryHref = '#contact',
}: Props) {
  return (
    <section className="band">
      <div className="band-in">
        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">{title}</h2>
        <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-md mx-auto">{body}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button href={primaryHref} variant="aqua">{primaryLabel}</Button>
          {secondaryLabel && <Button href={secondaryHref} variant="ghost">{secondaryLabel}</Button>}
        </div>
      </div>
    </section>
  );
}
