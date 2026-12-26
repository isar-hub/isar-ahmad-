/** A phone with real thickness, made of stacked layers. */
export function Phone({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }): React.ReactElement {
  return (
    <div className={`phone ${className}`}>
      <i /><i /><i />
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}
