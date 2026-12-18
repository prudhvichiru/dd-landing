import { PageHero } from '@/components/sections/PageHero';
import { CTABand } from '@/components/sections/CTABand';
import { Reveal } from '@/components/common/Reveal';
import { StatusBadge } from '@/components/common/StatusBadge';
import { site } from '@/config/site.config';

const PERSPECTIVE_LABEL: Record<string, string> = {
  clinicians: 'Clinician',
  researchers: 'Researcher',
  patients: 'Patient',
  carers: 'Carer or family',
};

export function VideosPage() {
  const videos = site.videos || [];

  return (
    <>
      <PageHero
        tag="Conference Videos"
        title="Conference Videos"
        lead="Voices from the Dementia Diagnostics conference — clinicians, researchers, patients and carers sharing perspectives on dementia care."
        variant="videos"
      />

      <section className="sec" aria-labelledby="vid-h">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="overline">Conference perspectives</p>
            <h2 id="vid-h">Voices from the community</h2>
            <StatusBadge statusKey="conferenceVideos" />
          </Reveal>

          <div id="video-grid">
            {videos.length > 0 ? (
              <div className="grid g3">
                {videos.map((v, i) => (
                  <Reveal as="article" key={i} className="card vid-card">
                    <div className="vid-thumb">
                      {v.thumbnailUrl
                        ? <img src={v.thumbnailUrl} alt={`${v.title} thumbnail`} loading="lazy" />
                        : <div className="vid-ph"><svg aria-hidden="true"><use href="#i-play"/></svg></div>
                      }
                    </div>
                    <div className="vid-body">
                      {v.perspective && (
                        <p className="overline">{PERSPECTIVE_LABEL[v.perspective] || v.perspective}</p>
                      )}
                      <h3>{v.title}</h3>
                      {v.speaker && <p className="muted small">{v.speaker}</p>}
                      {v.duration && <p className="small text-[var(--c-muted)]">{v.duration}</p>}
                    </div>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="empty">
                <svg aria-hidden="true"><use href="#i-video"/></svg>
                <h3>Conference videos are being prepared</h3>
                <p>Short videos from our inaugural conference will appear here once speakers have approved them.</p>
                <StatusBadge statusKey="conferenceVideos" />
              </div>
            )}
          </div>
        </div>
      </section>

      <CTABand
        title="Register your interest in the conference"
        body="Hear about videos and future conference events as they're confirmed."
        primaryLabel="Register interest"
        primaryHref="#register-conference"
        secondaryLabel="Contact us"
        secondaryHref="#contact"
      />
    </>
  );
}
