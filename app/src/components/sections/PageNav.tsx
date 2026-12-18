interface Tab {
  label: string;
  href: string;
  key: string;
}

interface Props {
  tabs: Tab[];
  currentKey: string;
}

export function PageNav({ tabs, currentKey }: Props) {
  return (
    <nav className="subnav" aria-label="Page sections">
      <div className="wrap">
        {tabs.map(({ label, href, key }) => (
          <a
            key={key}
            href={href}
            aria-current={currentKey === key ? 'page' : undefined}
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
