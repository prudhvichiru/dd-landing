interface IconProps {
  name: string;
  className?: string;
  'aria-hidden'?: boolean;
}

/** Renders an SVG icon by referencing a sprite symbol (<use href="#i-..."/>). */
export function Icon({ name, className, 'aria-hidden': ariaHidden = true }: IconProps) {
  return (
    <svg className={className} aria-hidden={ariaHidden}>
      <use href={`#i-${name}`} />
    </svg>
  );
}
