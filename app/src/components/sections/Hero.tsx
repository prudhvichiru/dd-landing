import { Button } from '@/components/common/Button';
import { Icon } from '@/components/common/Icon';
import { HeroArt } from './HeroArt';

export function Hero() {
  return (
    <section className="hero relative overflow-hidden bg-[var(--c-navy)] text-white" style={{ minHeight: '85vh' }}>
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #b2ffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Blob decorations */}
      <span aria-hidden="true" className="absolute top-[-80px] right-[-80px] w-[420px] h-[420px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(60,47,150,0.6) 0%, transparent 70%)' }} />
      <span aria-hidden="true" className="absolute bottom-[-60px] left-[-60px] w-[300px] h-[300px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(44,31,140,0.5) 0%, transparent 70%)' }} />

      <div className="wrap relative z-10 flex flex-col lg:flex-row items-center gap-12 py-[clamp(48px,6vw,80px)]">
        {/* Copy */}
        <div className="flex-1 max-w-[600px]">
          <p className="overline-light mb-4">A Virtual Memory Clinic for Regional Australia</p>
          <h1 className="text-white mb-6" style={{ fontSize: 'clamp(34px,5.2vw,60px)', lineHeight: 1.08, fontWeight: 700, letterSpacing: '-0.02em' }}>
            Better access.<br />
            Earlier answers.<br />
            More coordinated<br />
            dementia care.
          </h1>
          <p className="lead text-white/70 mb-8" style={{ maxWidth: '54ch' }}>
            Connecting patients, families, GPs, geriatricians and aged-care providers through one technology-enabled
            pathway — from first concern to diagnosis and ongoing care.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="#technology" variant="aqua">
              Explore Our Platform <Icon name="i-arrow" className="w-4 h-4" />
            </Button>
            <Button href="#register" variant="ghost">
              Register Your Interest
            </Button>
          </div>
        </div>

        {/* Art */}
        <figure className="flex-1 w-full max-w-[460px] lg:max-w-[500px]" aria-labelledby="hero-cap">
          <HeroArt />
          <figcaption id="hero-cap" className="sr">
            Illustration: patients, families, GPs, geriatricians, nursing homes, nurses and occupational therapists
            connected through one coordinated platform.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
