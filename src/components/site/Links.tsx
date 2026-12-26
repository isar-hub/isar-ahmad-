import type { Link } from './content';

/** External links with the product name added for screen readers. */
export function Links({ of, links }: { of: string; links: Link[] }): React.ReactElement {
  return (
    <span className="links">
      {links.map(({ label, href }) => (
        <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${of}: ${label}`}>{label}</a>
      ))}
    </span>
  );
}
