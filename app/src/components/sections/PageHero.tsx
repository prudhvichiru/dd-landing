interface Props {
  tag: string;
  title: string;
  lead?: string;
  crumb?: { label: string; href: string };
  variant?: string;
  bgImage?: string;
}

export function PageHero({ tag, title, lead, crumb, variant = '', bgImage }: Props) {
  const style = bgImage
    ? {
        backgroundImage: `linear-gradient(to right, var(--navy) 44%, rgb(20 10 80 / .78) 60%, rgb(20 10 80 / .08) 100%), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center right',
        backgroundRepeat: 'no-repeat',
      }
    : undefined;

  return (
    <section
      className={`phero${variant ? ` phero-${variant}` : ''}`}
      style={style}
    >
      {!bgImage && <span className="blob blob-1" aria-hidden="true" />}
      {!bgImage && <span className="blob blob-2" aria-hidden="true" />}
      <svg className="rays" aria-hidden="true"><use href="#i-rays" /></svg>
      <div className="wrap">
        {bgImage ? (
          <div className="phero-content-left">
            {crumb && (
              <p className="crumb">
                <a href={crumb.href}>{crumb.label}</a> · About us
              </p>
            )}
            <p className="phero-tag">{tag}</p>
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
          </div>
        ) : (
          <>
            {crumb && (
              <p className="crumb">
                <a href={crumb.href}>{crumb.label}</a> · About us
              </p>
            )}
            <p className="phero-tag">{tag}</p>
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
          </>
        )}
      </div>
    </section>
  );
}
