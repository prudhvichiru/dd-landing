import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';

export function NotFoundPage() {
  return (
    <section className="sec" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="wrap text-center">
        <p className="overline mb-4">404 — Page not found</p>
        <h1 className="mb-4" style={{ fontSize: 'clamp(28px,4vw,48px)' }}>This page doesn't exist</h1>
        <p className="lead muted mb-8 mx-auto" style={{ maxWidth: '42ch' }}>
          The page you were looking for has moved or never existed. Try using the navigation above, or go back to the home page.
        </p>
        <div className="flex justify-center gap-3 flex-wrap">
          <Button href="#home" variant="aqua">
            Go to home <Icon name="i-arrow" className="w-4 h-4" />
          </Button>
          <Button href="#contact" variant="ghost">Contact us</Button>
        </div>
      </div>
    </section>
  );
}
